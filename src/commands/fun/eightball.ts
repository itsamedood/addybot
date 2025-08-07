import { ChatInputCommandInteraction } from "discord.js";
import Bot from "../../addybot";
import Command, { OptionType } from "../../types/command";

class EightBallCommand extends Command {
  /** "Yes" responses. */
  private readonly yeses: string[] = [
    "Yes!",
    "100%!",
    "Ab-so-freaking-lutely!",
    "Sure I guess.",
    "Fine, if it'll make you happy.",
    "More than likely, yes.",
    "Survey says yes!",
    "OMG YES",
    "Sure, why not?",
    "YURRRRRR"
  ];

  /** "No" responses. */
  private readonly noes: string[] = [
    "No.",
    "HEEEEELLLLLLLL NO-",
    "Uh, yeah, no.",
    "HAHA YEAAAAAAAAH no.",
    "The hell makes you think I'd say yes? Fuck no.",
    "I think not.",
    "Nooope.",
    "Not a chance buddy.",
    "NAURRRRRRRR",
    "Negatory, now piss off please."
  ];

  /** "Maybe" responses. */
  private readonly maybes: string[] = [
    "Shit, maybe?",
    "I don't fucking know, possibly?",
    "Potentially, but who knows.",
    "Yes no maybe so?",
    "Eh, couldn't tell ya to be honest.",
    "I meeeaaaaaaaaan-",
    "Maybe... Maybe...",
    "Could be possible, but you should calculate the odds (nerd).",
    "Hmmmm, potentially?",
    "Anything's possible I guess."
  ];

  /** Neutral responses. */
  private readonly neithers: string[] = [
    "¯\\_(ツ)_/¯",
    "Don't know, don't care.",
    "Ask me later when I give a fuck.",
    "Ask someone else dammit!",
    "Hmm, I think you wanna ask the guy at Weenie Hut Jrs.",
    "Hell if I know bro.",
    "Sorry, I wasn't listening, what'd you say?",
    "# *w H a T _ _ d I d _ _ Y o U _ _ s A y _ _ ?*",
    "-# huh",
    "-. _ -."
  ];

  private readonly categories: string[][] = [this.yeses, this.noes, this.maybes, this.neithers];

  constructor() {
    super({
      data: {
        name: "8ball",
        description: "Pong! Used to check the bots latency.",
        options: [
          {
            name: "question",
            description: "The question to ask.",
            type: OptionType.STRING,
            required: true
          }
        ]
      },
      category: "FUN"
    });
  }

  public async execute(interaction: ChatInputCommandInteraction, client: Bot) {
    const question = interaction.options.getString("question", true);

    if (!question.endsWith('?'))
      return await interaction.reply({ content: `Make sure your question ends with a '?' so I can answer it!\n\n\`${question}\``, flags: "Ephemeral" });

    await interaction.deferReply();

    const randomCategory = this.categories[~~(Math.random() * this.categories.length - 1)];
    if (!randomCategory) return;

    const randomResponse = randomCategory[~~(Math.random() * randomCategory.length - 1)];
    if (!randomResponse) return;

    return await interaction.editReply({ content: `\`\`\`\n${question}\n\`\`\`\n> \n> ${randomResponse}` });
  }
}

export default {
  command: new EightBallCommand(),
  buttons: [],
  menus: [],
  modals: []
}
