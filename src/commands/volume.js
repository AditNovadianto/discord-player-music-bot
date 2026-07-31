const { SlashCommandBuilder } = require('discord.js');
const { getQueue, requireVoiceChannel } = require('../utils/music');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('volume')
    .setDescription('Mengatur volume musik')
    .addIntegerOption((option) =>
      option
        .setName('level')
        .setDescription('Volume 0 sampai 100')
        .setMinValue(0)
        .setMaxValue(100)
        .setRequired(true),
    ),

  async execute(interaction, player) {
    const voice = requireVoiceChannel(interaction);
    if (!voice.ok) return interaction.reply({ content: voice.message, ephemeral: true });

    const queue = getQueue(player, interaction.guildId);
    if (!queue) return interaction.reply({ content: '❌ Tidak ada antrean aktif.', ephemeral: true });

    const level = interaction.options.getInteger('level', true);
    queue.node.setVolume(level);
    return interaction.reply(`🔊 Volume diatur ke **${level}%**.`);
  },
};
