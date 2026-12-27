import type { Tool } from './types';

export const pinterest: Tool = {
  path: 'cursive-fonts-for-pinterest',
  group: 'social',
  h1: 'Cursive Fonts for Pinterest',
  title: 'Cursive Fonts for Pinterest: Pin and Board Maker',
  description:
    'Make a 1000 × 1500 pin with a cursive headline, write the plain title that search can read, and preview your board name with live character counts.',
  intro: 'Put the cursive on the picture and keep the title searchable. Download a 1000 × 1500 pin.',
  short: 'Tall pins with a cursive headline and a title search can read',
  related: [
    'beautiful-cursive-font-generator',
    'cursive-calligraphy-font-generator',
    'instagram-cursive-font-generator',
  ],
  generator: {
    id: 'pinterest',
    custom: true,
    label: 'Write the headline on the pin',
    placeholder: 'Two to six words work best',
    max: 60,
    fonts: [
      ['Parisienne', 'Script'],
      ['Great Vibes', 'Script'],
      ['Dancing Script', 'Script'],
      ['Sacramento', 'Script'],
      ['Pacifico', 'Script'],
      ['Allura', 'Script'],
    ],
    controls: [
      {
        type: 'chips',
        key: 'look',
        label: 'Colours',
        options: [
          ['Linen', 'linen'],
          ['Berry', 'berry'],
          ['Sage', 'sage'],
          ['Sky', 'sky'],
          ['Clay', 'clay'],
        ],
      },
      {
        type: 'chips',
        key: 'place',
        label: 'Headline',
        options: [
          ['Top', 'top'],
          ['Middle', 'middle'],
          ['Bottom', 'bottom'],
        ],
      },
    ],
    buttons: [],
    start: {
      text: 'Slow Sunday Baking',
      title: 'Easy lemon loaf recipe for beginners',
      about:
        'An easy lemon loaf recipe with six ingredients, ready in an hour. Good for beginners and slow Sunday afternoons.',
      board: 'Slow Sunday Baking',
      font: 'Parisienne',
      look: 'linen',
      place: 'top',
    },
  },
  sections: [
    {
      heading: 'Should a Pinterest title be in cursive?',
      text: [
        'Put the cursive on the image and leave the title plain. People find pins by searching, and a title in special letters may not match what they type.',
        'The result still looks like cursive in the feed, because the picture is what people notice first.',
      ],
      visual: {
        kind: 'compare',
        cue: 'Drag between a plain title and a cursive one',
        a: {
          label: 'Searchable',
          text: 'Easy lemon loaf\nrecipe for beginners',
          size: 34,
          css: 'font-family:var(--font-sans);font-weight:600',
          ground: '#fbf3ea',
          ink: '#22080f',
        },
        b: {
          label: 'Hard to find',
          text: 'Easy lemon loaf\nrecipe for beginners',
          uni: 'bold',
          size: 34,
          ground: '#f3e0e0',
          ink: '#22080f',
        },
        note: 'Both titles say the same thing to a person. Only the first is made of the letters that people type into the search box.',
      },
    },
    {
      heading: 'Which script reads well on a small pin?',
      text: [
        'Most people see a pin on a phone, at about a third of its real size. A script with tall small letters survives that far better than one with long loops. The guide to [choosing a cursive font](/blog/choosing-a-cursive-font/) names scripts that stay clear when small.',
      ],
      visual: {
        kind: 'measure',
        cue: 'Compare the size of the small letters',
        word: 'baking',
        fonts: ['Pacifico', 'Dancing Script', 'Parisienne', 'Allura', 'Great Vibes', 'Sacramento'],
        metrics: ['xheight', 'thin'],
      },
    },
    {
      heading: 'How long can titles, descriptions and board names be?',
      text: [
        'Pinterest allows [100 characters for a title and up to 800 for a description](https://help.pinterest.com/en-gb/article/review-pin-specs). Board names are usually [given as 50](https://lettercounter.org/blog/pinterest-character-limit-guide/).',
        'The description does not show under a pin in the feed, but it helps Pinterest work out who might like it.',
      ],
      visual: {
        kind: 'analyse',
        cue: 'Type a title and see where it fits',
        mode: 'limits',
        text: 'Easy lemon loaf recipe for beginners',
        uni: 'none',
        limits: [
          { place: 'Board name', max: 50 },
          { place: 'Pin title', max: 100 },
          { place: 'Description', max: 800 },
        ],
      },
    },
    {
      heading: 'Pin headlines to borrow',
      text: [
        'A headline in script needs few words. Let it set the mood and leave the detail to the plain line under it. For wedding boards, look through the [beautiful cursive fonts](/beautiful-cursive-font-generator/). For quotes, try [cursive calligraphy](/cursive-calligraphy-font-generator/).',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose a subject',
        items: [
          {
            label: 'Recipes',
            lines: [
              { text: 'Slow Sunday', font: 'Parisienne', size: 68 },
              { text: 'Lemon loaf in an hour', uni: 'none', size: 18 },
            ],
            title: 'Mood first, dish second.',
            note: 'The plain line names what is being cooked.',
            ground: '#fbf3ea',
            ink: '#4d1524',
          },
          {
            label: 'Weddings',
            lines: [
              { text: 'Say I Do', font: 'Great Vibes', size: 78 },
              { text: 'Garden ceremony ideas', uni: 'none', size: 18 },
            ],
            title: 'Formal script, big and short.',
            note: 'Great Vibes has thin strokes, so give it three words at most.',
            ground: '#f3e4e8',
            ink: '#5a1230',
          },
          {
            label: 'Home',
            lines: [
              { text: 'Calm Corners', font: 'Allura', size: 72 },
              { text: 'Small reading nooks', uni: 'none', size: 18 },
            ],
            title: 'A gentle, airy script.',
            note: 'Pair it with a photo that has empty wall or sky at the top.',
            ground: '#dfe7d8',
            ink: '#22391f',
          },
          {
            label: 'Crafts',
            lines: [
              { text: 'Make It Today', font: 'Pacifico', size: 52 },
              { text: 'Paper flowers, step by step', uni: 'none', size: 18 },
            ],
            title: 'Round and friendly.',
            note: 'Pacifico is the easiest of these to read on a phone.',
            ground: '#d8e8f2',
            ink: '#12344c',
          },
        ],
      },
    },
  ],
  questionsTitle: 'Pinterest font questions',
  questions: [
    {
      question: 'What size is the pin I download?',
      answer:
        'It is a PNG of 1000 × 1500 pixels, the two to three shape that Pinterest recommends for a standard pin.',
    },
    {
      question: 'Can I use a cursive board name?',
      answer:
        'You can copy one from this page. A plain name is easier to search for, so many people keep the board plain and put the cursive on its cover.',
    },
    {
      question: 'Why does my description need the words from the title?',
      answer:
        'It gives Pinterest a second sign of what the pin is about. The note under the fields tells you which title words are missing.',
    },
    {
      question: 'May I sell something with a pin made here?',
      answer:
        'The six scripts come from Google Fonts and have open licences that allow commercial use. The picture itself is yours to use.',
    },
    {
      question: 'Can I put my own photo behind the words?',
      answer:
        'Not on this page. Make a transparent word on the beautiful cursive page and lay it over your photo in an image editor.',
    },
  ],
};
