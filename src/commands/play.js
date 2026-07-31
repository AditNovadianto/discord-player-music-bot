const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const { requireVoiceChannel } = require("../utils/music");
const { safeErrorMessage } = require("../utils/errors");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("play")
        .setDescription("Memutar atau menambahkan musik ke antrean")
        .addStringOption((option) =>
            option
                .setName("query")
                .setDescription(
                    "Judul, URL SoundCloud, Spotify, Apple Music, atau URL audio",
                )
                .setRequired(true),
        ),

    async execute(interaction, player) {
        const voice = requireVoiceChannel(interaction);

        if (!voice.ok) {
            await interaction.reply({
                content: voice.message,
                ephemeral: true,
            });
            return;
        }

        const permissions = voice.channel.permissionsFor(
            interaction.guild.members.me,
        );

        if (
            !permissions?.has(PermissionFlagsBits.Connect) ||
            !permissions?.has(PermissionFlagsBits.Speak)
        ) {
            await interaction.reply({
                content:
                    "❌ Bot membutuhkan permission **Connect** dan **Speak**.",
                ephemeral: true,
            });
            return;
        }

        const query = interaction.options.getString("query", true);
        await interaction.deferReply();

        try {
            const result = await player.play(voice.channel, query, {
                requestedBy: interaction.user,
                nodeOptions: {
                    metadata: {
                        channel: interaction.channel,
                        requestedBy: interaction.user,
                    },
                    bufferingTimeout: 60_000,
                    leaveOnStop: true,
                    leaveOnStopCooldown: 5_000,
                    leaveOnEnd: true,
                    leaveOnEndCooldown: 15_000,
                    leaveOnEmpty: true,
                    leaveOnEmptyCooldown: 300_000,
                    skipOnNoStream: true,
                    volume: 75,
                },
            });

            await interaction.editReply(
                `✅ Ditambahkan: **${result.track.title}** (${result.track.duration || "-"})`,
            );
        } catch (error) {
            console.error("[PLAY ERROR]", error);

            const message = safeErrorMessage(error);
            const youtubeNote = /youtube|youtu\.be/i.test(query)
                ? "\n⚠️ YouTube tidak didukung extractor bawaan Discord Player v7. Gunakan SoundCloud atau sumber lain."
                : "";

            await interaction.editReply(
                `❌ Lagu tidak dapat diputar.\nPenyebab: \`${message}\`${youtubeNote}`,
            );
        }
    },
};
