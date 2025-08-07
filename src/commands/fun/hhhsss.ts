import { ChatInputCommandInteraction } from "discord.js";
import Bot from "../../addybot";
import Command from "../../types/command";

class HHHSSSCommand extends Command {
  constructor() {
    super({
      data: {
        name: "hhhsss",
        description: "HARHARHAR SNORTSNORTSNORT"
      },
      category: "FUN"
    });
  }

  public async execute(interaction: ChatInputCommandInteraction, client: Bot) {
    return await interaction.reply({ content: "HARHARHAR SNORTSNORTSNORT <@1276721942367572000> 🐷🐷🐷👹👹👹" });
  }
}

export default {
  command: new HHHSSSCommand(),
  buttons: [],
  menus: [],
  modals: []
}
