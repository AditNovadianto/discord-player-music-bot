const { EmbedBuilder } = require('discord.js');

function getQueue(player, guildId) {
  return player.nodes.get(guildId);
}

function requireVoiceChannel(interaction) {
  const memberChannel = interaction.member?.voice?.channel;
  if (!memberChannel) {
    return {
      ok: false,
      message: '❌ Kamu harus masuk ke voice channel terlebih dahulu.',
    };
  }

  const botChannel = interaction.guild?.members?.me?.voice?.channel;
  if (botChannel && botChannel.id !== memberChannel.id) {
    return {
      ok: false,
      message: `❌ Kamu harus berada di voice channel yang sama dengan bot: **${botChannel.name}**.`,
    };
  }

  return { ok: true, channel: memberChannel };
}

function formatDuration(milliseconds) {
  const totalSeconds = Math.floor(Number(milliseconds || 0) / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

function trackDuration(track) {
  return track?.duration || formatDuration(track?.durationMS);
}

function nowPlayingEmbed(track) {
  const embed = new EmbedBuilder()
    .setTitle('🎶 Sedang Diputar')
    .setDescription(`**[${track.title}](${track.url})**`)
    .addFields(
      { name: 'Durasi', value: trackDuration(track) || '-', inline: true },
      { name: 'Diminta oleh', value: track.requestedBy ? `<@${track.requestedBy.id}>` : '-', inline: true },
      { name: 'Sumber', value: track.source || 'Tidak diketahui', inline: true },
    )
    .setTimestamp();

  if (track.thumbnail) embed.setThumbnail(track.thumbnail);
  if (track.author) embed.setFooter({ text: track.author });

  return embed;
}

function controlRow() {
  const {
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
  } = require('discord.js');

  return new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId('music_toggle_pause')
      .setLabel('Pause/Resume')
      .setEmoji('⏯️')
      .setStyle(ButtonStyle.Secondary),
    new ButtonBuilder()
      .setCustomId('music_skip')
      .setLabel('Skip')
      .setEmoji('⏭️')
      .setStyle(ButtonStyle.Primary),
    new ButtonBuilder()
      .setCustomId('music_shuffle')
      .setLabel('Shuffle')
      .setEmoji('🔀')
      .setStyle(ButtonStyle.Secondary),
    new ButtonBuilder()
      .setCustomId('music_stop')
      .setLabel('Stop')
      .setEmoji('⏹️')
      .setStyle(ButtonStyle.Danger),
  );
}

module.exports = {
  getQueue,
  requireVoiceChannel,
  formatDuration,
  trackDuration,
  nowPlayingEmbed,
  controlRow,
};
