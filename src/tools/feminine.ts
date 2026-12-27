import { ornaments } from 'theme/generators/ornaments';
import { tattooInks, tones } from './tattoo';
import type { Tool } from './types';

const ground = '#f1cfbb';
const ink = '#2a171c';

export const feminine: Tool = {
  path: 'cursive-tattoo-font-generator/feminine',
  group: 'style',
  menu: 'Feminine Tattoo Cursive',
  h1: 'Feminine Cursive Tattoo Font Generator',
  title: 'Feminine Cursive Tattoo Font Generator',
  description:
    'Design a delicate cursive name tattoo with a rose, butterfly, heart or moon joined to the lettering. Pick a placement, check the size and save the stencil.',
  intro: 'Join a name to a rose, butterfly or moon, sized for the place you have in mind.',
  short: 'Delicate names joined to flowers, butterflies and hearts',
  parent: 'cursive-tattoo-font-generator',
  related: [
    'cursive-tattoo-font-generator',
    'cursive-tattoo-font-generator/thin',
    'beautiful-cursive-font-generator',
  ],
  generator: {
    id: 'feminine',
    label: 'Write a name or word',
    placeholder: 'A name, a word, a date',
    max: 60,
    views: {
      key: 'place',
      options: [
        ['Inner wrist', 'wrist'],
        ['Behind ear', 'ear'],
        ['Collarbone', 'collar'],
        ['Ribs', 'ribs'],
        ['Ankle', 'ankle'],
        ['Shoulder blade', 'shoulder'],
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
      ['Allura', 'Soft'],
      ['Sacramento', 'Light'],
      ['WindSong', 'Light'],
      ['Parisienne', 'Soft'],
      ['Whisper', 'Light'],
      ['Tangerine', 'Light'],
      ['Alex Brush', 'Soft'],
      ['Great Vibes', 'Romantic'],
      ['Mea Culpa', 'Romantic'],
      ['Imperial Script', 'Romantic'],
      ['Ephesis', 'Soft'],
      ['Lovers Quarrel', 'Romantic'],
      ['Italianno', 'Light'],
      ['Luxurious Script', 'Romantic'],
    ],
    controls: [
      { type: 'report', name: 'place' },
      {
        type: 'chips',
        key: 'ornament',
        label: 'Ornament',
        options: [
          ['Rose', 'rose'],
          ['Sprig', 'sprig'],
          ['Butterfly', 'butterfly'],
          ['Heart', 'heart'],
          ['Infinity', 'infinity'],
          ['Moon', 'moon'],
          ['Stars', 'stars'],
          ['None', 'none'],
        ],
      },
      {
        type: 'chips',
        key: 'spot',
        label: 'Where it sits',
        options: [
          ['Before', 'before'],
          ['After', 'after'],
          ['Both ends', 'both'],
          ['Above', 'above'],
          ['Below', 'below'],
        ],
      },
      { type: 'range', key: 'size', label: 'Ornament size', min: 5, max: 60 },
      { type: 'range', key: 'width', label: 'Tattoo width', min: 15, max: 200, step: 5 },
      { type: 'range', key: 'weight', label: 'Line thickness', min: 0, max: 8 },
      { type: 'range', key: 'slant', label: 'Slant', min: -10, max: 25 },
      { type: 'colours', key: 'tone', label: 'Skin tone', options: tones },
      { type: 'colours', key: 'ink', label: 'Ink', options: tattooInks, any: true },
      { type: 'switch', key: 'mirror', label: 'Mirror the stencil file' },
      { type: 'switch', key: 'white', label: 'White behind the stencil' },
    ],
    buttons: [
      { act: 'stencil', label: 'Download stencil PNG', main: true },
      { act: 'reset', label: 'Reset' },
    ],
    start: {
      text: 'Isabella',
      font: 'Allura',
      kind: 'All',
      ornament: 'butterfly',
      spot: 'after',
      size: 30,
      place: 'collar',
      width: 90,
      weight: 0,
      slant: 0,
      tone: '#f4d8c6',
      ink: '#17131a',
      unit: 'in',
      white: true,
      mirror: false,
    },
  },
  sections: [
    {
      heading: 'Which ornament suits a cursive name?',
      text: [
        'A feminine cursive tattoo usually pairs [light, thin script](/cursive-tattoo-font-generator/thin/) with one small drawing. The drawing should use the same line as the letters, so the two look made by one hand.',
        'One ornament is enough for a single name. Two tend to compete with it.',
      ],
      visual: {
        kind: 'pick',
        cue: 'Try each drawing above the same name',
        tall: true,
        items: [
          {
            label: 'Rose',
            lines: [{ art: ornaments.rose, text: 'Isabella', font: 'Allura', size: 66 }],
            title: 'The classic.',
            note: 'Its rounded petals echo the loops of a, e and l. Give it space, because the petals sit close together.',
            ground,
            ink,
          },
          {
            label: 'Sprig',
            lines: [{ art: ornaments.sprig, text: 'Isabella', font: 'Sacramento', size: 72 }],
            title: 'Light and simple.',
            note: 'Open leaves stay clear at small sizes and follow a collarbone or rib.',
            ground,
            ink,
          },
          {
            label: 'Butterfly',
            lines: [{ art: ornaments.butterfly, text: 'Isabella', font: 'Parisienne', size: 58 }],
            title: 'Good at the end of a word.',
            note: 'It looks as if it has just lifted off the last letter.',
            ground,
            ink,
          },
          {
            label: 'Heart',
            lines: [{ art: ornaments.heart, text: 'Isabella', font: 'WindSong', size: 54 }],
            title: 'Smallest and clearest.',
            note: 'An open, hand-drawn heart suits a wrist or the space behind an ear.',
            ground,
            ink,
          },
          {
            label: 'Moon',
            lines: [{ art: ornaments.moon, text: 'Isabella', font: 'Whisper', size: 66 }],
            title: 'Sits well above a name.',
            note: 'The curve of the moon frames a tall capital.',
            ground,
            ink,
          },
        ],
      },
    },
    {
      heading: 'Delicate cursive fonts for names',
      text: [
        'Delicate does not mean illegible. The best scripts for a small name keep their lowercase letters tall in proportion to the capital, so the name reads even at wrist size. See how wide a name must be in [12 cursive tattoo fonts](/blog/best-cursive-tattoo-fonts-for-names/).',
        'The bars are measured in your browser from the fonts themselves. For bolder scripts, go to the main [cursive tattoo generator](/cursive-tattoo-font-generator/).',
      ],
      visual: {
        kind: 'measure',
        cue: 'Compare six delicate fonts',
        word: 'Isabella',
        fonts: ['Allura', 'Sacramento', 'WindSong', 'Parisienne', 'Tangerine', 'Mea Culpa'],
        metrics: ['xheight', 'width', 'thin'],
      },
    },
    {
      heading: 'Placements for small cursive tattoos',
      text: [
        'Small lettering works best on flat, firm skin that does not fold. A crease can break a joined line in the middle of a word.',
        'Choose the same placement in the tool to see whether your width is usual for it.',
      ],
      visual: {
        kind: 'body',
        cue: 'Tap a place to see a starting size',
        text: 'Isabella',
        font: 'Allura',
        spots: [
          {
            x: 80,
            y: 44,
            label: 'Behind the ear',
            size: '20 to 35 mm',
            text: 'A few letters or initials with a tiny heart.',
          },
          {
            x: 80,
            y: 86,
            label: 'Collarbone',
            size: '80 to 130 mm',
            text: 'One line with a sprig or butterfly at the outer end.',
          },
          {
            x: 122,
            y: 146,
            label: 'Ribs',
            size: '90 to 170 mm',
            text: 'Space for a name with a rose above or below it.',
          },
          {
            x: 38,
            y: 214,
            label: 'Inner wrist',
            size: '35 to 55 mm',
            text: 'A short name. Stay clear of the crease where the hand bends.',
          },
          {
            x: 124,
            y: 392,
            label: 'Ankle',
            size: '45 to 75 mm',
            text: 'A name with one small ornament after it.',
          },
        ],
      },
    },
    {
      heading: 'How much space do soft letters need?',
      text: [
        'Script letters touch, so most of the clear space is inside the loops. Opening the spacing a little lets light into the word. Too much breaks the joins, and the name stops being cursive. The same soft scripts suit cards, and the [beautiful cursive page](/beautiful-cursive-font-generator/) has 27 to start from.',
      ],
      visual: {
        kind: 'slider',
        cue: 'Widen the letters until the joins break',
        text: 'Isabella',
        font: 'Allura',
        param: 'space',
        label: 'Space between letters',
        min: 0,
        max: 24,
        value: 3,
        unit: '%',
        size: 96,
        ground,
        ink,
        notes: [
          [2, 'As the font was drawn.', 'Every join is closed. Best for larger pieces.'],
          [7, 'A little air.', 'Loops have more room and most joins still touch.'],
          [24, 'Joins are breaking.', 'It now reads as separate letters, and no longer as cursive.'],
        ],
      },
    },
  ],
  questionsTitle: 'Feminine tattoo questions',
  questions: [
    {
      question: 'What is a good first cursive tattoo?',
      answer:
        'A single short name or word with one small ornament is the easiest to place and to read. Print the stencil at 100% and wear the paper for a day before you decide.',
    },
    {
      question: 'Can I put a flower inside a letter?',
      answer:
        'This tool places the flower beside, above or below the name. Ask your artist to weave it through a letter, because that drawing depends on the exact curve.',
    },
    {
      question: 'Which cursive font looks the softest?',
      answer:
        'Allura and Parisienne have round, even curves. Whisper and Tangerine are lighter and narrower. Great Vibes and Mea Culpa add bigger capitals.',
    },
    {
      question: 'Will a tiny ornament stay sharp?',
      answer:
        'Lines that sit close together, such as the heart of a rose, are the first to merge. Make the ornament larger or choose an open shape like the sprig or heart.',
    },
    {
      question: 'Can I use two names?',
      answer: 'Yes. Press Enter between them to stack the names, then set the ornament above or below.',
    },
  ],
};
