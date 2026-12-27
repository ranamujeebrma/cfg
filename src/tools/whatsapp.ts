import type { Tool } from './types';

export const whatsapp: Tool = {
  path: 'cursive-fonts-for-whatsapp',
  group: 'social',
  h1: 'Cursive Fonts for WhatsApp',
  title: 'Cursive Fonts for WhatsApp: Messages and About',
  description:
    'Mix cursive letters with WhatsApp bold, italic and strikethrough, see the finished message in a chat bubble, and fit your About line or group name.',
  intro: 'Select words, turn them cursive, bold or italic, and see the message as it will arrive.',
  short: 'Chat bubble editor that mixes cursive with bold and italic',
  related: ['cursive-fonts-for-facebook', 'cursive-font-copy-and-paste', 'cursive-fonts-for-discord'],
  generator: {
    id: 'whatsapp',
    custom: true,
    label: 'Write your message',
    placeholder: 'Write a message, then select the words to change',
    max: 1200,
    long: true,
    views: {
      key: 'view',
      options: [
        ['Message', 'message'],
        ['About', 'about'],
        ['Group name', 'group'],
      ],
    },
    controls: [],
    buttons: [],
    start: {
      text: '𝓗𝓪𝓹𝓹𝔂 𝓫𝓲𝓻𝓽𝓱𝓭𝓪𝔂 🎂\nHave the *best* day. Cake at _six_, bring nothing.\n~No surprises~ Maybe one surprise.',
      message:
        '𝓗𝓪𝓹𝓹𝔂 𝓫𝓲𝓻𝓽𝓱𝓭𝓪𝔂 🎂\nHave the *best* day. Cake at _six_, bring nothing.\n~No surprises~ Maybe one surprise.',
      about: '𝓼𝓵𝓸𝔀 𝓶𝓸𝓻𝓷𝓲𝓷𝓰𝓼 ☕ calls after six',
      group: '𝓢𝓾𝓷𝓭𝓪𝔂 𝓵𝓾𝓷𝓬𝓱 🍋',
      view: 'message',
    },
  },
  sections: [
    {
      heading: 'WhatsApp formatting or cursive letters?',
      text: [
        'WhatsApp has its own formatting. Stars make bold, underscores make italics and tildes cross words out. There is [no symbol for cursive](https://www.macrumors.com/how-to/how-to-master-whatsapps-text-formatting-options/), so those letters have to be [copied and pasted](/cursive-font-copy-and-paste/).',
        'The two work together, because one changes how WhatsApp draws a word and the other changes the letters themselves.',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose a look and see what you type',
        items: [
          {
            label: 'Bold',
            lines: [{ text: 'dinner at six', size: 38, css: 'font-family:var(--font-sans);font-weight:700' }],
            title: 'Type *dinner at six*',
            note: 'The stars vanish when you send it. Search still finds the words.',
          },
          {
            label: 'Italic',
            lines: [
              { text: 'dinner at six', size: 38, css: 'font-family:var(--font-sans);font-style:italic' },
            ],
            title: 'Type _dinner at six_',
            note: 'Slanted, but not joined. It is an italic, not a cursive.',
          },
          {
            label: 'Cursive',
            lines: [{ text: 'dinner at six', uni: 'bold', size: 38 }],
            title: 'Paste the letters',
            note: 'WhatsApp cannot make these itself. Copy them from the editor above.',
          },
          {
            label: 'Both',
            lines: [{ text: 'dinner at six', uni: 'cursive', size: 38, css: 'text-decoration:line-through' }],
            title: 'Wrap pasted letters in ~tildes~',
            note: 'WhatsApp’s formatting can go around cursive letters too.',
          },
        ],
      },
    },
    {
      heading: 'How do I send a cursive message on WhatsApp?',
      text: [
        'It takes a copy and a paste, and the person you write to needs nothing installed. If they see squares, the cause is explained in [why cursive text shows as boxes](/blog/why-cursive-text-shows-as-boxes/).',
      ],
      visual: {
        kind: 'steps',
        cue: 'Follow a message from here to the chat',
        frame: 'phone',
        steps: [
          {
            title: 'Select the words',
            text: 'Highlight a greeting or a name in the box above.',
            scene: [
              { kind: 'field', text: 'Happy birthday', on: true },
              { kind: 'field', text: 'Cake at six' },
            ],
          },
          {
            title: 'Press Cursive',
            text: 'Only the selected words change. The bubble updates as you go.',
            scene: [
              { kind: 'field', text: 'Happy birthday', uni: 'bold', on: true, size: 24 },
              { kind: 'button', text: 'Cursive' },
            ],
          },
          {
            title: 'Copy and paste',
            text: 'Hold your finger on the message field in the chat and choose Paste.',
            scene: [
              { kind: 'bubble', text: 'Are you home today?' },
              { kind: 'field', text: 'Happy birthday', uni: 'bold', on: true, size: 24 },
            ],
          },
          {
            title: 'Send it',
            text: 'It arrives in the same letters on phones, tablets and WhatsApp Web.',
            scene: [
              { kind: 'bubble', text: 'Are you home today?' },
              { kind: 'bubble', text: 'Happy birthday', uni: 'bold', on: true, size: 24 },
            ],
          },
        ],
      },
    },
    {
      heading: 'About lines and group names that fit',
      text: [
        'The commonly quoted limits are [139 characters for About and 100 for a group name](https://typecount.com/blog/whatsapp-character-limit). A chat list cuts long names much sooner, so put the important word first. For posts and Pages, use [cursive fonts for Facebook](/cursive-fonts-for-facebook/).',
      ],
      visual: {
        kind: 'analyse',
        cue: 'Type a name and see what fits',
        mode: 'limits',
        text: 'Sunday lunch club',
        uni: 'bold',
        limits: [
          { place: 'Your own display name', max: 25 },
          { place: 'Group name', max: 100 },
          { place: 'About', max: 139 },
        ],
      },
    },
    {
      heading: 'When is plain text kinder?',
      text: [
        'A screen reader may spell out cursive letters one by one, or skip them. In a family group that can shut somebody out, so keep times, places and anything urgent plain.',
      ],
      visual: {
        kind: 'compare',
        cue: 'Drag between two versions of one message',
        a: {
          label: 'Cursive greeting',
          text: '𝓢𝓾𝓷𝓭𝓪𝔂 𝓵𝓾𝓷𝓬𝓱\n12.30 at Mum’s\nBring a pudding',
          uni: 'none',
          size: 29,
          ground: '#dcf3cf',
          ink: '#1c1719',
        },
        b: {
          label: 'All cursive',
          text: 'Sunday lunch\n12.30 at Mum’s\nBring a pudding',
          uni: 'bold',
          size: 29,
          ground: '#f3e8e8',
          ink: '#1c1719',
        },
        note: 'The greeting carries the mood. The time and place can be read, searched for and copied into a calendar.',
      },
    },
  ],
  questionsTitle: 'WhatsApp font questions',
  questions: [
    {
      question: 'Does WhatsApp have a cursive font?',
      answer:
        'No. It offers bold, italic, strikethrough, monospace, lists and quotes. Cursive has to be pasted as special letters, which is what this page makes.',
    },
    {
      question: 'Why do I see stars instead of bold words?',
      answer:
        'The star must touch the word on both sides. Write *word*, not * word *. The bubble above follows the same rule, so you can check before sending.',
    },
    {
      question: 'Can I use cursive in a WhatsApp Status?',
      answer:
        'Yes. Paste the letters into a text status. The app’s own font button changes ordinary letters only, so it leaves pasted cursive as it is.',
    },
    {
      question: 'Can I still search for a message written in cursive?',
      answer:
        'Usually not by typing plain letters. Keep one ordinary word in the message if you will need to find it later.',
    },
    {
      question: 'Is my message sent anywhere by this page?',
      answer: 'No. The text is changed inside your browser and is not uploaded.',
    },
  ],
};
