import { colours, message, shape, sign } from './card-controls';
import type { Tool } from './types';

export const birthday: Tool = {
  path: 'birthday-card-generator',
  group: 'card',
  menu: 'Birthday Card',
  h1: 'Birthday Card Generator',
  title: 'Birthday Card Generator with Name and Age, Free',
  description:
    'Make a birthday card with a name and age in cursive. The cake shows the right number of candles, wishes match the age, and the download is free to print.',
  intro: 'Type a name, set the age, and the cake gets the right number of candles.',
  short: 'A cake with one candle for every year',
  parent: 'card-generator',
  related: ['card-generator', 'invitation-card-generator', 'thank-you-card-generator'],
  generator: {
    id: 'birthday',
    label: 'Whose birthday is it?',
    placeholder: 'Sophie',
    max: 40,
    views: {
      key: 'scene',
      options: [
        ['Cake', 'cake'],
        ['Big number', 'number'],
        ['Balloons', 'balloons'],
        ['Confetti', 'confetti'],
      ],
    },
    fonts: [
      ['Pacifico', 'Playful'],
      ['Lobster', 'Playful'],
      ['Yellowtail', 'Playful'],
      ['Dancing Script', 'Friendly'],
      ['Satisfy', 'Friendly'],
      ['Style Script', 'Friendly'],
      ['Kaushan Script', 'Playful'],
      ['Great Vibes', 'Elegant'],
      ['Allura', 'Elegant'],
      ['Parisienne', 'Elegant'],
    ],
    controls: [
      { type: 'range', key: 'age', label: 'Age', min: 0, max: 100 },
      { type: 'report', name: 'candles' },
      { type: 'switch', key: 'told', label: 'Say the age in the greeting' },
      { type: 'text', key: 'greet', label: 'Greeting', max: 60 },
      message(),
      {
        type: 'chips',
        key: 'tone',
        label: 'Style of wish',
        options: [
          ['Warm', 'warm'],
          ['Funny', 'funny'],
          ['Short', 'short'],
        ],
      },
      sign(),
      colours,
      shape,
    ],
    buttons: [
      { act: 'save', label: 'Download card', main: true },
      { act: 'idea', label: 'Suggest a wish' },
      { act: 'reset', label: 'Reset' },
    ],
    start: {
      text: 'Sophie',
      font: 'Pacifico',
      kind: 'All',
      age: 8,
      scene: 'cake',
      greet: 'Happy birthday',
      told: true,
      tone: 'warm',
      msg: 'May your day be full of cake, games and everyone you love.',
      sign: 'Love, Grandma',
      hue: 'Sky',
      shape: 'tall',
    },
  },
  sections: [
    {
      heading: 'Birthday wishes to write in a card',
      text: [
        'A good wish names one true thing about the person. Start from a line here, then swap in a detail only you would know.',
        'If the card goes to someone you work with, the lines in the [thank you card generator](/thank-you-card-generator/) have a more formal tone.',
      ],
      visual: {
        kind: 'lines',
        cue: 'Choose who it is for',
        sets: [
          {
            label: 'Friend',
            lines: [
              'You make ordinary days better. I hope today is far from ordinary.',
              'Same jokes, one more candle. So glad I get to know you.',
              'Here is to another year of long talks and short nights.',
            ],
          },
          {
            label: 'Parent',
            lines: [
              'Everything I am good at, I first saw you do. Happy birthday.',
              'Thank you for always leaving the light on. Today is yours.',
              'I hope you are spoiled today, for once.',
            ],
          },
          {
            label: 'Child',
            lines: [
              'Eat the cake, wear the crown and stay up a little late.',
              'You are kinder and braver every year. We love you so much.',
              'Today you are the boss. Use your powers well.',
            ],
          },
          {
            label: 'Partner',
            lines: [
              'My favourite day of the year is the one that brought you here.',
              'Another year of you. I could not ask for more.',
              'I would choose you again, every single birthday.',
            ],
          },
          {
            label: 'Colleague',
            lines: [
              'Wishing you a great day and a very quiet inbox.',
              'Happy birthday from all of us. The cake is in the kitchen.',
              'Thank you for making Mondays easier. Enjoy your day.',
            ],
          },
        ],
      },
    },
    {
      heading: 'Birthday card ideas by age',
      text: [
        'For a child, the number is the exciting part, so make it big. For adults, many people prefer a card without it: move the age to zero and the number disappears.',
        'Round birthdays are the exception. At 18, 30, 50 or 80 the number is the whole point.',
      ],
      visual: {
        kind: 'cards',
        cue: 'Choose an age',
        items: [
          {
            label: 'First',
            top: 'Happy first birthday',
            main: 'Baby\nLeo',
            msg: 'One whole year of being adored.',
            sign: 'Mama & Papa',
            font: 'Sacramento',
            design: 'balloons',
            hue: 'Sunny',
            title: 'First birthday.',
            note: 'The baby will not read it. The parents will keep it, so write for them.',
          },
          {
            label: '18',
            top: 'Happy birthday, Maya',
            main: 'Eighteen',
            msg: 'Go and see everything. Call home sometimes.',
            sign: 'Love, Dad',
            font: 'Yellowtail',
            design: 'confetti',
            hue: 'Lilac',
            title: 'Eighteen, in words.',
            note: 'One long word in script fills a card better than two small digits.',
          },
          {
            label: '50',
            top: 'Fabulous at',
            main: 'Fifty',
            msg: 'Half a century of good stories, and you are still the best at telling them.',
            sign: 'From all of us',
            font: 'Great Vibes',
            design: 'deco',
            hue: 'Navy',
            title: 'Fifty in gold.',
            note: 'A dark card with a gold border feels like an occasion.',
          },
          {
            label: '80',
            top: 'With love on your birthday',
            main: 'Eighty\nyears',
            msg: 'Thank you for every one we have shared.',
            sign: 'Your family',
            font: 'Allura',
            design: 'blooms',
            hue: 'White',
            title: 'Eighty, and easy to read.',
            note: 'Use a clear script, dark ink and a short message.',
          },
        ],
      },
    },
    {
      heading: 'Long names and short names in cursive',
      text: [
        'A name of three letters can look lost on a card, and one of twelve can shrink. The generator sizes the name to the card, but the font still matters: some scripts are nearly twice as wide as others.',
        'For a name with hearts or bubble edges, try the [cute cursive generator](/cute-cursive-font-generator/).',
      ],
      visual: {
        kind: 'measure',
        cue: 'How much room each font needs for a long name',
        word: 'Christopher',
        fonts: ['Pacifico', 'Lobster', 'Dancing Script', 'Great Vibes', 'Allura', 'Satisfy'],
        metrics: ['width', 'xheight'],
      },
    },
    {
      heading: 'Is the card for a child or an adult?',
      text: [
        'The same words feel different in another font and colour. Rounded, heavy letters on a bright card read as a party. A fine script on a pale card reads as a letter.',
        'Planning the party as well? Make the [invitation card](/invitation-card-generator/) in the same colours.',
      ],
      visual: {
        kind: 'compare',
        cue: 'Drag to compare the two moods',
        a: { label: 'Party', text: 'Happy\nbirthday', font: 'Pacifico', size: 58, ground: '#ffd766', ink: '#7a1a3b' },
        b: { label: 'Letter', text: 'Happy\nbirthday', font: 'Allura', size: 66, ground: '#fffaf5', ink: '#24343f' },
        note: 'Pick the font for the reader, and the colour for the mood.',
      },
    },
  ],
  questionsTitle: 'Birthday card questions',
  questions: [
    {
      question: 'How do I make a birthday card with a name?',
      answer: 'Type the name in the box at the top, set the age and choose a font. The card changes as you type, and the button saves it as a PNG.',
    },
    {
      question: 'How many candles can the cake have?',
      answer: 'Up to 30 single candles. From 31 on, the cake uses number candles, because more single ones would run together.',
    },
    {
      question: 'Can I hide the age?',
      answer: 'Yes. Move the age slider to zero. The cake then has one candle and the greeting has no number.',
    },
    {
      question: 'What size does the birthday card print at?',
      answer: 'Portrait and landscape cards print at 5 × 7 inches, and the square card at 6 × 6 inches, all at 300 dots per inch.',
    },
    {
      question: 'What should I write to someone I do not know well?',
      answer: 'Keep it to one friendly sentence, such as “Wishing you a very happy birthday and a great year ahead”, and sign with your full name.',
    },
  ],
};
