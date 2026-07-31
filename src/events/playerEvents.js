const { controlRow, nowPlayingEmbed } = require('../utils/music');

module.exports = function registerPlayerEvents(player) {
  player.events.on('playerStart', async (queue, track) => {
    const channel = queue.metadata?.channel || queue.metadata;
    if (!channel?.send) return;

    await channel.send({
      embeds: [nowPlayingEmbed(track)],
      components: [controlRow()],
    }).catch(console.error);
  });

  player.events.on('audioTrackAdd', async (queue, track) => {
    const channel = queue.metadata?.channel || queue.metadata;
    if (!channel?.send || !queue.isPlaying()) return;

    await channel.send(
      `✅ Ditambahkan ke antrean: **${track.title}** (${track.duration || '-'})`,
    ).catch(() => null);
  });

  player.events.on('audioTracksAdd', async (queue, tracks) => {
    const channel = queue.metadata?.channel || queue.metadata;
    if (!channel?.send) return;

    await channel.send(`✅ **${tracks.length} lagu** ditambahkan ke antrean.`).catch(() => null);
  });

  player.events.on('playerError', async (queue, error) => {
    console.error(`[PLAYER ERROR][${queue.guild?.id}]`, error);
    const channel = queue.metadata?.channel || queue.metadata;
    await channel?.send?.(`❌ Audio player error: \`${error.message}\``).catch(() => null);
  });

  player.events.on('error', async (queue, error) => {
    console.error(`[QUEUE ERROR][${queue.guild?.id}]`, error);
    const channel = queue.metadata?.channel || queue.metadata;
    await channel?.send?.(`❌ Queue error: \`${error.message}\``).catch(() => null);
  });

  player.events.on('emptyQueue', async (queue) => {
    const channel = queue.metadata?.channel || queue.metadata;
    await channel?.send?.('✅ Antrean sudah selesai.').catch(() => null);
  });

  player.events.on('disconnect', async (queue) => {
    const channel = queue.metadata?.channel || queue.metadata;
    await channel?.send?.('👋 Bot keluar dari voice channel.').catch(() => null);
  });
};
