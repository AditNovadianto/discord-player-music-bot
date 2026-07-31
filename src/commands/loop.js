const { SlashCommandBuilder } = require('discord.js');
const { getQueue, requireVoiceChannel } = require('../utils/music');

const modes = {
  off: 0,
  track: 1,
  queue: 2,
  autoplay: 3,
};

module.exports = {
  data: new SlashCommandBuilder()
    .setName('loop')
    .setDescription('Mengatur mode pengulangan')
    .addStringOption((option) =>
      option
        .setName('mode')
        .setDescription('Mode loop')
        .setRequired(true)
        .addChoices(
          { name: 'Off', value: 'off' },
          { name: 'Track', value: 'track' },
          { name: 'Queue', value: 'queue' },
          { name: 'Autoplay', value: 'autoplay' },
        ),
    ),

  async execute(interaction, player) {
    const voice = requireVoiceChannel(interaction);
    if (!voice.ok) return interaction.reply({ content: voice.message, ephemeral: true });

    const queue = getQueue(player, interaction.guildId);
    if (!queue) return interaction.reply({ content: '❌ Tidak ada antrean aktif.', ephemeral: true });

    const mode = interaction.options.getString('mode', true);
    queue.setRepeatMode(modes[mode]);
    return interaction.reply(`🔁 Mode loop diatur ke **${mode}**.`);
  },
};
