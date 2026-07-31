const { SlashCommandBuilder } = require('discord.js');
const { getQueue, requireVoiceChannel } = require('../utils/music');
module.exports = {
  data: new SlashCommandBuilder().setName('clear').setDescription('Menghapus lagu berikutnya dari antrean'),
  async execute(interaction, player) {
    const voice = requireVoiceChannel(interaction);
    if (!voice.ok) return interaction.reply({ content: voice.message, ephemeral: true });
    const queue = getQueue(player, interaction.guildId);
    if (!queue || queue.tracks.size === 0) return interaction.reply({ content: '❌ Antrean berikutnya sudah kosong.', ephemeral: true });
    queue.tracks.clear();
    return interaction.reply('🧹 Semua lagu berikutnya dihapus dari antrean.');
  },
};