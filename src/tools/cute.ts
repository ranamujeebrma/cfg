import type { Tool } from './types';

export const cute: Tool = {
  path: 'cute-cursive-font-generator',
  group: 'style',
  menu: 'Cute Cursive',
  h1: 'Cute Cursive Font Generator',
  title: 'Cute Cursive Font Generator: Sweet Text with Hearts',
  description:
    'Make cute cursive stickers with rounded letters, hearts, bows and a white cut line. Save a clear PNG, or copy the same words as text with emoji.',
  intro: 'Turn a name or a sweet note into a sticker, or copy it as text with emoji.',
  short: 'Rounded stickers with hearts, bows and a white border',
  related: [
    'fancy-cursive-font-generator',
    'beautiful-cursive-font-generator',
    'instagram-cursive-font-generator',
  ],
  generator: {
    id: 'cute',
    label: 'Write something sweet',
    placeholder: 'A name, a hello, a little note',
    max: 50,
    fonts: [
      ['Pacifico', 'Round'],
      ['Grand Hotel', 'Round'],
      ['Cookie', 'Bouncy'],
      ['Leckerli One', 'Chunky'],
      ['Sofia', 'Round'],
      ['Oleo Script', 'Chunky'],
      ['Lobster Two', 'Chunky'],
      ['Dancing Script', 'Bouncy'],
      ['Satisfy', 'Bouncy'],
      ['Courgette', 'Round'],
      ['Milonga', 'Bouncy'],
      ['Chewy', 'Chunky'],
    ],
    controls: [
      {
        type: 'chips',
        key: 'colours',
        label: 'Colours',
        options: [
          ['Berry', 'berry'],
          ['Peach', 'peach'],
          ['Lilac', 'lilac'],
          ['Mint', 'mint'],
          ['Sky', 'sky'],
          ['Sunny', 'sunny'],
        ],
      },
      {
        type: 'chips',
        key: 'charm',
        label: 'Around the words',
        options: [
          ['Hearts', 'heart'],
          ['Stars', 'star'],
          ['Flowers', 'flower'],
          ['Bows', 'bow'],
          ['Nothing', 'none'],
        ],
      },
      { type: 'range', key: 'many', label: 'How many', min: 1, max: 14, when: 'charm:heart,star,flower,bow' },
      { type: 'range', key: 'curve', label: 'Curve', min: -80, max: 80, step: 5 },
      { type: 'range', key: 'border', label: 'White border', min: 0, max: 40, step: 2 },
      { type: 'switch', key: 'shine', label: 'Glossy shine' },
      {
        type: 'chips',
        key: 'emoji',
        label: 'Text version ends',
        options: [
          ['♡ ♡', '♡ | ♡'],
          ['🌸 🌸', '🌸 | 🌸'],
          ['✨ ✨', '✨ | ✨'],
          ['🎀 🎀', '🎀 | 🎀'],
          ['🧸 ♡', '🧸 | ♡'],
          ['None', '|'],
        ],
      },
      { type: 'report', name: 'text' },
    ],
    buttons: [
      { act: 'save', label: 'Download sticker', main: true },
      { act: 'copy', label: 'Copy as text' },
      { act: 'reset', label: 'Reset' },
    ],
    start: {
      text: 'hello sunshine',
      font: 'Pacifico',
      kind: 'All',
      colours: 'berry',
      charm: 'heart',
      many: 7,
      curve: 20,
      border: 18,
      shine: true,
      emoji: '🌸 | 🌸',
    },
  },
  sections: [
    {
      heading: 'What makes a cursive font look cute?',
      text: [
        'Cute script is round and heavy, with short tails and big lowercase letters. [Formal script](/beautiful-cursive-font-generator/) is the opposite: thin, slanted, with tall capitals.',
        'The words matter as well. Short, all-lowercase phrases look friendlier than full sentences with capitals.',
      ],
      visual: {
        kind: 'compare',
        cue: 'Drag from formal to cute',
        a: {
          label: 'Formal',
          text: 'Sweet pea',
          font: 'Pinyon Script',
          size: 74,
          ground: '#fffaf0',
          ink: '#3a2b26',
        },
        b: {
          label: 'Cute',
          text: 'sweet pea',
          font: 'Pacifico',
          size: 64,
          ground: '#ffe3ea',
          ink: '#c2185b',
        },
        note: 'The cute version has rounder bowls, one stroke width and no slant to speak of. It also stays clear at the size of a label.',
      },
    },
    {
      heading: 'Hearts, bows and emoji that match',
      text: [
        'Symbols do half the work in cute text. One kind on each side is enough. Emoji keep their own colours, so choose one that agrees with the photo or theme beside it. For frames and dividers as well, use [fancy cursive text](/fancy-cursive-font-generator/).',
      ],
      visual: {
        kind: 'builder',
        cue: 'Build a line to copy',
        text: 'little star',
        uni: 'bold',
        start: [1, 1, 0],
        groups: [
          {
            label: 'Letters',
            options: [
              { label: 'Light', uni: 'cursive' },
              { label: 'Bold', uni: 'bold' },
              { label: 'Bubbles', uni: 'ci' },
            ],
          },
          {
            label: 'Ends',
            options: [
              { label: '♡', left: '♡ ', right: ' ♡' },
              { label: '🌸', left: '🌸 ', right: ' 🌸' },
              { label: '🎀', left: '🎀 ', right: ' 🎀' },
              { label: '⋆', left: '⋆｡˚ ', right: ' ˚｡⋆' },
            ],
          },
          {
            label: 'Middle',
            options: [{ label: 'Space' }, { label: '♡', join: '♡' }, { label: '✧', join: '✧' }],
          },
        ],
      },
    },
    {
      heading: 'Colours for sweet, soft lettering',
      text: [
        'Aesthetics in cute lettering lean on warm, clean colours with a darker shade of the same hue for the lower half of each letter. That small step gives the letters their rounded look.',
        'A white border keeps the word readable on any background, from a laptop lid to a busy photo.',
      ],
      visual: {
        kind: 'pick',
        cue: 'Try a colour family',
        items: [
          {
            label: 'Berry',
            ground: '#ffe3ea',
            ink: '#c2185b',
            lines: [{ text: 'lucky girl', font: 'Pacifico', size: 60 }],
            title: 'Pink into raspberry.',
            note: 'The classic for hearts, birthdays and nurseries.',
          },
          {
            label: 'Lilac',
            ground: '#f0e6fb',
            ink: '#6b3fb8',
            lines: [{ text: 'dream on', font: 'Grand Hotel', size: 74 }],
            title: 'Soft and sleepy.',
            note: 'Suits journals, playlists and stars.',
          },
          {
            label: 'Mint',
            ground: '#def5ee',
            ink: '#1b6f76',
            lines: [{ text: 'fresh start', font: 'Courgette', size: 54 }],
            title: 'Cool and clean.',
            note: 'Good for kitchen labels and planners, with pink flowers beside it.',
          },
          {
            label: 'Sunny',
            ground: '#fff1cc',
            ink: '#b34700',
            lines: [{ text: 'good morning', font: 'Leckerli One', size: 50 }],
            title: 'Warm and loud.',
            note: 'A thick script like Leckerli One carries yellow better than a thin one.',
          },
        ],
      },
    },
    {
      heading: 'What will you make?',
      text: [
        'The same word needs a different setup on a jar, a phone or a [birthday card](/birthday-card-generator/). Tell the quiz where it is going. For a profile, the [Instagram](/instagram-cursive-font-generator/) and [TikTok](/cursive-fonts-for-tiktok/) pages count the characters for you.',
      ],
      visual: {
        kind: 'quiz',
        cue: 'Pick one answer in each row',
        questions: [
          {
            ask: 'Where will it live?',
            options: [
              { label: 'On something real', points: [3, 0, 0] },
              { label: 'In a chat or bio', points: [0, 3, 0] },
              { label: 'On a photo', points: [0, 0, 3] },
            ],
          },
          {
            ask: 'Who is it for?',
            options: [
              { label: 'A child', points: [1, 0, 0] },
              { label: 'A friend', points: [0, 1, 1] },
              { label: 'My shop', points: [1, 0, 1] },
            ],
          },
        ],
        results: [
          {
            title: 'A sticker with a thick border.',
            text: 'Border around 24%, hearts or flowers, straight or gently curved. Print it on sticker paper and cut along the white.',
            sample: {
              text: 'Oliver’s jam',
              font: 'Leckerli One',
              size: 54,
              css: 'color:light-dark(#c2185b,#ff8fb8);',
            },
          },
          {
            title: 'Text with emoji.',
            text: 'Press “Copy as text”. It pastes as characters, so nobody has to open a picture.',
            sample: { text: '🌸 𝓱𝓮𝓵𝓵𝓸 𝔂𝓸𝓾 🌸', uni: 'none', size: 38 },
          },
          {
            title: 'A sticker with a thin border.',
            text: 'Border around 10%, more curve and a glossy shine. Place the PNG over your picture.',
            sample: {
              text: 'best day ever',
              font: 'Pacifico',
              size: 50,
              css: 'color:light-dark(#7a4fc9,#c9b0ff);',
            },
          },
        ],
      },
    },
  ],
  questionsTitle: 'Cute cursive questions',
  questions: [
    {
      question: 'Can I print these as stickers?',
      answer:
        'Yes. The PNG has a clear background and a white border to cut along. Print on sticker paper at any size up to about 6 inches wide for sharp edges.',
    },
    {
      question: 'Can I add the sticker to WhatsApp or a story?',
      answer:
        'Save the PNG, then add it as a photo or picture layer. Many phones can also turn a clear-background picture into a sticker from the gallery.',
    },
    {
      question: 'Which font is best for a child’s name?',
      answer:
        'Pacifico and Leckerli One have wide, simple shapes that a new reader can follow. Avoid scripts where the capital has a long loop.',
    },
    {
      question: 'Why do the emoji look different on my friend’s phone?',
      answer:
        'Each phone maker draws its own emoji. The heart you copy is the same character everywhere, but its picture changes. The sticker looks the same for everyone.',
    },
    {
      question: 'Can I remove the hearts?',
      answer:
        'Yes. Choose Nothing under “Around the words”. You can also change them to stars, flowers or bows.',
    },
  ],
};
