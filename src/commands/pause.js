const { SlashCommandBuilder } = require('discord.js');
const { getQueue, requireVoiceChannel } = require('../utils/music');
module.exports = {
  data: new SlashCommandBuilder().setName('pause').setDescription('Menjeda musik'),
  async execute(interaction, player) {
    const voice = requireVoiceChannel(interaction);
    if (!voice.ok) return interaction.reply({ content: voice.message, ephemeral: true });
    const queue = getQueue(player, interaction.guildId);
    if (!queue?.isPlaying()) return interaction.reply({ content: '❌ Tidak ada musik yang sedang diputar.', ephemeral: true });
    if (queue.node.isPaused()) return interaction.reply({ content: 'ℹ️ Musik sudah dijeda.', ephemeral: true });
    queue.node.setPaused(true);
    return interaction.reply('⏸️ Musik dijeda.');
  },
};