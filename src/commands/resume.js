const { SlashCommandBuilder } = require('discord.js');
const { getQueue, requireVoiceChannel } = require('../utils/music');
module.exports = {
  data: new SlashCommandBuilder().setName('resume').setDescription('Melanjutkan musik'),
  async execute(interaction, player) {
    const voice = requireVoiceChannel(interaction);
    if (!voice.ok) return interaction.reply({ content: voice.message, ephemeral: true });
    const queue = getQueue(player, interaction.guildId);
    if (!queue) return interaction.reply({ content: '❌ Tidak ada antrean aktif.', ephemeral: true });
    if (!queue.node.isPaused()) return interaction.reply({ content: 'ℹ️ Musik tidak sedang dijeda.', ephemeral: true });
    queue.node.setPaused(false);
    return interaction.reply('▶️ Musik dilanjutkan.');
  },
};