import type { Tool } from './types';

/** The same ruling, moved so that a centred line of text sits on it. */
const lined = 'linear-gradient(#0000 47px,#a9c3dc 47px) 0 calc(50% - 17px)/100% 48px,#fffefb';
const schoolLines =
  'url(data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2712%27%20height=%2756%27%3E%3Cpath%20stroke=%27%23e59aa5%27%20d=%27M0%20.5h12%27/%3E%3Cpath%20stroke=%27%238fb0cd%27%20d=%27M0%2015.5h7%27/%3E%3Cpath%20stroke=%27%236f97bd%27%20d=%27M0%2029.5h12%27/%3E%3C/svg%3E) 0 calc(50% + 12px)/12px 56px,#fffefb';
const dots = 'radial-gradient(#b8c6d4 1.6px,#0000 2px) 0 0/22px 22px,#fffefb';
const ink = '#1d2c6b';

export const handwriting: Tool = {
  path: 'cursive-handwriting-font-generator',
  group: 'style',
  menu: 'Cursive Handwriting',
  h1: 'Cursive Handwriting Font Generator',
  title: 'Cursive Handwriting Font Generator: Text on Paper',
  description:
    'Turn typed notes and letters into cursive handwriting on ruled, dotted or plain paper. Natural variation, page breaks and A4 pages you can print.',
  intro: 'Type a note and see it written by hand on ruled paper, page by page.',
  short: 'Letters and notes written on ruled paper, ready to print',
  related: [
    'cursive-calligraphy-font-generator',
    'cursive-font-copy-and-paste',
    'beautiful-cursive-font-generator',
  ],
  generator: {
    id: 'handwriting',
    label: 'Type your note or letter',
    placeholder: 'Dear Nora,',
    max: 6000,
    long: true,
    views: {
      key: 'paper',
      options: [
        ['Ruled', 'ruled'],
        ['Dotted', 'grid'],
        ['School lines', 'school'],
        ['Cream', 'cream'],
        ['Plain', 'plain'],
      ],
    },
    fonts: [
      ['Homemade Apple', 'Everyday'],
      ['La Belle Aurore', 'Old letters'],
      ['Cedarville Cursive', 'School'],
      ['Caveat', 'Everyday'],
      ['Mr De Haviland', 'Old letters'],
      ['Nothing You Could Do', 'Everyday'],
      ['League Script', 'School'],
      ['Meddon', 'Old letters'],
      ['Playwrite US Trad', 'School'],
      ['Zeyada', 'Everyday'],
      ['Mrs Saint Delafield', 'Old letters'],
      ['Dancing Script', 'Everyday'],
    ],
    controls: [
      {
        type: 'colours',
        key: 'pen',
        label: 'Pen',
        options: [
          ['Blue', '#1d2c8a'],
          ['Black', '#1b1a20'],
          ['Blue-black', '#22304f'],
          ['Green', '#1f5a3c'],
          ['Red', '#a3172a'],
          ['Pencil', '#6b6a70'],
        ],
        any: true,
      },
      { type: 'range', key: 'size', label: 'Writing size', min: 50, max: 160, step: 5 },
      { type: 'range', key: 'natural', label: 'Natural variation', min: 0, max: 100, step: 5 },
      { type: 'switch', key: 'margin', label: 'Red margin line' },
    ],
    buttons: [
      { act: 'save', label: 'Download this page', main: true },
      { act: 'every', label: 'Download every page' },
      { act: 'reset', label: 'Reset' },
    ],
    start: {
      text: 'Dear Nora,\n\nThe garden has gone wild since you left. The roses climbed over the wall and the cat has claimed your chair by the window.\n\nCome back in June, when the evenings are long. I will keep a kettle on and a seat free.\n\nWith love,\nAmelia',
      font: 'Homemade Apple',
      kind: 'All',
      paper: 'ruled',
      pen: '#1d2c8a',
      size: 65,
      natural: 45,
      margin: true,
      page: 0,
    },
  },
  sections: [
    {
      heading: 'What does cursive handwriting look like as a font?',
      text: [
        'A handwriting font is made from one person’s letters, scanned or drawn and then repeated. Good ones keep the small faults: a baseline that wanders, loops of different sizes, a pen that lifts in the middle of a word.',
        'A font repeats itself exactly, which real writing never does. The “Natural variation” slider shifts and tilts each word a little so the page looks less printed. To send script as text and not as a page, [copy and paste cursive letters](/cursive-font-copy-and-paste/). To type in script in a document, see [cursive fonts in Word and Google Docs](/blog/cursive-fonts-in-word-google-docs-canva/).',
      ],
      visual: {
        kind: 'hotspots',
        cue: 'Tap a number to see what makes it look handwritten',
        text: 'garden',
        font: 'Homemade Apple',
        points: [
          {
            at: 0,
            side: 'drop',
            title: 'An open descender',
            text: 'The tail of the g is quick and unfinished, the way a hurried pen leaves it.',
          },
          {
            at: 2,
            side: 'top',
            title: 'Uneven heights',
            text: 'The small letters are not all the same height. A formal script would line them up.',
          },
          {
            at: 3,
            side: 'join',
            title: 'A loose join',
            text: 'The link between letters is low and slightly slack.',
          },
          {
            at: 5,
            side: 'base',
            title: 'Even pressure',
            text: 'Pen and pencil leave a line of about one width, with none of the swell of calligraphy.',
          },
        ],
      },
    },
    {
      heading: 'How cursive writing joins letters',
      text: [
        'In cursive writing the pen stays on the paper through most of a word. Each letter ends with a stroke that becomes the start of the next.',
        'Loops do the work. The pen climbs on the right, turns over the top and comes down on the left, crossing its own path near the baseline. For letters shaped by the nib, see [cursive calligraphy](/cursive-calligraphy-font-generator/).',
      ],
      visual: {
        kind: 'stroke',
        cue: 'Drag the slider to write the line',
        mode: 'write',
        word: 'eleel',
        value: 45,
        notes: [
          [20, 'The first small loop.', 'A short climb and a tight turn, as in a lowercase e.'],
          [45, 'The tall loop.', 'The same movement, more than twice as high, makes an l.'],
          [
            80,
            'Two small loops together.',
            'The join between them is only the end of one and the start of the next.',
          ],
          [100, 'The exit stroke.', 'The pen lifts here, at the end of the word.'],
        ],
      },
    },
    {
      heading: 'Ruled, dotted or plain paper?',
      text: [
        'Paper changes the character of a page as much as the pen does. Ruled lines suggest a school book or a letter pad. Plain cream looks like stationery.',
        'All five papers are in the tool, and each one prints at A4.',
      ],
      visual: {
        kind: 'pick',
        cue: 'Put the same line on each paper',
        items: [
          {
            label: 'Ruled',
            ground: lined,
            ink,
            lines: [
              { text: 'See you soon', font: 'Homemade Apple', css: 'font-size:30px;line-height:48px;' },
            ],
            title: 'For letters and study notes.',
            note: 'The writing sits on the line, so long pages stay straight.',
          },
          {
            label: 'Dotted',
            ground: dots,
            ink: '#1b1a20',
            lines: [{ text: 'See you soon', font: 'Caveat', size: 50 }],
            title: 'For journals.',
            note: 'The dots guide the eye without drawing a line through the page.',
          },
          {
            label: 'School lines',
            ground: schoolLines,
            ink: '#1b1a20',
            lines: [{ text: 'See you soon', font: 'Playwrite US Trad', css: 'font-size:28px;' }],
            title: 'For handwriting practice.',
            note: 'A dashed middle line shows how tall the small letters should be.',
          },
          {
            label: 'Cream',
            ground: '#fbf3df',
            ink: '#22304f',
            lines: [{ text: 'See you soon', font: 'La Belle Aurore', size: 48 }],
            title: 'For a letter worth keeping.',
            note: 'Pair it with blue-black ink and one of the old-letter hands.',
          },
        ],
      },
    },
    {
      heading: 'How slant changes a hand',
      text: [
        'Slant is one of the first things people notice in handwriting. A light forward lean looks fluent. Upright letters look careful and a little younger.',
        'A steep slant is harder to read in a long letter, because the loops close up. School and casual scripts are compared in [how to choose a cursive font](/blog/choosing-a-cursive-font/).',
      ],
      visual: {
        kind: 'slider',
        cue: 'Lean the writing',
        text: 'With love',
        font: 'Cedarville Cursive',
        param: 'slant',
        label: 'Slant added',
        min: -15,
        max: 35,
        value: 0,
        unit: '°',
        size: 78,
        ground: '#fffefb',
        ink,
        notes: [
          [-5, 'Leaning back.', 'Common in left-handed writing, and distinctive in a signature.'],
          [6, 'As written.', 'Close to the slant the writer used.'],
          [18, 'Leaning forward.', 'Looks quick and confident, and is still easy to read.'],
          [35, 'Very steep.', 'Fine for one line. Tiring for a page.'],
        ],
      },
    },
  ],
  questionsTitle: 'Handwriting questions',
  questions: [
    {
      question: 'Can I turn a long document into handwriting?',
      answer:
        'Yes, up to 6,000 characters at a time. The tool breaks it into A4 pages and you can download one page or all of them.',
    },
    {
      question: 'Which cursive font looks most like real handwriting?',
      answer:
        'Homemade Apple and La Belle Aurore keep the most irregular strokes. Cedarville Cursive looks like a neat school hand. Turn natural variation up to about 45% with any of them.',
    },
    {
      question: 'How do I print it at the right size?',
      answer:
        'Each page is A4 at 150 dots per inch. Choose A4 paper and 100% scale. On US Letter paper, choose “fit to page”.',
    },
    {
      question: 'Can I use my own handwriting?',
      answer:
        'Not here. The tool uses handwriting fonts from Google Fonts. Making a font from your own hand needs a separate font-making program.',
    },
    {
      question: 'Should I send this instead of a handwritten letter?',
      answer:
        'It is good for invitations, journals, props and gift notes. When someone expects your own hand, such as on a signed document, write it yourself.',
    },
  ],
};
