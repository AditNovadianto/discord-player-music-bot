require('dotenv').config();

const fs = require('node:fs');
const path = require('node:path');
const {
  Client,
  Collection,
  Events,
  GatewayIntentBits,
} = require('discord.js');
const { Player } = require('discord-player');
const { DefaultExtractors } = require('@discord-player/extractor');
const { safeErrorMessage } = require('./utils/errors');

for (const key of ['DISCORD_TOKEN', 'CLIENT_ID']) {
  if (!process.env[key]) {
    console.error(`Environment variable ${key} belum diisi.`);
    process.exit(1);
  }
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates,
  ],
});

client.commands = new Collection();

const commandsPath = path.join(__dirname, 'commands');
for (const file of fs.readdirSync(commandsPath).filter((name) => name.endsWith('.js'))) {
  const command = require(path.join(commandsPath, file));

  if (!command.data || typeof command.execute !== 'function') {
    console.warn(`[COMMAND WARNING] ${file} tidak memiliki data/execute.`);
    continue;
  }

  client.commands.set(command.data.name, command);
}

const player = new Player(client);

require('./events/playerEvents')(player);
require('./events/buttonEvents')(client, player);

client.once(Events.ClientReady, (readyClient) => {
  console.log(`✅ Login sebagai ${readyClient.user.tag}`);
  console.log(`📦 ${client.commands.size} command berhasil dimuat.`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);
  if (!command) return;

  try {
    await command.execute(interaction, player);
  } catch (error) {
    console.error(`[COMMAND ERROR][/${interaction.commandName}]`, error);

    const payload = {
      content: `❌ Terjadi kesalahan: \`${safeErrorMessage(error)}\``,
      ephemeral: true,
    };

    if (interaction.deferred || interaction.replied) {
      await interaction.followUp(payload).catch(() => null);
    } else {
      await interaction.reply(payload).catch(() => null);
    }
  }
});

process.on('unhandledRejection', (error) => {
  console.error('[UNHANDLED REJECTION]', error);
});

process.on('uncaughtException', (error) => {
  console.error('[UNCAUGHT EXCEPTION]', error);
});

(async () => {
  await player.extractors.loadMulti(DefaultExtractors);
  await client.login(process.env.DISCORD_TOKEN);
})();
