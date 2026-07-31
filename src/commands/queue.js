const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');
const { getQueue, trackDuration } = require('../utils/music');

module.exports = {
  data: new SlashCommandBuilder().setName('queue').setDescription('Menampilkan antrean musik'),

  async execute(interaction, player) {
    const queue = getQueue(player, interaction.guildId);
    if (!queue?.currentTrack) {
      await interaction.reply({ content: '❌ Tidak ada antrean aktif.', ephemeral: true });
      return;
    }

    const tracks = queue.tracks.toArray();
    const visible = tracks.slice(0, 10);
    const lines = visible.map(
      (track, index) => `${index + 1}. **${track.title}** — ${trackDuration(track) || '-'}`,
    );

    const embed = new EmbedBuilder()
      .setTitle('📜 Antrean Musik')
      .setDescription(
        `**Sedang diputar:**\n[${queue.currentTrack.title}](${queue.currentTrack.url})\n\n` +
        `**Berikutnya:**\n${lines.length ? lines.join('\n') : '_Tidak ada lagu berikutnya._'}`,
      )
      .setFooter({
        text:
          tracks.length > 10
            ? `Menampilkan 10 dari ${tracks.length} lagu`
            : `${tracks.length} lagu menunggu`,
      })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
