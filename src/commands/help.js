const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder().setName('help').setDescription('Menampilkan bantuan command musik'),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setTitle('🎵 Bantuan Music Bot')
      .setDescription(
        [
          '`/play query:` — putar/tambahkan lagu',
          '`/pause` dan `/resume` — jeda/lanjutkan',
          '`/skip` — lewati lagu',
          '`/stop` — hentikan dan hapus antrean',
          '`/queue` — tampilkan antrean',
          '`/nowplaying` — tampilkan lagu aktif',
          '`/shuffle` — acak antrean',
          '`/loop mode:` — off/track/queue/autoplay',
          '`/volume level:` — volume 0–100',
          '`/remove position:` — hapus lagu tertentu',
          '`/clear` — kosongkan lagu berikutnya',
          '`/leave` — keluarkan bot',
          '',
          '⚠️ Discord Player v7 tidak memiliki dukungan YouTube bawaan.',
          'Gunakan SoundCloud, URL audio langsung, Spotify/Apple Music sebagai metadata, atau sumber yang didukung extractor.',
        ].join('\n'),
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};
