import { ChatInputCommandInteraction, EmbedBuilder } from "discord.js";
import axios from "axios";
import Bot from "../../addybot";
import Command from "../../types/command";

interface MemeData {
  postLink: string;
  subreddit: string;
  title: string;
  url: string;
  nsfw: boolean;
  spoiler: boolean;
  author: string;
  ups: number;
  preview: string[];
}

class MemeCommand extends Command {
  constructor() {
    super({
      data: {
        name: "meme",
        description: "Get a funny meme that'll make you snort."
      },
      category: "FUN"
    });
  }

  public async execute(interaction: ChatInputCommandInteraction, client: Bot) {
    const api_url = "https://meme-api.com/gimme";

    await interaction.deferReply();

    try {
      const response = await axios.get(api_url);
      const memeData: MemeData = response.data;

      const memeEmbed = new EmbedBuilder({
        title: memeData.title,
        url: memeData.url,
        author: { name: `u/${memeData.author}`, url: `https://reddit.com/user/${memeData.author}` },
        image: { url: memeData.preview[memeData.preview.length-1] ?? '' },
        footer: { text: `⬆️${memeData.ups} | r/${memeData.subreddit}` },
        color: 0xFF0000
      });

      return await interaction.editReply({ embeds: [memeEmbed] });

    } catch (err) {
      console.error(err);
      return await interaction.editReply({ content: "Failed to fetch a meme. Please try again later." });
    }
  }
}

export default {
  command: new MemeCommand(),
  buttons: [],
  menus: [],
  modals: []
}
