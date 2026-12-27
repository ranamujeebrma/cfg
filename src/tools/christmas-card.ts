import { colours, message, shape, sign } from './card-controls';
import type { Tool } from './types';

export const christmas: Tool = {
  path: 'christmas-card-generator',
  group: 'card',
  menu: 'Christmas Card',
  h1: 'Christmas Card Generator',
  title: 'Christmas Card Generator with Your Own Photo, Free',
  description:
    'Put your own photo on a Christmas card, frame it in holly, add falling snow and sign it in cursive. The photo stays on your device. Free to download.',
  intro: 'Add a family photo, let it snow and sign the card in cursive.',
  short: 'Your photo in a window, with holly and snow',
  parent: 'card-generator',
  related: ['new-year-card-generator', 'thank-you-card-generator', 'card-generator'],
  generator: {
    id: 'christmas',
    label: 'Greeting',
    placeholder: 'Merry Christmas',
    max: 50,
    views: {
      key: 'window',
      options: [
        ['Frame', 'frame'],
        ['Arch', 'arch'],
        ['Snow globe', 'round'],
      ],
    },
    fonts: [
      ['Lobster', 'Festive'],
      ['Pacifico', 'Festive'],
      ['Yellowtail', 'Festive'],
      ['Great Vibes', 'Classic'],
      ['Alex Brush', 'Classic'],
      ['Parisienne', 'Classic'],
      ['Dancing Script', 'Friendly'],
      ['Satisfy', 'Friendly'],
      ['Style Script', 'Friendly'],
    ],
    controls: [
      { type: 'range', key: 'zoom', label: 'Photo size', min: 100, max: 300, step: 5 },
      { type: 'range', key: 'snow', label: 'Snow', min: 0, max: 160, step: 10 },
      message(),
      sign('Family name or names'),
      colours,
      shape,
    ],
    buttons: [
      { act: 'save', label: 'Download card', main: true },
      { act: 'photo', label: 'Choose a photo' },
      { act: 'reset', label: 'Reset' },
    ],
    start: {
      text: 'Merry Christmas',
      font: 'Lobster',
      kind: 'All',
      window: 'arch',
      zoom: 100,
      left: 0,
      top: 0,
      snow: 60,
      msg: 'Peace, good food and time with the people you love.',
      sign: 'The Miller family',
      hue: 'Red',
      shape: 'tall',
    },
  },
  sections: [
    {
      heading: 'Which photo works on a Christmas card?',
      text: [
        'Look for faces that fill at least a third of the picture and light that comes from the front. The background matters less, because the frame hides the edges.',
        'The photo stays in your browser. It is not uploaded, and it is gone when you close the page.',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose a kind of photo',
        layout: 'rail',
        items: [
          { label: 'Close group', lines: [{ text: 'Faces fill the frame', font: 'Lobster', size: 36 }], ground: '#ab1c2a', ink: '#fff', verdict: 'yes', title: 'Use the arch.', note: 'It leaves room for a tall person in the middle.' },
          { label: 'One child or pet', lines: [{ text: 'One face, centred', font: 'Lobster', size: 36 }], ground: '#ab1c2a', ink: '#fff', verdict: 'yes', title: 'Use the snow globe.', note: 'A circle draws the eye to a single face.' },
          { label: 'Wide landscape', lines: [{ text: 'Mountains, tiny people', font: 'Lobster', size: 36 }], ground: '#ab1c2a', ink: '#fff', verdict: 'maybe', title: 'Zoom in.', note: 'Or choose the landscape card, where the window is taller than it is wide.' },
          { label: 'Dark and blurry', lines: [{ text: 'Party at midnight', font: 'Lobster', size: 36 }], ground: '#ab1c2a', ink: '#fff', verdict: 'no', title: 'It prints darker still.', note: 'Paper shows less light than a screen. Keep the snowy trees instead.' },
        ],
      },
    },
    {
      heading: 'Christmas card messages',
      text: [
        'With a photo on the front, one sentence is plenty. If you send a yearly letter, put it inside and keep the card short.',
        'To put each reader’s own name on a card, use the list in the [New Year card generator](/new-year-card-generator/).',
      ],
      visual: {
        kind: 'lines',
        cue: 'Choose a tone',
        sets: [
          { label: 'Warm', lines: ['May your home be warm and your table never empty.', 'Thinking of you this Christmas, and wishing you were here.', 'Thank you for another year of friendship.'] },
          { label: 'Funny', lines: ['We took forty photos. This is the only one with everyone’s eyes open.', 'Eat, drink and be in bed by nine.', 'Batteries not included. Love is.'] },
          { label: 'Religious', lines: ['May the peace of Christ be with you this Christmas and always.', 'For unto us a child is born. Wishing you a blessed Christmas.', 'Rejoicing with you in the birth of our Saviour.'] },
          { label: 'Any holiday', lines: ['Wishing you a restful season and a happy new year.', 'Warm wishes to you and yours this winter.', 'Peace and good health in the year ahead.'] },
        ],
      },
    },
    {
      heading: 'Red, green or white: Christmas card colours',
      text: [
        'Take the colour from the photo. If everyone wears red, a red card makes them disappear, and dark green or white lets them stand out.',
      ],
      visual: {
        kind: 'cards',
        cue: 'Choose a colour',
        items: [
          { label: 'Red', top: 'Wishing you a', main: 'Merry\nChristmas', msg: 'From our tree to yours.', sign: 'The Millers', font: 'Lobster', design: 'winter', hue: 'Red', title: 'Red.', note: 'The classic. Best with a photo in blue, grey or white.' },
          { label: 'Green', top: 'Season’s greetings', main: 'Joy to\nthe world', msg: 'Peace, music and too many mince pies.', sign: 'Ruth & Sam', font: 'Great Vibes', design: 'deco', hue: 'Emerald', title: 'Green and gold.', note: 'Warm skin tones look good against it.' },
          { label: 'White', top: 'Let it', main: 'Snow', msg: 'A quiet Christmas and a bright new year.', sign: 'With love, Eva', font: 'Alex Brush', design: 'vines', hue: 'White', title: 'White.', note: 'It uses the least ink, which helps if you print fifty.' },
          { label: 'Night', top: 'Silent night', main: 'Peace\non earth', msg: 'Wishing you a calm and bright Christmas.', sign: 'Our family', font: 'Parisienne', design: 'winter', hue: 'Navy', title: 'Night blue.', note: 'The snow shows best on a dark card.' },
        ],
      },
    },
    {
      heading: 'Signing a card from the whole family',
      text: [
        'A surname takes no apostrophe when it means all of you: “The Millers”, not “The Miller’s”. Names that end in s, x or z take -es, as in “The Joneses”.',
        'If that looks odd, “The Jones family” is always right.',
      ],
      visual: {
        kind: 'spot',
        cue: 'Check how you sign',
        ask: 'Is this signature right?',
        options: ['Right', 'Wrong'],
        rounds: [
          { sample: { text: 'The Miller’s', font: 'Lobster', size: 60 }, answer: 1, why: 'The apostrophe means that something belongs to one Miller. Write “The Millers”.' },
          { sample: { text: 'The Joneses', font: 'Lobster', size: 60 }, answer: 0, why: 'Names that end in s take -es.' },
          { sample: { text: 'The Hart family', font: 'Lobster', size: 60 }, answer: 0, why: 'This form works for every surname.' },
        ],
      },
    },
  ],
  questionsTitle: 'Christmas card questions',
  questions: [
    { question: 'Is my photo uploaded?', answer: 'No. It is drawn on the card inside your browser and is not saved. If you reload the page, choose the photo again.' },
    { question: 'How do I move the photo in the frame?', answer: 'Drag it with a finger or the mouse. If it does not move, raise the photo size first, so there is something to move.' },
    { question: 'Can I make a Christmas card without a photo?', answer: 'Yes. Until you add one, the window shows snowy trees, and you can download the card like that.' },
    { question: 'What photo size do I need?', answer: 'About 1,200 pixels wide is enough for a sharp 5 × 7 inch print. Any recent phone takes larger photos than that.' },
    { question: 'When should I post Christmas cards?', answer: 'Early December is safe within one country. Send cards abroad in November, and check your post office for its last posting dates.' },
  ],
};
