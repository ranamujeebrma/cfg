import { tones } from './tattoo';
import type { Tool } from './types';

export const gangster: Tool = {
  path: 'gangster-cursive-font-generator',
  group: 'style',
  menu: 'Gangster Cursive',
  h1: 'Gangster Cursive Font Generator',
  title: 'Gangster Cursive Font Generator: Chicano Script',
  description:
    'Build gangster cursive lettering in the Chicano style, layer by layer: block shadow, outline, grey fade and highlight. Preview a name and save a clear PNG.',
  intro: 'Build a name in Chicano-style script with block shadow, outline and grey fade.',
  short: 'Chicano-style script with block shadow, outline and fade',
  related: [
    'cursive-tattoo-font-generator',
    'fancy-cursive-font-generator',
    'cursive-tattoo-font-generator/thin',
  ],
  generator: {
    id: 'gangster',
    label: 'Write the name or line',
    placeholder: 'A name, a street, a year',
    max: 60,
    views: {
      key: 'view',
      options: [
        ['Paper', 'paper'],
        ['Wall', 'wall'],
        ['Skin', 'skin'],
      ],
    },
    fonts: [
      ['Mr Dafoe', 'Lowrider'],
      ['Lobster', 'Sign painter'],
      ['Yellowtail', 'Lowrider'],
      ['Galada', 'Sign painter'],
      ['Kaushan Script', 'Brush'],
      ['Oleo Script Swash Caps', 'Sign painter'],
      ['Damion', 'Lowrider'],
      ['Norican', 'Sign painter'],
      ['Great Vibes', 'Fine script'],
      ['Playball', 'Lowrider'],
      ['Marck Script', 'Brush'],
      ['Lovers Quarrel', 'Fine script'],
      ['Seaweed Script', 'Sign painter'],
      ['Monsieur La Doulaise', 'Fine script'],
    ],
    controls: [
      { type: 'range', key: 'curve', label: 'Curve', min: -100, max: 100, step: 5 },
      { type: 'range', key: 'weight', label: 'Letter weight', min: 0, max: 12 },
      { type: 'range', key: 'slant', label: 'Slant', min: -10, max: 25 },
      { type: 'switch', key: 'shadow', label: 'Block shadow' },
      { type: 'range', key: 'depth', label: 'Shadow depth', min: 5, max: 90, step: 5, when: 'shadow:true' },
      {
        type: 'range',
        key: 'angle',
        label: 'Shadow direction',
        min: 0,
        max: 180,
        step: 5,
        when: 'shadow:true',
      },
      { type: 'switch', key: 'outline', label: 'Double outline', when: 'view:paper,wall' },
      { type: 'switch', key: 'fade', label: 'Grey fade' },
      { type: 'switch', key: 'highlight', label: 'White highlight', when: 'view:paper,wall' },
      { type: 'switch', key: 'banner', label: 'Tails under the words' },
      {
        type: 'chips',
        key: 'palette',
        label: 'Colour',
        when: 'view:paper,wall',
        options: [
          ['Black and grey', 'grey'],
          ['Gold', 'gold'],
          ['Wine', 'wine'],
          ['Blue', 'blue'],
        ],
      },
      { type: 'colours', key: 'tone', label: 'Skin tone', options: tones, when: 'view:skin' },
    ],
    buttons: [
      { act: 'save', label: 'Download PNG', main: true },
      { act: 'sketch', label: 'Save outline for tracing' },
      { act: 'reset', label: 'Reset' },
    ],
    start: {
      text: 'Los Angeles',
      font: 'Mr Dafoe',
      kind: 'All',
      view: 'paper',
      curve: 0,
      weight: 2,
      slant: 0,
      depth: 40,
      angle: 40,
      shadow: true,
      outline: true,
      fade: true,
      highlight: true,
      banner: true,
      palette: 'grey',
      tone: '#d39c74',
    },
  },
  sections: [
    {
      heading: 'Where does gangster cursive come from?',
      text: [
        '“Gangster cursive” is the name people search for. The lettering itself belongs to Chicano art, the work of Mexican-American communities, and above all to [black and grey tattooing](/cursive-tattoo-font-generator/) in Southern California.',
        'Its early makers worked with a single needle and one ink, thinned with water to make grey. NPR tells [the story of that style](https://www.npr.org/sections/codeswitch/2018/04/15/602169159/black-and-gray-and-brown-a-tattoo-styles-chicano-roots) through the artists who shaped it.',
      ],
      visual: {
        kind: 'pick',
        cue: 'Step through the story',
        layout: 'dates',
        items: [
          {
            label: 'Origins',
            ground: '#e9e5df',
            ink: '#22201f',
            lines: [{ text: 'una aguja', font: 'Sacramento', size: 76 }],
            title: 'One needle, one ink.',
            note: 'The style began inside prisons, with machines built from pens and guitar strings. Watered-down black ink gave the first greys.',
          },
          {
            label: '1970s',
            ground: '#d9d5da',
            ink: '#17131a',
            lines: [{ text: 'East L.A.', font: 'Mr Dafoe', size: 76 }],
            title: 'Into the shop.',
            note: 'In the mid-1970s Good Time Charlie’s Tattooland in East Los Angeles moved to single needles to meet demand for fine lines and grey shading.',
          },
          {
            label: '1977',
            ground: '#c9c4cb',
            ink: '#17131a',
            lines: [{ text: 'Negrete', font: 'Lobster', size: 70 }],
            title: 'Freddy Negrete joins the shop.',
            note: 'He is widely credited with bringing the style to a wider public.',
          },
          {
            label: 'Today',
            ground: '#17131a',
            ink: '#e8e4ea',
            lines: [{ text: 'familia', font: 'Great Vibes', size: 84 }],
            title: 'Names, places and family.',
            note: 'The lettering is used far beyond its first setting. Knowing where it began is part of wearing it well.',
          },
        ],
      },
    },
    {
      heading: 'How is the shading built?',
      text: [
        'The depth comes from layers, each one simple. Work from the back: shadow first, outline over it, then the fill, and the highlight last.',
        'Keep the light in one place. If the shadow falls to the lower right, every highlight belongs on the upper left.',
      ],
      visual: {
        kind: 'layers',
        cue: 'Switch the layers off and on',
        text: 'Familia',
        font: 'Lobster',
        layers: [
          {
            key: 'shadow',
            name: 'Block shadow',
            text: 'Copies of the letter stacked in one direction, which look solid.',
          },
          {
            key: 'outline',
            name: 'Double outline',
            text: 'A dark line and a light one, so the word stands off any background.',
          },
          {
            key: 'fade',
            name: 'Grey fade',
            text: 'Light at the top and dark at the base, like ink thinned with water.',
          },
          { key: 'highlight', name: 'Highlight', text: 'A bright edge on the side that faces the light.' },
        ],
      },
    },
    {
      heading: 'Can people read your capitals?',
      text: [
        'Heavy script puts all its drama into the capitals, and some of them swap places. T, F and J are the usual trouble, along with I and S.',
        'Names matter more than style. If a friend misreads the first letter, change the font before you change anything else.',
      ],
      visual: {
        kind: 'spot',
        cue: 'Test yourself on five capitals',
        ask: 'Which letter is this?',
        options: ['T', 'F', 'J', 'I'],
        rounds: [
          {
            sample: { text: 'T', font: 'Monsieur La Doulaise', size: 140 },
            answer: 0,
            why: 'The wide top stroke is the clue. Without its neighbours it is easy to doubt.',
          },
          {
            sample: { text: 'J', font: 'Mr Dafoe', size: 140 },
            answer: 2,
            why: 'A J usually drops below the line. An I stops on it.',
          },
          {
            sample: { text: 'F', font: 'Great Vibes', size: 140 },
            answer: 1,
            why: 'Look for the small middle bar. It is all that separates F from T.',
          },
          {
            sample: { text: 'I', font: 'Lovers Quarrel', size: 140 },
            answer: 3,
            why: 'A looped I can pass for a J or an S. In a name, compare it with a plainer font.',
          },
          {
            sample: { text: 'T', font: 'Lobster', size: 140 },
            answer: 0,
            why: 'Sign-painter scripts keep their capitals simple, so they read quickly.',
          },
        ],
      },
    },
    {
      heading: 'What to write: names, streets and dates',
      text: [
        'This lettering suits short, heavy words. One name, one street or one year usually beats a sentence. The same look suits a [PUBG name](/cursive-fonts-for-pubg/) or a [Free Fire guild](/cursive-fonts-for-free-fire/).',
        'Add a second line in a [thin cursive script](/cursive-tattoo-font-generator/thin/) when you need more. The contrast makes the main word look bigger.',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose an idea',
        items: [
          {
            label: 'Name',
            ground: '#fbfaf7',
            ink: '#17131a',
            lines: [{ text: 'Guadalupe', font: 'Mr Dafoe', size: 80 }],
            title: 'Let the capital lead.',
            note: 'Eight or nine letters fill a chest or a shoulder without a second line.',
          },
          {
            label: 'Memorial',
            ground: '#d9d5da',
            ink: '#17131a',
            lines: [
              { text: 'Abuela', font: 'Great Vibes', size: 84 },
              { text: '1941 – 2019', font: 'Playball', size: 30 },
            ],
            title: 'Soft script, small dates.',
            note: 'Keep the years in a clear hand. Check them twice.',
          },
          {
            label: 'Car window',
            ground: 'linear-gradient(#5c7382,#22303a)',
            ink: '#f2f5f7',
            lines: [{ text: 'Low & Slow', font: 'Yellowtail', size: 78 }],
            title: 'White on glass.',
            note: 'Use the PNG with fades and shadow off. A sticker cutter needs one solid shape.',
          },
          {
            label: 'Jacket back',
            ground: '#3d0618',
            ink: '#ecc873',
            lines: [{ text: 'Eastside', font: 'Lobster', size: 80 }],
            title: 'Curve it in the tool.',
            note: 'An arch of about 40 follows the shoulders.',
          },
        ],
      },
    },
  ],
  questionsTitle: 'Gangster cursive questions',
  questions: [
    {
      question: 'What is gangster cursive called?',
      answer:
        'Artists usually call it Chicano lettering or Chicano script. It is closely tied to black and grey tattooing and to lowrider and sign-painting culture.',
    },
    {
      question: 'Which font is closest to Chicano script?',
      answer:
        'Mr Dafoe and Yellowtail have the forward lean. Great Vibes with a double outline is closer to the fine-line version. A lettering artist will still draw better joins and tails than any font.',
    },
    {
      question: 'Can I use this for a tattoo?',
      answer:
        'Yes, as a reference. Choose the Skin view, save the outline for tracing and ask your artist to redraw it. For real sizes, use the cursive tattoo page.',
    },
    {
      question: 'How do I get the shadow without the grey?',
      answer:
        'Turn off Grey fade and White highlight. The block shadow and outline stay, which suits stickers and vinyl.',
    },
    {
      question: 'Can I copy it as text?',
      answer:
        'The shading exists only in the image. If you need text for a bio, use the fancy page and choose Gothic or bold cursive.',
    },
  ],
};
