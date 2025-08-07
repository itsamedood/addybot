import { ActivityType } from "discord.js";
import Event from "../types/event";
import Bot from "../addybot";

export default class ReadyEvent extends Event {
  constructor() {
    super({ name: "ready", once: true });
  }

  public async execute(client: Bot) {
    if (!client.user) return;

    client.user.setPresence({
      status: "idle",
      activities: [{
        name: "https://www.tiktok.com/@addyeow",
        type: ActivityType.Watching,
        url: "https://www.tiktok.com/@addyeow"
      }]
    });

    console.log(`🏁 Logged in as ${client.user.username}!`);
  }
}
