import { ChatInputCommandInteraction } from "discord.js";
import Bot from "../../addybot";
import Command from "../../types/command";

class PingCommand extends Command {
  constructor() {
    super({
      data: {
        name: "ping",
        description: "Pong! Used to check the bots latency."
      },
      category: "UTIL"
    });
  }

  public async execute(interaction: ChatInputCommandInteraction, client: Bot) {
    return await interaction.reply({ content: `# Pong!\n> :ping_pong: **Latency:** \`${interaction.createdTimestamp - Date.now()}ms\`` });
  }
}

export default {
  command: new PingCommand(),
  buttons: [],
  menus: [],
  modals: []
}
