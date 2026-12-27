import type { Tool } from './types';

export const freeFire: Tool = {
  path: 'cursive-fonts-for-free-fire',
  group: 'game',
  h1: 'Cursive Fonts for Free Fire',
  title: 'Cursive Fonts for Free Fire: Names and Signature',
  description:
    'Make a cursive Free Fire nickname or guild name in 12 characters, and paint a signature word by word with colour codes such as [FF0000].',
  intro: 'Fit a nickname or guild name into 12 characters and paint your signature one word at a time.',
  short: 'Names in 12 characters and a signature painted with colour codes',
  related: ['cursive-fonts-for-pubg', 'cursive-fonts-for-minecraft', 'gangster-cursive-font-generator'],
  generator: {
    id: 'freefire',
    custom: true,
    label: 'Write your signature',
    placeholder: 'Write a few words',
    max: 80,
    views: {
      key: 'view',
      options: [
        ['Signature', 'sign'],
        ['Nickname', 'nick'],
        ['Guild name', 'guild'],
      ],
    },
    controls: [
      {
        type: 'chips',
        key: 'style',
        label: 'Letters',
        options: [
          ['Bold cursive', 'bold'],
          ['Light cursive', 'cursive'],
          ['Bold capitals', 'mix'],
          ['Plain', 'none'],
        ],
      },
      {
        type: 'chips',
        key: 'frame',
        label: 'Symbols',
        when: 'view:nick,guild',
        options: [
          ['None', '|'],
          ['亗', '亗|'],
          ['メ', '|メ'],
          ['ᴳᵒᵈ', 'ᴳᵒᵈ|'],
          ['☆ ☆', '☆|☆'],
          ['꧁ ꧂', '꧁|꧂'],
          ['༒ ༒', '༒|༒'],
        ],
      },
    ],
    buttons: [],
    start: {
      text: 'Booyah first, sorry later',
      nick: 'Zara',
      guild: 'Night Fox',
      sign: 'Booyah first, sorry later',
      view: 'sign',
      style: 'bold',
      frame: '亗|',
      ink: 'FF8C00',
      paint: 'FF0000,FF8C00,FFE600,FFFFFF',
      heavy: false,
    },
  },
  sections: [
    {
      heading: 'How do coloured signatures work in Free Fire?',
      text: [
        'You type a colour in square brackets and [the words after it change colour](https://www.sportskeeda.com/free-fire/free-fire-colorful-signature-codes-detailed-guide). [FF0000] is red and [00FF00] is green. The code is a hex value, the same kind that web pages use.',
        'You may still see the raw code in your own editor. Other players see the colours.',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose a code',
        items: [
          {
            label: 'FF0000',
            lines: [{ text: 'Booyah', uni: 'bold', size: 56 }],
            title: '[FF0000] is full red.',
            note: 'The first two digits are red, the middle two green and the last two blue.',
            ground: '#17131f',
            ink: '#ff3b3b',
          },
          {
            label: 'FF8C00',
            lines: [{ text: 'Booyah', uni: 'bold', size: 56 }],
            title: '[FF8C00] is orange.',
            note: 'Full red with half as much green.',
            ground: '#17131f',
            ink: '#ff8c00',
          },
          {
            label: '00E5FF',
            lines: [{ text: 'Booyah', uni: 'bold', size: 56 }],
            title: '[00E5FF] is cyan.',
            note: 'No red at all. It stands out well on a dark profile.',
            ground: '#17131f',
            ink: '#00e5ff',
          },
          {
            label: '2A1A4F',
            lines: [{ text: 'Booyah', uni: 'bold', size: 56 }],
            title: '[2A1A4F] is too dark.',
            note: 'All three pairs are low, so the words sink into the background.',
            ground: '#17131f',
            ink: '#4a347e',
          },
        ],
      },
    },
    {
      heading: 'Nicknames and guild names in 12 characters',
      text: [
        'Guides give 12 characters for [a nickname](https://www.sportskeeda.com/free-fire/how-create-stylish-free-fire-max-names) and [a guild name](https://sportskeeda.com/free-fire/how-create-custom-free-fire-guild-unique-symbols-name), though Garena does not publish a figure. Colour codes do not work here, so the lettering has to carry the style. A [PUBG Mobile name](/cursive-fonts-for-pubg/) has two more places.',
      ],
      visual: {
        kind: 'builder',
        cue: 'Build a name and watch the count',
        text: 'Zara',
        uni: 'bold',
        start: [1, 1, 0],
        groups: [
          {
            label: 'Before',
            options: [
              { label: 'None' },
              { label: '亗', left: '亗' },
              { label: '☆', left: '☆' },
              { label: '꧁', left: '꧁' },
            ],
          },
          {
            label: 'Letters',
            options: [
              { label: 'Light', uni: 'cursive' },
              { label: 'Bold', uni: 'bold' },
              { label: 'Gothic', uni: 'bf' },
            ],
          },
          {
            label: 'After',
            options: [
              { label: 'None' },
              { label: 'メ', right: 'メ' },
              { label: '☆', right: '☆' },
              { label: '꧂', right: '꧂' },
            ],
          },
        ],
      },
    },
    {
      heading: 'Pasting a signature without breaking the code',
      text: ['One missing bracket shows the whole code as text. Copy it in one go and add nothing by hand.'],
      visual: {
        kind: 'steps',
        cue: 'From here to your profile',
        frame: 'phone',
        steps: [
          {
            title: 'Paint and copy',
            text: 'Pick a colour, tap the words, then press Copy signature code.',
            scene: [
              { kind: 'row', text: 'Booyah first', uni: 'bold', on: true, size: 22 },
              { kind: 'button', text: 'Copy signature code' },
            ],
          },
          {
            title: 'Open your profile',
            text: 'In the game, tap your picture and then the edit button by the signature.',
            scene: [
              { kind: 'row', text: 'Zara', button: 'Edit' },
              { kind: 'note', text: 'Signature' },
            ],
          },
          {
            title: 'Paste it',
            text: 'The code is visible here. That is normal.',
            scene: [
              { kind: 'note', text: 'Signature' },
              { kind: 'field', text: '[FF0000]Booyah', on: true },
              { kind: 'button', text: 'OK' },
            ],
          },
          {
            title: 'Ask a friend to look',
            text: 'They see it in colour. If they see brackets, copy it again and replace the old text.',
            scene: [
              { kind: 'bubble', text: 'Does it show in red?' },
              { kind: 'bubble', text: 'Yes, looks great', on: true },
            ],
          },
        ],
      },
    },
    {
      heading: 'Which look suits your guild?',
      text: [
        'A guild name is read by strangers in a lobby. Decide what you want them to think before you add symbols. For a street look, see [gangster cursive](/gangster-cursive-font-generator/). For a softer one, try [cute cursive](/cute-cursive-font-generator/).',
      ],
      visual: {
        kind: 'quiz',
        cue: 'Three questions about your squad',
        questions: [
          {
            ask: 'How do you play?',
            options: [
              { label: 'Rush every fight', points: [2, 0, 1] },
              { label: 'Calm and careful', points: [0, 2, 1] },
              { label: 'Mostly for laughs', points: [0, 1, 2] },
            ],
          },
          {
            ask: 'How long is the name?',
            options: [
              { label: 'Up to 6 letters', points: [2, 1, 1] },
              { label: '7 to 10', points: [1, 2, 1] },
              { label: 'More than 10', points: [0, 2, 0] },
            ],
          },
          {
            ask: 'Who should notice it?',
            options: [
              { label: 'Rivals', points: [2, 1, 0] },
              { label: 'New members', points: [0, 2, 1] },
              { label: 'Our own friends', points: [0, 0, 2] },
            ],
          },
        ],
        results: [
          {
            title: 'Short and heavy',
            text: 'Bold cursive with 亗 in front. It still looks strong when small.',
            sample: { text: '亗Venom', uni: 'bold', size: 48 },
          },
          {
            title: 'Clean script, no symbols',
            text: 'Light cursive on its own, so all 12 places go to the name.',
            sample: { text: 'Night Fox', uni: 'cursive', size: 48 },
          },
          {
            title: 'Playful ends',
            text: 'Stars on both sides and a short, silly word.',
            sample: { text: '☆Oops☆', uni: 'bold', size: 48 },
          },
        ],
      },
    },
  ],
  questionsTitle: 'Free Fire font questions',
  questions: [
    {
      question: 'Can I have a coloured nickname in Free Fire?',
      answer:
        'No. Colour codes are read in the signature, not in the nickname. In a nickname the brackets would appear as text and use up your 12 places.',
    },
    {
      question: 'Does it cost anything to change a signature?',
      answer:
        'Guides say the signature can be changed for free, as often as you like. A new nickname costs diamonds or a name change card.',
    },
    {
      question: 'What does [b] do?',
      answer:
        'It makes the words after it bold. Switch Bold on above and the tool puts it at the start of the code.',
    },
    {
      question: 'Why does my guild name say it is too long?',
      answer: 'Symbols, spaces and frames all count. Remove the frame first, then choose a shorter word.',
    },
    {
      question: 'Is this an official Garena tool?',
      answer:
        'No. This is an independent page with no connection to Garena. It never asks for your login or player ID.',
    },
  ],
};
