const { SlashCommandBuilder } = require('discord.js');
const { getQueue, requireVoiceChannel } = require('../utils/music');
module.exports = {
  data: new SlashCommandBuilder().setName('leave').setDescription('Mengeluarkan bot dari voice channel'),
  async execute(interaction, player) {
    const voice = requireVoiceChannel(interaction);
    if (!voice.ok) return interaction.reply({ content: voice.message, ephemeral: true });
    const queue = getQueue(player, interaction.guildId);
    if (!queue) return interaction.reply({ content: '❌ Bot tidak sedang berada di voice channel.', ephemeral: true });
    queue.delete();
    return interaction.reply('👋 Bot keluar dari voice channel.');
  },
};