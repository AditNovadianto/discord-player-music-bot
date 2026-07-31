const { SlashCommandBuilder } = require('discord.js');
const { getQueue, requireVoiceChannel } = require('../utils/music');
module.exports = {
  data: new SlashCommandBuilder().setName('skip').setDescription('Melewati lagu aktif'),
  async execute(interaction, player) {
    const voice = requireVoiceChannel(interaction);
    if (!voice.ok) return interaction.reply({ content: voice.message, ephemeral: true });
    const queue = getQueue(player, interaction.guildId);
    if (!queue?.currentTrack) return interaction.reply({ content: '❌ Tidak ada lagu yang dapat dilewati.', ephemeral: true });
    const title = queue.currentTrack.title;
    queue.node.skip();
    return interaction.reply(`⏭️ Melewati **${title}**.`);
  },
};