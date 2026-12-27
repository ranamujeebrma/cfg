import type { Tool } from './types';

export const minecraft: Tool = {
  path: 'cursive-fonts-for-minecraft',
  group: 'game',
  h1: 'Cursive Fonts for Minecraft',
  title: 'Cursive Fonts for Minecraft: Signs, Books and MOTD',
  description:
    'Write cursive for Minecraft signs, books and server messages, measured in game pixels, with a warning for letters that Bedrock Edition cannot draw.',
  intro: 'Fit a sign, a book page or a server message, and see which letters Java and Bedrock can draw.',
  short: 'Signs, books and server messages, checked for Java and Bedrock',
  related: ['cursive-fonts-for-roblox', 'cursive-fonts-for-free-fire', 'cursive-font-copy-and-paste'],
  generator: {
    id: 'minecraft',
    custom: true,
    label: 'Write your sign, up to four lines',
    placeholder: 'One line of the sign on each line',
    max: 120,
    long: true,
    fonts: [['VT323', 'Pixel']],
    views: {
      key: 'view',
      options: [
        ['Sign', 'sign'],
        ['Book', 'book'],
        ['Server message', 'motd'],
      ],
    },
    controls: [
      {
        type: 'chips',
        key: 'edition',
        label: 'Edition',
        options: [
          ['Java', 'java'],
          ['Bedrock', 'bedrock'],
        ],
      },
      {
        type: 'chips',
        key: 'look',
        label: 'Letters',
        options: [
          ['Full cursive', 'cursive'],
          ['Early script letters', 'early'],
          ['Small capitals', 'caps'],
          ['Plain', 'none'],
        ],
      },
    ],
    buttons: [],
    start: {
      text: 'Hello\nand Welcome\nHome\n♥',
      sign: 'Hello\nand Welcome\nHome\n♥',
      book: 'The Moonlight Book\n\nWe built the tower in spring, before the river froze. If you find this, take what you need and leave a torch.',
      motd: '§d§oMoonlight Realm\n§7Survival, no griefing, §eopen now',
      view: 'sign',
      edition: 'java',
      look: 'early',
      font: 'VT323',
    },
  },
  sections: [
    {
      heading: 'Can Minecraft show cursive text?',
      text: [
        'Java Edition can. When its own font lacks a character it [falls back to a pixel font called GNU Unifont](https://minecraft.wiki/w/Font), so cursive appears as small bitmap letters.',
        'Bedrock Edition cannot draw characters above a certain point in Unicode, and nearly all cursive letters are above it. They come out blank. Phones have the same gap, which is [why cursive can show as boxes](/blog/why-cursive-text-shows-as-boxes/).',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose a kind of letter',
        layout: 'rail',
        items: [
          {
            label: 'Full cursive',
            lines: [{ text: 'Moonlight', uni: 'cursive', size: 46 }],
            title: 'Java only.',
            note: 'Every letter is script. Bedrock players see gaps.',
            verdict: 'maybe',
          },
          {
            label: 'Early script',
            lines: [{ text: 'ℳℴℴnℓight', uni: 'none', size: 46 }],
            title: 'Java and Bedrock.',
            note: 'Twelve script letters are older than the rest and sit low enough for Bedrock: ℬ ℰ ℱ ℋ ℐ ℒ ℳ ℛ ℯ ℊ ℓ ℴ.',
            verdict: 'yes',
          },
          {
            label: 'Small capitals',
            lines: [{ text: 'moonlight', uni: 'sc', size: 42 }],
            title: 'Java and Bedrock.',
            note: 'Not cursive, but neat, narrow and popular on servers.',
            verdict: 'yes',
          },
          {
            label: 'Italic code',
            lines: [{ text: 'Moonlight', font: 'VT323', size: 56, css: 'font-style:italic' }],
            title: '§o slants the game’s own letters.',
            note: 'It works in server messages on both editions, and in Bedrock signs and books.',
            verdict: 'yes',
          },
        ],
      },
    },
    {
      heading: 'How much fits on a sign?',
      text: [
        'A sign has four lines of [90 pixels each](https://bdev42.github.io/mc-advanced-sign-tools/). Letters are not all the same width. An i takes 2 pixels and most letters take 6, so the meter above adds up pixels instead of counting letters.',
      ],
      visual: {
        kind: 'slider',
        cue: 'Make the line longer',
        text: 'Welcome',
        font: 'VT323',
        param: 'space',
        label: 'Letter spacing',
        min: 0,
        max: 30,
        value: 4,
        unit: '%',
        size: 72,
        ground: '#b58d58',
        ink: '#1d1208',
        notes: [
          [8, 'Fits easily', 'A seven-letter word is around 40 pixels wide, less than half of a sign line.'],
          [18, 'Getting wide', 'Extra spaces between letters cost 4 pixels each on a sign.'],
          [30, 'Close to the edge', 'Spaced-out text looks grand, but only short words can afford it.'],
        ],
      },
    },
    {
      heading: 'How do I add a cursive MOTD to my server?',
      text: [
        'The message under a server’s name is one line in server.properties. Codes written with § set the [colour and style](https://minecraftmaps.com/tools/motd-generator), and special letters are safest written as number codes. [Discord channel names](/cursive-fonts-for-discord/) take cursive without any codes.',
      ],
      visual: {
        kind: 'steps',
        cue: 'From this page to the server list',
        frame: 'phone',
        steps: [
          {
            title: 'Copy the line',
            text: 'Choose Server message above, then Copy for server.properties.',
            scene: [
              { kind: 'row', text: 'Moonlight Realm', font: 'VT323', on: true, size: 28 },
              { kind: 'button', text: 'Copy for server.properties' },
            ],
          },
          {
            title: 'Replace the old one',
            text: 'Stop the server, open the file and swap the line that begins with motd=.',
            scene: [
              { kind: 'field', text: 'max-players=50' },
              { kind: 'field', text: 'motd=\\u00A7dMoonlight', on: true },
              { kind: 'field', text: 'online-mode=true' },
            ],
          },
          {
            title: 'Start and refresh',
            text: 'Press Refresh in the multiplayer list to see the new message.',
            scene: [
              { kind: 'row', text: 'Moonlight Realm', font: 'VT323', on: true, size: 28 },
              { kind: 'button', text: 'Refresh' },
            ],
          },
        ],
      },
    },
    {
      heading: 'Signs, books and names compared',
      text: [
        'A Java book page holds 14 lines, and each book has [100 pages; Bedrock books have 50](https://minecraft.wiki/w/Writable_Book). Plain text with one decorated title is the easiest to read in pixels. If you play Roblox too, check [what Roblox names allow](/cursive-fonts-for-roblox/).',
      ],
      visual: {
        kind: 'compare',
        cue: 'Drag between a decorated title and a full page of script',
        a: {
          label: 'Title only',
          text: 'ℳℴℴnℓight\nWe built the tower\nin early spring.',
          uni: 'none',
          size: 28,
          ground: '#fbf3dc',
          ink: '#1d1208',
        },
        b: {
          label: 'Everything',
          text: 'Moonlight\nWe built the tower\nin early spring.',
          uni: 'cursive',
          size: 28,
          ground: '#e9dcc0',
          ink: '#1d1208',
        },
        note: 'Thin script letters lose their shape in a pixel font. One title is charming and a whole page is work.',
      },
    },
  ],
  questionsTitle: 'Minecraft font questions',
  questions: [
    {
      question: 'Why do my cursive letters show as blanks?',
      answer:
        'You or a friend may be on Bedrock Edition, which includes phones and consoles. Switch the edition above to Bedrock and choose Early script letters or Small capitals.',
    },
    {
      question: 'Can my player name be cursive?',
      answer:
        'No. A Java player name takes ordinary letters, numbers and underscores only. A server plugin can give you a decorated nickname in chat.',
    },
    {
      question: 'Can I type the § sign on a Java sign?',
      answer:
        'Not in normal play, because Java leaves it out when you type. Dye colours a sign’s text instead. Bedrock does accept the codes on signs.',
    },
    {
      question: 'Are the widths exact?',
      answer:
        'They follow the known widths of the default font. Letters from the fallback font are estimated, so leave a few pixels spare on a sign.',
    },
    {
      question: 'Is this page connected to Mojang?',
      answer:
        'No. It is not an official Minecraft product and is not approved by or associated with Mojang or Microsoft.',
    },
  ],
};
