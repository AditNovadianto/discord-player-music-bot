const { SlashCommandBuilder } = require('discord.js');
const { getQueue, requireVoiceChannel } = require('../utils/music');
module.exports = {
  data: new SlashCommandBuilder().setName('shuffle').setDescription('Mengacak antrean'),
  async execute(interaction, player) {
    const voice = requireVoiceChannel(interaction);
    if (!voice.ok) return interaction.reply({ content: voice.message, ephemeral: true });
    const queue = getQueue(player, interaction.guildId);
    if (!queue || queue.tracks.size < 2) return interaction.reply({ content: '❌ Minimal dua lagu diperlukan.', ephemeral: true });
    queue.tracks.shuffle();
    return interaction.reply('🔀 Antrean berhasil diacak.');
  },
};