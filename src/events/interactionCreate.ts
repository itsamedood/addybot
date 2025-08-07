import Event from "../types/event";
import Bot from "../addybot";
import { ChannelType, InteractionType, type AnySelectMenuInteraction, type ButtonInteraction, type CommandInteraction, type ModalSubmitInteraction, MessageFlags, ChatInputCommandInteraction, EmbedBuilder } from "discord.js";

export default class InteractionCreateEvent extends Event {
  constructor() {
    super({ name: "interactionCreate" });
  }

  public async execute(client: Bot, interaction: CommandInteraction | ButtonInteraction | AnySelectMenuInteraction | ModalSubmitInteraction | ChatInputCommandInteraction) {
    /* SLASH-COMMANDS */
    if (interaction.type == InteractionType.ApplicationCommand) {
      const command = client.commands.get(interaction.commandName);
      if (!command) return;

      if (interaction.channel?.type == ChannelType.DM && !command.dms) {
        return await interaction.reply({ content: "Why would you slide into my DMs? " });
      }

      const urPerms = command.urPerms ?? [];


      if (interaction.channel?.type != ChannelType.DM && !interaction.memberPermissions?.has(urPerms)) {
        return await interaction.reply({ content: "You don't have permission to use this!", flags: MessageFlags.Ephemeral });
      }

      try {
        /* Not sure why it's erroring, some insane type complaint
        because Discord.JS is so fucking messy istg */
        // @ts-ignore
        await command.execute(interaction, client);
      } catch (err) {
        const errorEmbed = new EmbedBuilder({
          title: "Error!",
          description: `\`\`\`ts\n${err}\n\`\`\``
        }).setColor("#FF0000"); // Bright red.

        await interaction.reply({ embeds: [errorEmbed], flags: MessageFlags.Ephemeral });
        console.error(err);
      }

      /* MODALS */
    } else if (interaction.type == InteractionType.ModalSubmit) {
      const modal = client.modals.get(interaction.customId);
      if (!modal) return;

      try {
        await modal.execute(interaction, client);
      } catch (err) {
        const errorEmbed = new EmbedBuilder({
          title: "Error!",
          description: `\`\`\`ts\n${err}\n\`\`\``
        }).setColor("#FF0000"); // Bright red.

        await interaction.reply({ embeds: [errorEmbed], flags: MessageFlags.Ephemeral });
        console.error(err);
      }
    }

    /* BUTTONS */
    // ...
  }
}
