const { SlashCommandBuilder } = require('discord.js');
const { getQueue, nowPlayingEmbed, controlRow } = require('../utils/music');

module.exports = {
  data: new SlashCommandBuilder().setName('nowplaying').setDescription('Menampilkan lagu yang sedang diputar'),

  async execute(interaction, player) {
    const queue = getQueue(player, interaction.guildId);
    if (!queue?.currentTrack) {
      await interaction.reply({ content: '❌ Tidak ada musik yang sedang diputar.', ephemeral: true });
      return;
    }

    await interaction.reply({
      embeds: [nowPlayingEmbed(queue.currentTrack)],
      components: [controlRow()],
    });
  },
};
