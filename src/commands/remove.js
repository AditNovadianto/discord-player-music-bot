const { SlashCommandBuilder } = require('discord.js');
const { getQueue, requireVoiceChannel } = require('../utils/music');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('remove')
    .setDescription('Menghapus satu lagu dari antrean')
    .addIntegerOption((option) =>
      option
        .setName('position')
        .setDescription('Nomor lagu berdasarkan /queue')
        .setMinValue(1)
        .setRequired(true),
    ),

  async execute(interaction, player) {
    const voice = requireVoiceChannel(interaction);
    if (!voice.ok) return interaction.reply({ content: voice.message, ephemeral: true });

    const queue = getQueue(player, interaction.guildId);
    const position = interaction.options.getInteger('position', true);
    const tracks = queue?.tracks?.toArray() || [];

    if (!queue || position > tracks.length) {
      return interaction.reply({ content: '❌ Posisi lagu tidak valid.', ephemeral: true });
    }

    const removed = tracks[position - 1];
    queue.removeTrack(position - 1);
    return interaction.reply(`🗑️ Menghapus **${removed.title}** dari antrean.`);
  },
};
