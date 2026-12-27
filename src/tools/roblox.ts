import type { Tool } from './types';

export const roblox: Tool = {
  path: 'cursive-fonts-for-roblox',
  group: 'game',
  h1: 'Cursive Fonts for Roblox',
  title: 'Cursive Fonts for Roblox: Names and Group Icons',
  description:
    'Check a Roblox display name letter by letter, find a plain name with style, and make a cursive 512 × 512 icon or description line for your community.',
  intro: 'Check a display name letter by letter, then put the cursive where Roblox does allow it.',
  short: 'Display name check, plus cursive community icons at 512 × 512',
  related: ['cursive-fonts-for-minecraft', 'cute-cursive-font-generator', 'cursive-fonts-for-discord'],
  generator: {
    id: 'roblox',
    custom: true,
    label: 'Write the display name you want',
    placeholder: '3 to 20 letters and numbers',
    max: 40,
    views: {
      key: 'view',
      options: [
        ['Display name', 'name'],
        ['Community icon', 'icon'],
        ['Description line', 'group'],
      ],
    },
    fonts: [
      ['Lobster', 'Script'],
      ['Pacifico', 'Script'],
      ['Leckerli One', 'Script'],
      ['Great Vibes', 'Script'],
      ['Oleo Script', 'Script'],
      ['Mr Dafoe', 'Script'],
    ],
    controls: [
      {
        type: 'chips',
        key: 'colours',
        label: 'Colours',
        when: 'view:icon',
        options: [
          ['Cherry', 'cherry'],
          ['Lagoon', 'lagoon'],
          ['Candy', 'candy'],
          ['Gold', 'gold'],
          ['Slime', 'slime'],
        ],
      },
      {
        type: 'chips',
        key: 'shape',
        label: 'Behind the letters',
        when: 'view:icon',
        options: [
          ['Rays', 'rays'],
          ['Blocks', 'blocks'],
          ['Ring', 'ring'],
          ['Nothing', 'none'],
        ],
      },
      {
        type: 'chips',
        key: 'style',
        label: 'Letters',
        when: 'view:group',
        options: [
          ['Bold cursive', 'bold'],
          ['Light cursive', 'cursive'],
          ['Small capitals', 'sc'],
        ],
      },
    ],
    buttons: [],
    start: {
      text: '𝓛𝓾𝓷𝓪Builds',
      name: '𝓛𝓾𝓷𝓪Builds',
      icon: 'Luna',
      group: 'Welcome to the moonlight',
      view: 'name',
      font: 'Lobster',
      colours: 'cherry',
      shape: 'rays',
      style: 'bold',
    },
  },
  sections: [
    {
      heading: 'Can you use cursive fonts in a Roblox name?',
      text: [
        'Not according to the guides we checked. Display names hold [3 to 20 characters](https://devforum.roblox.com/t/say-hello-to-display-names/1036435) and are reported to take [ordinary letters and numbers only](https://www.teleprompter.com/tools/roblox-font-generator). Sites that offer cursive Roblox names rarely mention this.',
        'You can still have a name with character. The tool above suggests plain ones that follow the rules.',
      ],
      visual: {
        kind: 'spot',
        cue: 'Sort five names',
        ask: 'Is this likely to work as a display name?',
        options: ['Likely yes', 'Likely no'],
        rounds: [
          {
            sample: { text: 'LunaBuilds', uni: 'bold', size: 48 },
            answer: 1,
            why: 'These are special letters, and names take ordinary ones.',
          },
          {
            sample: { text: 'LunaBuilds', uni: 'none', size: 48 },
            answer: 0,
            why: 'Ten ordinary letters, well inside the limit of 20.',
          },
          {
            sample: { text: 'Lu', uni: 'none', size: 48 },
            answer: 1,
            why: 'Two letters is one short of the minimum.',
          },
          { sample: { text: '☆Luna☆', uni: 'none', size: 48 }, answer: 1, why: 'Stars are symbols.' },
          {
            sample: { text: 'Luna2016', uni: 'none', size: 48 },
            answer: 0,
            why: 'Numbers are fine. Leave out your birth year if it says how old you are.',
          },
        ],
      },
    },
    {
      heading: 'Where does cursive work on Roblox?',
      text: [
        'Longer text fields and pictures have more freedom than names. Everything still goes through the chat filter or image moderation. Discord does accept cursive in display names, so a [Discord server](/cursive-fonts-for-discord/) can carry the style for your group.',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose a place',
        layout: 'rail',
        items: [
          {
            label: 'Community icon',
            lines: [{ text: 'Luna', font: 'Lobster', size: 88 }],
            title: 'The best place for it.',
            note: 'It is a picture, so any script works once the image is approved.',
            verdict: 'yes',
          },
          {
            label: 'Clothing art',
            lines: [{ text: 'Moonlight', font: 'Pacifico', size: 58 }],
            title: 'Also a picture.',
            note: 'Draw the word into the shirt template before you upload it.',
            verdict: 'yes',
          },
          {
            label: 'Description',
            lines: [{ text: 'Welcome in', uni: 'bold', size: 42 }],
            title: 'Usually, as a heading.',
            note: 'If special letters turn into # signs, the filter has blocked them. Use plain text there.',
            verdict: 'maybe',
          },
          {
            label: 'Chat',
            lines: [{ text: 'hello', uni: 'none', size: 44 }],
            title: 'Use plain letters.',
            note: 'The filter has to read every message, and it often hides what it cannot read.',
            verdict: 'no',
          },
          {
            label: 'Username',
            lines: [{ text: 'LunaBuilds', uni: 'none', size: 42 }],
            title: 'Plain only.',
            note: 'Letters, numbers and one underscore that is not at either end.',
            verdict: 'no',
          },
        ],
      },
    },
    {
      heading: 'How small will your icon be?',
      text: [
        'Roblox asks for a [512 × 512 square](https://create.roblox.com/docs/production/publishing/experience-icons) for experience icons and may show it at about 150 pixels. The same size suits a community icon. Thin script fades first, so choose a heavy one, such as [gangster cursive](/gangster-cursive-font-generator/).',
      ],
      visual: {
        kind: 'slider',
        cue: 'Shrink the letters',
        text: 'Luna',
        font: 'Lobster',
        param: 'size',
        label: 'Letter size',
        min: 12,
        max: 120,
        value: 90,
        unit: 'px',
        ground: '#8c1033',
        ink: '#ffffff',
        notes: [
          [18, 'Too small', 'Only the first letter can be made out. Use an initial instead of a word.'],
          [40, 'Small icon', 'Four letters in a heavy script still hold together.'],
          [
            120,
            'Full size',
            'Every loop is clear. Nobody sees it this large for long, so check the small version too.',
          ],
        ],
      },
    },
    {
      heading: 'Making a community icon step by step',
      text: [
        'An icon with one to four letters is quick to make and easy to recognise in a list. For a softer look, draw the letters in the [cute cursive generator](/cute-cursive-font-generator/).',
      ],
      visual: {
        kind: 'steps',
        cue: 'From letters to icon',
        frame: 'phone',
        steps: [
          {
            title: 'Choose the initials',
            text: 'Open Community icon above and write up to four letters.',
            scene: [
              { kind: 'field', text: 'Luna', on: true },
              { kind: 'row', text: 'Luna', font: 'Lobster', on: true, size: 40 },
            ],
          },
          {
            title: 'Check the small one',
            text: 'The little copy in the preview shows it at list size.',
            scene: [
              { kind: 'row', text: 'Luna', font: 'Lobster', size: 22, on: true },
              { kind: 'note', text: 'Still readable? Good.' },
            ],
          },
          {
            title: 'Download and upload',
            text: 'Save the PNG, then add it in your community’s settings. Roblox reviews images before others see them.',
            scene: [
              { kind: 'button', text: 'Download icon' },
              { kind: 'toast', text: 'Icon saved at 512 × 512' },
            ],
          },
        ],
      },
    },
  ],
  questionsTitle: 'Roblox font questions',
  questions: [
    {
      question: 'Why do other sites offer cursive Roblox names?',
      answer:
        'They convert any text without checking where it can be used. The letters copy correctly, but the name field is reported to refuse them.',
    },
    {
      question: 'How often can I change my display name?',
      answer:
        'Roblox said once every 7 days when it introduced display names. Changing the username is separate and costs Robux.',
    },
    {
      question: 'Is a cursive icon allowed?',
      answer:
        'Lettering is fine as long as the words follow the Community Standards. Every image is checked by moderation before other people can see it.',
    },
    {
      question: 'What if the name I want is taken?',
      answer:
        'Display names do not have to be unique, so several people can share one. Usernames do, so try one of the longer ideas in the list for that.',
    },
    {
      question: 'Is this page made by Roblox?',
      answer: 'No. It is an independent tool and has no connection with Roblox Corporation.',
    },
  ],
};
