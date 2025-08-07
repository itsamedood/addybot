import { Client, type ClientOptions, Collection, REST, Routes } from "discord.js";
import { glob } from "glob";
import type { CommandData } from "./types/command";
import type Command from "./types/command";
import type Event from "./types/event";
import type Modal from "./types/modal";
import type Set from "./types/set";

export default class AddyBot extends Client {
  public readonly sets: Set[] = [];
  public readonly commands = new Collection<string, Command>();
  public readonly events = new Collection<string, Event>();
  public readonly buttons = new Collection<string, any>();
  public readonly menus = new Collection<string, any>();
  public readonly modals = new Collection<string, any>();

  public cmdJSONArray: CommandData[] = [];

  constructor(options: ClientOptions) { super(options); }

  public async getSets(): Promise<Set[]> {
    const files = await glob(`${import.meta.dir}/commands/**/*.ts`, { absolute: true });

    for (const file of files) {
      const { default: _set } = await import(file);
      const set: Set = _set;

      this.sets.push(set);
    }

    return this.sets;
  }

  public async registerCommands(): Promise<void> {
    for (const set of this.sets) {
      const command: Command = set.command;

      this.commands.set(command.data.name, command);
      this.cmdJSONArray.push(command.data);

      console.log(`👍 Registered ${command.data.name} command!`);
    }

    const clientId = process.env["CLIENT_ID"] ?? '';
    const rest = new REST({ version: '9' }).setToken(process.env["TOKEN"] ?? '');

    (async (): Promise<void> => {
      try {
        console.log(`📦 Registering commands...`);

        const data: any = await rest.put(
          Routes.applicationCommands(clientId),
          { body: this.cmdJSONArray }
        );

        return console.log(`✅ Successfully registered ${data.length} commands!`);

      } catch (err) {
        console.log(`❌ Failed to register commands! $`);
        return console.error(err);
      }
    })();
  }

  public async registerEvents(): Promise<void> {
    const files = await glob(`${import.meta.dir}/events/**/*.ts`, { absolute: true });

    for (const file of files) {
      const { default: Event } = await import(file);
      const event: Event = new Event();

      event.once ? this.once(event.name, (...args) => event.execute(this, ...args))
      : this.on(event.name, (...args) => event.execute(this, ...args));

      console.log(`👍 Registered ${event.name} event!`);
    }
  }

  public async registerModals(): Promise<void> {
    for (const set of this.sets) {
      const modals: Modal[] = set.modals;

      for (const modal of modals) {
        this.modals.set(modal.customId, modal);

        console.log(`👍 Registered ${modal.customId} modal!`);
      }
    }
  }
}

