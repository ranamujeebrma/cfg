import { colours, design, shape, sign } from './card-controls';
import type { Tool } from './types';

export const valentine: Tool = {
  path: 'valentine-card-generator',
  group: 'card',
  menu: 'Valentine Card',
  h1: 'Valentine Card Generator',
  title: 'Valentine Card Generator: Turn a Name into a Poem',
  description:
    'Type a name and get a Valentine card with a kind word for every letter, written in cursive. Change any line, pick hearts or flowers and download it free.',
  intro: 'Type a name and every letter becomes something you love about them.',
  short: 'A love poem built from the letters of a name',
  parent: 'card-generator',
  related: ['anniversary-card-generator', 'cute-cursive-font-generator', 'card-generator'],
  generator: {
    id: 'valentine',
    label: 'Your valentine’s name (up to 12 letters)',
    placeholder: 'Emma',
    max: 20,
    fonts: [
      ['Dancing Script', 'Sweet'],
      ['Great Vibes', 'Romantic'],
      ['Allura', 'Romantic'],
      ['Pacifico', 'Sweet'],
      ['Parisienne', 'Romantic'],
      ['Satisfy', 'Sweet'],
      ['Lobster', 'Bold'],
      ['Kaushan Script', 'Bold'],
    ],
    controls: [
      { type: 'text', key: 'lines', label: 'One line for each letter', max: 400, rows: 6 },
      { type: 'report', name: 'poem' },
      { type: 'text', key: 'title', label: 'Line at the top', max: 60 },
      sign('Line at the bottom'),
      design(['Hearts', 'hearts'], ['Blooms', 'blooms'], ['Arch', 'arch'], ['Confetti', 'confetti'], ['Fine line', 'frame']),
      colours,
      shape,
    ],
    buttons: [
      { act: 'save', label: 'Download card', main: true },
      { act: 'again', label: 'New words' },
      { act: 'reset', label: 'Reset' },
    ],
    start: {
      text: 'Emma',
      font: 'Dancing Script',
      kind: 'All',
      lines: '',
      madeFor: '',
      title: 'To my valentine',
      sign: 'Forever yours',
      design: 'hearts',
      hue: 'Blush',
      shape: 'tall',
    },
  },
  sections: [
    {
      heading: 'How to write a name poem',
      text: [
        'A poem whose first letters spell a word is called an acrostic. It needs no rhyme and no rhythm, which makes it the easiest love poem to finish.',
        'Let the tool fill every line, then replace two of them with things only you know. Those two make the card.',
      ],
      visual: {
        kind: 'steps',
        cue: 'From a name to a poem',
        frame: 'sheet',
        steps: [
          { title: 'Start with the name', text: 'Use the name you really call them. A nickname is often better.', scene: [{ kind: 'sheet', text: 'Emma', font: 'Dancing Script', size: 60, on: true }] },
          { title: 'One word for each letter', text: 'Let the tool suggest them, and press “New words” until most of them fit.', scene: [{ kind: 'row', text: 'Everything to me' }, { kind: 'row', text: 'Magical' }, { kind: 'row', text: 'Mine' }, { kind: 'row', text: 'Adorable' }] },
          { title: 'Make two of them true', text: '“Magical” could be anyone. “Makes the best pancakes” is Emma.', scene: [{ kind: 'row', text: 'Everything to me' }, { kind: 'row', text: 'Makes the best pancakes', on: true }, { kind: 'row', text: 'Mine' }, { kind: 'row', text: 'Always loses her keys', on: true }] },
          { title: 'Sign it', text: 'Two words are enough at the end.', scene: [{ kind: 'sheet', text: 'Forever yours', font: 'Dancing Script', size: 44, on: true }] },
        ],
      },
    },
    {
      heading: 'Romantic, sweet or funny?',
      text: [
        'Match the card to how long you have known each other. Three weeks and three decades need different words.',
        'For a couple’s yearly milestone, the [anniversary card generator](/anniversary-card-generator/) counts the years for you.',
      ],
      visual: {
        kind: 'quiz',
        cue: 'Find the right tone',
        questions: [
          { ask: 'How long has it been?', options: [{ label: 'A few weeks', points: [2, 0, 1] }, { label: 'A few years', points: [0, 2, 1] }, { label: 'Longer than I can count', points: [0, 2, 2] }] },
          { ask: 'What makes them smile?', options: [{ label: 'Compliments', points: [2, 1, 0] }, { label: 'Kind words', points: [0, 3, 0] }, { label: 'Jokes', points: [0, 0, 3] }] },
        ],
        results: [
          { title: 'Keep it light.', text: 'Use single words such as “Charming” and “Clever”. Save “Forever” for later.', sample: { text: 'I like you', font: 'Satisfy', size: 72 } },
          { title: 'Go romantic.', text: 'Use whole phrases, a formal script and flowers.', sample: { text: 'I love you', font: 'Great Vibes', size: 80 } },
          { title: 'Make them laugh.', text: 'Give half the letters a private joke.', sample: { text: 'Still you', font: 'Pacifico', size: 64 } },
        ],
      },
    },
    {
      heading: 'Valentine card designs without a cliché',
      text: [
        'Hearts are not the only choice. Flowers, a plain line or dark red paper say the same thing more quietly.',
        'If you like stickers and bubble letters, make the name in the [cute cursive generator](/cute-cursive-font-generator/).',
      ],
      visual: {
        kind: 'cards',
        cue: 'Choose a design',
        items: [
          { label: 'Hearts', top: 'To my favourite person', main: 'Be my\nvalentine', msg: 'Every day with you is the best one yet.', sign: 'Forever yours', font: 'Dancing Script', design: 'hearts', hue: 'Red', title: 'Hearts on red.', note: 'Loud and happy. Nobody will wonder what it means.' },
          { label: 'Flowers', top: 'For you', main: 'All my\nlove', msg: 'These ones will not need any water.', sign: 'Yours', font: 'Allura', design: 'blooms', hue: 'Blush', title: 'Flowers.', note: 'Softer, and right for a parent or a friend too.' },
          { label: 'Dark', top: 'After all this time', main: 'Still\nyou', msg: 'It was always going to be you.', sign: 'Always', font: 'Great Vibes', design: 'frame', hue: 'Wine', title: 'Wine red and one thin line.', note: 'Quiet and grown up. The words do the work.' },
        ],
      },
    },
    {
      heading: 'Capital letters carry the card',
      text: [
        'In a name poem the capitals stand in a column, so they must look good alone. Some scripts have wide, looping capitals. Others keep them plain and tall.',
      ],
      visual: {
        kind: 'pick',
        cue: 'The same four capitals in four scripts',
        items: [
          { label: 'Dancing Script', ground: '#fbeae6', ink: '#ab1c2a', lines: [{ text: 'E M A L', font: 'Dancing Script', size: 74 }], title: 'Dancing Script.', note: 'Plain capitals that line up well in a column.' },
          { label: 'Great Vibes', ground: '#fbeae6', ink: '#ab1c2a', lines: [{ text: 'E M A L', font: 'Great Vibes', size: 74 }], title: 'Great Vibes.', note: 'Wide loops. Lovely for short names.' },
          { label: 'Pacifico', ground: '#fbeae6', ink: '#ab1c2a', lines: [{ text: 'E M A L', font: 'Pacifico', size: 66 }], title: 'Pacifico.', note: 'Round and heavy, so it stays clear on a long name.' },
          { label: 'Kaushan Script', ground: '#fbeae6', ink: '#ab1c2a', lines: [{ text: 'E M A L', font: 'Kaushan Script', size: 68 }], title: 'Kaushan Script.', note: 'Brush strokes with a rough edge.' },
        ],
      },
    },
  ],
  questionsTitle: 'Valentine card questions',
  questions: [
    { question: 'How does the name poem work?', answer: 'The tool has a small list of kind words for each letter from A to Z. It picks one for every letter of the name, and you can edit them all.' },
    { question: 'What if a line starts with another letter?', answer: 'That is fine. The large letter then stands beside the line, so the name can still be read downwards.' },
    { question: 'Does it work with accents or other alphabets?', answer: 'Accented letters use the words of the plain letter. For other alphabets, type your own lines. The script may then fall back to a standard font.' },
    { question: 'What can I write to a friend on Valentine’s Day?', answer: 'Keep the poem and change the ends: “To a great friend” at the top and “Glad to know you” at the bottom.' },
    { question: 'Can I make a card with no poem?', answer: 'Yes. The general card generator has a valentine with one large greeting and a short message.' },
  ],
};
