import { colours, design, message, shape, sign } from './card-controls';
import type { Tool } from './types';

export const anniversary: Tool = {
  path: 'anniversary-card-generator',
  group: 'card',
  menu: 'Anniversary Card',
  h1: 'Anniversary Card Generator',
  title: 'Anniversary Card Generator with Names and Years',
  description:
    'Enter two names and a wedding date. The card counts the years, finds the traditional gift, from paper to platinum, and sets both names in cursive. Free.',
  intro: 'Add two names and a wedding date. The card counts the years and picks colours to match.',
  short: 'Counts the years and takes its colours from the traditional gift',
  parent: 'card-generator',
  related: ['wedding-card-generator', 'valentine-card-generator', 'card-generator'],
  generator: {
    id: 'anniversary',
    label: 'First name',
    placeholder: 'Helen',
    max: 40,
    fonts: [
      ['Great Vibes', 'Romantic'],
      ['Allura', 'Clear'],
      ['Pinyon Script', 'Formal'],
      ['Alex Brush', 'Clear'],
      ['Italianno', 'Formal'],
      ['Monsieur La Doulaise', 'Romantic'],
      ['Rouge Script', 'Romantic'],
      ['Tangerine', 'Formal'],
      ['Dancing Script', 'Clear'],
    ],
    controls: [
      { type: 'text', key: 'second', label: 'Second name', max: 40 },
      { type: 'text', key: 'date', label: 'Wedding date', max: 10, input: 'date' },
      { type: 'text', key: 'years', label: 'Or type the number of years', max: 2 },
      { type: 'report', name: 'years' },
      { type: 'switch', key: 'match', label: 'Colours from the traditional gift' },
      message(),
      sign(),
      design(['Gold corners', 'deco'], ['Arch', 'arch'], ['Blooms', 'blooms'], ['Fine line', 'frame'], ['Hearts', 'hearts']),
      { ...colours, when: 'match:false' },
      shape,
    ],
    buttons: [
      { act: 'save', label: 'Download card', main: true },
      { act: 'reset', label: 'Reset' },
    ],
    start: {
      text: 'Helen',
      second: 'George',
      font: 'Great Vibes',
      kind: 'All',
      date: '2002-06-15',
      years: '',
      match: true,
      msg: 'To the two of you, and to every year still ahead.',
      sign: 'With all our love',
      design: 'deco',
      hue: 'Wine',
      shape: 'tall',
    },
  },
  sections: [
    {
      heading: 'Anniversary gifts by year, from paper to platinum',
      text: [
        'Each year up to the fifteenth has a traditional gift, and after that every fifth year does. The materials grow stronger as the marriage does.',
        'The card uses the matching colours by itself. Turn that off to pick your own.',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose a milestone',
        layout: 'dates',
        items: [
          { label: '1', ground: '#fbf7ee', ink: '#3b3a4a', lines: [{ text: 'Paper', font: 'Great Vibes', size: 80 }], title: 'First: paper.', note: 'A card is already the traditional gift.' },
          { label: '5', ground: '#efe3d2', ink: '#4b2e1c', lines: [{ text: 'Wood', font: 'Great Vibes', size: 80 }], title: 'Fifth: wood.', note: 'Solid, and still growing.' },
          { label: '10', ground: '#263238', ink: '#f0f3f5', lines: [{ text: 'Tin', font: 'Great Vibes', size: 80 }], title: 'Tenth: tin.', note: 'It bends and does not break.' },
          { label: '25', ground: '#eef0f3', ink: '#4b5562', lines: [{ text: 'Silver', font: 'Great Vibes', size: 80 }], title: 'Twenty-fifth: silver.', note: 'The first of the great jubilees.' },
          { label: '40', ground: '#4a0616', ink: '#fbdcd9', lines: [{ text: 'Ruby', font: 'Great Vibes', size: 80 }], title: 'Fortieth: ruby.', note: 'Deep red, with pale lettering.' },
          { label: '50', ground: '#fdf6e0', ink: '#8a6414', lines: [{ text: 'Gold', font: 'Great Vibes', size: 80 }], title: 'Fiftieth: gold.', note: 'Half a century. Make the number large.' },
          { label: '60', ground: '#111827', ink: '#e6f0ff', lines: [{ text: 'Diamond', font: 'Great Vibes', size: 80 }], title: 'Sixtieth: diamond.', note: 'Ice blue on near black.' },
        ],
      },
    },
    {
      heading: 'What to write in an anniversary card',
      text: [
        'To your partner, write about one moment. To a couple, write about what they give to the people around them.',
        'For something more romantic, the [valentine card generator](/valentine-card-generator/) builds a poem from a name.',
      ],
      visual: {
        kind: 'lines',
        cue: 'Choose who the card is for',
        sets: [
          {
            label: 'My husband or wife',
            lines: [
              'I would marry you again tomorrow, in the rain, in the wrong shoes.',
              'Every year I think I could not love you more, and every year I am wrong.',
              'Thank you for being home, wherever we happen to live.',
            ],
          },
          {
            label: 'Parents',
            lines: [
              'You taught us what love looks like on an ordinary Tuesday.',
              'Thank you for choosing each other, and for everything that came from it.',
              'We grew up inside your love story. We are so grateful.',
            ],
          },
          {
            label: 'Friends',
            lines: [
              'You two make it look easy. Here is to many more.',
              'So glad you found each other, and so glad we get to watch.',
              'Another year of being everyone’s favourite couple.',
            ],
          },
          {
            label: 'Grandparents',
            lines: [
              'All of us are here because of the two of you. Happy anniversary.',
              'Your hands still find each other. We notice, and we love it.',
              'So many years and so much love. We are proud to be yours.',
            ],
          },
        ],
      },
    },
    {
      heading: 'Silver, ruby and golden anniversary cards',
      text: [
        'The jubilee years carry their own colour, so the card needs little else. Let the number and the two names do the work.',
        'If the wedding is still to come, start with the [wedding card generator](/wedding-card-generator/).',
      ],
      visual: {
        kind: 'cards',
        cue: 'Choose a jubilee',
        items: [
          { label: 'Silver', top: 'Twenty-five years', main: 'Helen\n& George', msg: 'A quarter of a century, side by side.', sign: 'With love', font: 'Great Vibes', design: 'frame', hue: 'White', title: 'Silver.', note: 'Quiet and pale, with one thin line around it.' },
          { label: 'Ruby', top: 'Forty years', main: 'Ruth\n& Isaac', msg: 'Still laughing at the same jokes.', sign: 'Your children', font: 'Allura', design: 'deco', hue: 'Wine', title: 'Ruby.', note: 'Deep red with warm gold.' },
          { label: 'Golden', top: 'Fifty golden years', main: 'Mary\n& Joseph', msg: 'Thank you for showing us how it is done.', sign: 'From all of us', font: 'Pinyon Script', design: 'fireworks', hue: 'Navy', title: 'Golden.', note: 'Gold lettering on navy reads well across a room.' },
        ],
      },
    },
    {
      heading: 'Two names on one card',
      text: [
        'The names look balanced when they are a similar length. When they are not, put them on two lines and let the & begin the second.',
        'The & changes a lot between scripts, so try a few fonts with your own names.',
      ],
      visual: {
        kind: 'compare',
        cue: 'Drag to compare two scripts',
        a: { label: 'Great Vibes', text: 'Helen\n& George', font: 'Great Vibes', size: 62, ground: '#fdf6e0', ink: '#6e5525' },
        b: { label: 'Italianno', text: 'Helen\n& George', font: 'Italianno', size: 74, ground: '#4a0616', ink: '#fbdcd9' },
        note: 'Italianno is narrower, so the same card has room for longer names.',
      },
    },
  ],
  questionsTitle: 'Anniversary card questions',
  questions: [
    {
      question: 'How does the card know which anniversary it is?',
      answer: 'It counts from the wedding date to the next anniversary, or to today if today is the day. You can also type the number of years yourself.',
    },
    {
      question: 'What is the 25th anniversary called?',
      answer: 'The silver anniversary. The 40th is ruby, the 50th is gold and the 60th is diamond.',
    },
    {
      question: 'Why does my year have no gift?',
      answer: 'The traditional list skips most years after the fifteenth, such as 16 to 19. The card then uses the colours you choose.',
    },
    {
      question: 'Are the gifts the same in every country?',
      answer: 'The jubilee years are widely shared, but some early years differ. The fourth, for example, is linked to fruit and flowers in some lists and to linen in others.',
    },
    {
      question: 'Can I use it for a work anniversary?',
      answer: 'Yes. Put the name in the first box, leave the second empty, type the years and turn off the traditional colours.',
    },
  ],
};
