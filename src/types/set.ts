import type Command from "./command";

/**
 * Holds the command and any components associated with it.
 */
export default interface Set {
  command: Command;
  buttons: any[];
  menus: [];
  modals: [];
}
