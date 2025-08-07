import { ChatInputCommandInteraction } from "discord.js";
import Bot from "../addybot";

/* More to be added in the future. */
export declare type Category = "MOD" | "FUN" | "UTIL";

export enum OptionType {
  SUB_COMMAND = 1,
  SUB_COMMAND_GROUP = 2,
  STRING = 3,
  INTEGER = 4,
  BOOLEAN = 5,
  USER = 6,
  CHANNEL = 7,
  ROLE = 8,
  MENTIONABLE = 9,
  NUMBER = 10,
  ATTACHMENT = 11
}

export interface ChoiceData {
  name: string;
  value: string | number;
}

export interface OptionData {
  name: string;
  description: string;
  type: OptionType;
  required?: boolean | undefined;
  choices?: ChoiceData[] | undefined;
}

export interface CommandData {
  name: string;
  description: string;
  options?: OptionData[] | undefined;
}

export interface CommandArgs {
  data: CommandData; /* Data that makes up the command. */
  category: Category; /* Category of the command. Used for organization. */
  dms?: boolean | undefined; /* Can the command be used in DMs? */
  urPerms?: bigint[] | undefined; /* User permissions required for the command. */
  myPerms?: bigint[] | undefined; /* Bots permissions required for the command. */
}

export default abstract class Command {
  private _data: CommandData;
  private _category: Category;
  private _dms?: boolean | undefined;
  private _urPerms?: bigint[] | undefined;
  private _myPerms?: bigint[] | undefined;

  constructor(args: CommandArgs) {
    this._data = args.data;
    this._category = args.category;
    this._dms = args.dms;
    this._urPerms = args.urPerms;
    this._myPerms = args.myPerms;
  }

  get data(): CommandData { return this._data; }
  get category(): Category { return this._category; }
  get dms(): boolean | undefined { return this._dms ?? false; }
  get urPerms(): bigint[] | undefined { return this._urPerms ?? []; }
  get myPerms(): bigint[] | undefined { return this._myPerms ?? []; }

  public abstract execute(interaction: ChatInputCommandInteraction, client: Bot): any;
}
