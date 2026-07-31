const { SlashCommandBuilder } = require('discord.js');
const { getQueue, requireVoiceChannel } = require('../utils/music');
module.exports = {
  data: new SlashCommandBuilder().setName('stop').setDescription('Menghentikan musik dan menghapus antrean'),
  async execute(interaction, player) {
    const voice = requireVoiceChannel(interaction);
    if (!voice.ok) return interaction.reply({ content: voice.message, ephemeral: true });
    const queue = getQueue(player, interaction.guildId);
    if (!queue) return interaction.reply({ content: '❌ Tidak ada antrean aktif.', ephemeral: true });
    queue.delete();
    return interaction.reply('⏹️ Musik dihentikan dan antrean dihapus.');
  },
};