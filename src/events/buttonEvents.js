const { Events } = require('discord.js');
const { requireVoiceChannel, getQueue } = require('../utils/music');

module.exports = function registerButtonEvents(client, player) {
  client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isButton() || !interaction.customId.startsWith('music_')) return;

    const voice = requireVoiceChannel(interaction);
    if (!voice.ok) {
      await interaction.reply({ content: voice.message, ephemeral: true });
      return;
    }

    const queue = getQueue(player, interaction.guildId);
    if (!queue) {
      await interaction.reply({ content: '❌ Tidak ada antrean aktif.', ephemeral: true });
      return;
    }

    switch (interaction.customId) {
      case 'music_toggle_pause': {
        const paused = queue.node.isPaused();
        queue.node.setPaused(!paused);
        await interaction.reply({
          content: paused ? '▶️ Musik dilanjutkan.' : '⏸️ Musik dijeda.',
          ephemeral: true,
        });
        break;
      }

      case 'music_skip':
        queue.node.skip();
        await interaction.reply({ content: '⏭️ Lagu dilewati.', ephemeral: true });
        break;

      case 'music_shuffle':
        if (queue.tracks.size < 2) {
          await interaction.reply({
            content: '❌ Minimal dua lagu diperlukan untuk shuffle.',
            ephemeral: true,
          });
          return;
        }
        queue.tracks.shuffle();
        await interaction.reply({ content: '🔀 Antrean diacak.', ephemeral: true });
        break;

      case 'music_stop':
        queue.delete();
        await interaction.reply({ content: '⏹️ Musik dihentikan dan antrean dihapus.', ephemeral: true });
        break;

      default:
        await interaction.reply({ content: '❌ Tombol tidak dikenali.', ephemeral: true });
    }
  });
};
