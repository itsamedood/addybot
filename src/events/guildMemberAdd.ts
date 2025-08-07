import Event from "../types/event";
import Bot from "../addybot";
import { EmbedBuilder, type GuildMember } from "discord.js";

export default class GuildMemberAddEvent extends Event {
  constructor() {
    super({ name: "guildMemberAdd" });
  }

  public async execute(client: Bot, member: GuildMember) {
    const welcomeEmbed = new EmbedBuilder({
      title: `Welcome ${member.user.username}!`,
      thumbnail: { url: member.avatarURL() ?? '' },
      footer: { text: `User ID: ${member.user.id} | Created at: ${member.user.createdAt}` + `${member.user.bot ? ' | [BOT]' : ''}` }
    });

    const welcomeChannel = member.guild.channels.cache.get("1337088065193246823"); /* #👋～welcome */
    if (!welcomeChannel || (welcomeChannel && !welcomeChannel.isTextBased())) return console.log("Can't send welcome message!");

    await welcomeChannel.send({ embeds: [welcomeEmbed] });
  }
}
