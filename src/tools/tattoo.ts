import type { Tool } from './types';

export const tones: [string, string][] = [
  ['Porcelain', '#f4d8c6'],
  ['Light', '#e9bd9d'],
  ['Tan', '#d39c74'],
  ['Brown', '#a9714b'],
  ['Deep', '#7a4b31'],
  ['Dark', '#51301f'],
];
export const tattooInks: [string, string][] = [
  ['Black', '#17131a'],
  ['Grey', '#5b5a63'],
  ['Stencil purple', '#4b2a8c'],
  ['Red', '#a3172a'],
  ['Brown', '#5a3322'],
];

export const tattoo: Tool = {
  path: 'cursive-tattoo-font-generator',
  group: 'style',
  menu: 'Cursive Tattoo Fonts',
  h1: 'Cursive Tattoo Font Generator',
  title: 'Cursive Tattoo Font Generator: Preview and Download',
  description:
    'See a name, date or quote in 24 cursive tattoo fonts at real size on a forearm, on skin or on your own photo. Free stencil PNG that prints to scale.',
  intro: 'Preview a name or quote on skin, drawn to scale, then take the stencil to your artist.',
  short: 'Names and quotes at real size on skin, with a printable stencil',
  parent: undefined,
  related: [
    'cursive-tattoo-font-generator/feminine',
    'cursive-tattoo-font-generator/thin',
    'gangster-cursive-font-generator',
  ],
  generator: {
    id: 'tattoo',
    label: 'Write your tattoo here',
    placeholder: 'A name, a date, a short line',
    max: 160,
    views: {
      key: 'view',
      options: [
        ['Forearm', 'arm'],
        ['Skin', 'skin'],
        ['Stencil', 'stencil'],
        ['My photo', 'photo'],
      ],
    },
    extraViews: {
      key: 'unit',
      options: [
        ['Inches', 'in'],
        ['cm', 'cm'],
      ],
    },
    fonts: [
      ['Alex Brush', 'Elegant'],
      ['Sacramento', 'Fine line'],
      ['Allura', 'Elegant'],
      ['Dancing Script', 'Bold'],
      ['Great Vibes', 'Elegant'],
      ['WindSong', 'Fine line'],
      ['Monsieur La Doulaise', 'Ornate'],
      ['Pinyon Script', 'Elegant'],
      ['Mrs Saint Delafield', 'Fine line'],
      ['Mr Dafoe', 'Bold'],
      ['Italianno', 'Elegant'],
      ['League Script', 'Fine line'],
      ['Mea Culpa', 'Ornate'],
      ['Yellowtail', 'Bold'],
      ['Imperial Script', 'Elegant'],
      ['Whisper', 'Fine line'],
      ['Ballet', 'Ornate'],
      ['Kaushan Script', 'Bold'],
      ['Tangerine', 'Fine line'],
      ['Lovers Quarrel', 'Ornate'],
      ['Oleo Script', 'Bold'],
      ['Luxurious Script', 'Ornate'],
      ['Fleur De Leah', 'Ornate'],
      ['Lobster', 'Bold'],
    ],
    controls: [
      { type: 'report', name: 'size' },
      { type: 'range', key: 'width', label: 'Tattoo width', min: 20, max: 300, step: 5 },
      { type: 'range', key: 'curve', label: 'Curve', min: -100, max: 100, step: 5 },
      { type: 'range', key: 'weight', label: 'Line thickness', min: 0, max: 10 },
      { type: 'range', key: 'slant', label: 'Slant', min: -10, max: 25 },
      { type: 'range', key: 'turn', label: 'Turn', min: -90, max: 90, when: 'view:arm,photo' },
      { type: 'range', key: 'zoom', label: 'Size on photo', min: 8, max: 120, when: 'view:photo' },
      { type: 'colours', key: 'tone', label: 'Skin tone', options: tones, when: 'view:arm,skin' },
      { type: 'colours', key: 'ink', label: 'Ink', options: tattooInks, any: true },
      { type: 'switch', key: 'outline', label: 'Outline letters only' },
      { type: 'switch', key: 'flourish', label: 'Underline flourish' },
      { type: 'switch', key: 'mirror', label: 'Mirror the stencil file' },
      { type: 'switch', key: 'white', label: 'White behind the stencil' },
    ],
    buttons: [
      { act: 'stencil', label: 'Download stencil PNG', main: true },
      { act: 'preview', label: 'Save preview' },
      { act: 'reset', label: 'Reset' },
    ],
    start: {
      text: 'Amelia Rose',
      font: 'Alex Brush',
      kind: 'All',
      view: 'arm',
      unit: 'in',
      width: 110,
      curve: 0,
      weight: 1,
      slant: 0,
      turn: 0,
      zoom: 45,
      outline: false,
      flourish: false,
      mirror: false,
      white: true,
      ink: '#17131a',
      tone: '#e9bd9d',
      armX: 0,
      armY: 0,
      photoX: 0,
      photoY: 0,
    },
  },
  sections: [
    {
      heading: 'What is a cursive tattoo font?',
      text: [
        'A cursive tattoo font is a script typeface whose letters join, so a name or quote reads as one flowing line on the skin. Tattoo lettering has a harder job than print: it bends with the body and its lines soften as the years pass.',
        'Most scripts fall into four groups. Pick the group first, then compare fonts inside it. We [measured 12 cursive tattoo fonts](/blog/best-cursive-tattoo-fonts-for-names/) on the same name. For hairline scripts, use the [thin cursive tattoo tool](/cursive-tattoo-font-generator/thin/). For heavy, shaded ones, try [gangster cursive](/gangster-cursive-font-generator/).',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose a group to see the same name in it',
        layout: 'rail',
        items: [
          {
            label: 'Fine line',
            lines: [{ text: 'Amelia', font: 'Sacramento', size: 96 }],
            title: 'Thin, even strokes.',
            note: 'Looks like quick pen writing. Give it extra size, since thin loops close up first.',
            ground: '#ecc7ad',
            ink: '#1b1418',
          },
          {
            label: 'Elegant',
            lines: [{ text: 'Amelia', font: 'Pinyon Script', size: 88 }],
            title: 'Thick and thin strokes.',
            note: 'Close to wedding lettering. It suits names, dates and lines of a few words.',
            ground: '#ecc7ad',
            ink: '#1b1418',
          },
          {
            label: 'Ornate',
            lines: [{ text: 'Amelia', font: 'Monsieur La Doulaise', size: 78 }],
            title: 'Large looping capitals.',
            note: 'One or two words are plenty. Check that the first letter still reads as itself.',
            ground: '#ecc7ad',
            ink: '#1b1418',
          },
          {
            label: 'Bold',
            lines: [{ text: 'Amelia', font: 'Mr Dafoe', size: 86 }],
            title: 'Heavy brush strokes.',
            note: 'Readable from a distance, and a good choice for smaller words on a forearm or chest.',
            ground: '#ecc7ad',
            ink: '#1b1418',
          },
        ],
      },
    },
    {
      heading: 'How big should cursive tattoo letters be?',
      text: [
        'Look at the lowercase letters, not the whole word. Tattooers suggest around [5 mm or more](https://millytattoo.com/blog/tattoo-fonts-lettering-that-holds-up) for small lettering, and closer to [a third of an inch](https://www.traditionalinktattoo.com/script-and-lettering-tattoos), about 8 mm, for delicate script.',
        'Ink spreads a little as a tattoo ages, so the small loops in a, e, g and s [fill in first](https://zimmersart.co.uk/blog/tattoo-lettering-and-fonts/). The tool above measures your lowercase letters as you move the width slider.',
      ],
      visual: {
        kind: 'slider',
        cue: 'Move the slider: the ink spreads by the same amount at every size',
        text: 'Amelia',
        font: 'Alex Brush',
        param: 'letter',
        label: 'Height of the lowercase letters',
        min: 2,
        max: 9,
        step: 0.5,
        value: 3,
        unit: ' mm',
        ground: '#ecc7ad',
        ink: '#1b1418',
        notes: [
          [3.5, 'Likely to blur.', 'The openings in a and e are narrower than the spread of the ink.'],
          [6, 'Workable for plain scripts.', 'Loops stay open, but fine hairlines have little to spare.'],
          [9, 'Room to age.', 'Every loop is wide enough to stay clear.'],
        ],
      },
    },
    {
      heading: 'Where does a cursive name or quote fit?',
      text: [
        'The space decides the layout. A long quote needs a long, flat area. A single word can sit almost anywhere, as long as it does not cross a crease.',
        'These widths are starting points for trying in the tool. Your artist will adjust them to your body. For a small name with an ornament, see [feminine cursive tattoos](/cursive-tattoo-font-generator/feminine/).',
      ],
      visual: {
        kind: 'body',
        cue: 'Tap a place on the figure',
        text: 'Still I rise',
        font: 'Alex Brush',
        spots: [
          {
            x: 118,
            y: 86,
            label: 'Collarbone',
            size: '80 to 130 mm',
            text: 'One line that follows the bone. A slight arch in the tool matches it.',
          },
          {
            x: 150,
            y: 128,
            label: 'Upper arm',
            size: '70 to 110 mm',
            text: 'Holds two or three short lines, stacked.',
          },
          {
            x: 58,
            y: 188,
            label: 'Forearm',
            size: '90 to 160 mm',
            text: 'The easiest place for a quote, and simple to preview above.',
          },
          {
            x: 118,
            y: 150,
            label: 'Ribs',
            size: '100 to 180 mm',
            text: 'Room for a full line. It moves as you breathe, so keep letters open.',
          },
          {
            x: 78,
            y: 392,
            label: 'Ankle',
            size: '45 to 75 mm',
            text: 'A name or date. Leave space above the bone.',
          },
        ],
      },
    },
    {
      heading: 'From this page to your artist',
      text: [
        'The stencil PNG is a reference. Your artist will redraw or adjust it to suit your skin and the placement, so bring the font name as well as the file.',
        'The file carries its real size. Choose “actual size” or 100% when you print, or the letters will come out larger or smaller than you planned.',
      ],
      visual: {
        kind: 'steps',
        cue: 'Follow a design from screen to studio',
        frame: 'sheet',
        steps: [
          {
            title: 'Check every letter',
            text: 'Read the words aloud and ask someone else to read them back. For another language, ask a fluent speaker.',
            scene: [
              { kind: 'sheet', text: 'Forever\nin my heart', font: 'Great Vibes', size: 40 },
              { kind: 'note', text: 'Read by two people' },
            ],
          },
          {
            title: 'Print it at 100%',
            text: 'Hold the paper against your skin, in a mirror and in the light you live in.',
            scene: [
              { kind: 'note', text: 'Actual size, not “fit to page”' },
              { kind: 'sheet', text: 'Forever\nin my heart', font: 'Great Vibes', size: 40 },
              { kind: 'button', text: 'Print' },
            ],
          },
          {
            title: 'Step back two metres',
            text: 'If you cannot read it from there, go wider or pick a plainer script.',
            scene: [
              { kind: 'sheet', text: 'Forever\nin my heart', font: 'Great Vibes', size: 20 },
              { kind: 'note', text: 'Still readable?' },
            ],
          },
          {
            title: 'Bring the file and the font name',
            text: 'Tell the artist where it goes. Areas that bend may need another size or layout.',
            scene: [
              { kind: 'sheet', text: 'Forever\nin my heart', font: 'Great Vibes', size: 34 },
              { kind: 'note', text: 'Great Vibes, 110 mm wide, left forearm' },
            ],
          },
        ],
      },
    },
  ],
  questionsTitle: 'Cursive tattoo questions',
  questions: [
    {
      question: 'Which cursive font suits a name tattoo?',
      answer:
        'Pick one with a capital you can read at a glance. Allura, Alex Brush and Dancing Script are clear. Very swirly capitals can make a T look like an F.',
    },
    {
      question: 'When would I mirror the stencil?',
      answer:
        'Some transfer methods flip the design when it goes onto skin. Ask your artist first. Most will want the normal, readable version.',
    },
    {
      question: 'Can I see the tattoo on my own arm?',
      answer:
        'Yes. Choose “My photo”, add a picture and drag the words into place. The photo stays on your device and is forgotten when you leave the page.',
    },
    {
      question: 'Can I tattoo in a language I do not speak?',
      answer:
        'Ask a fluent speaker to check the spelling, the accents and the meaning before you book. This tool draws exactly what you type and cannot check any of those.',
    },
    {
      question: 'Is the stencil free to use?',
      answer:
        'Yes. The preview and the PNG are free, with no account and no watermark. The fonts come from Google Fonts under open licences.',
    },
  ],
};
