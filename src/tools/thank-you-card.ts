import { colours, design, shape, sign } from './card-controls';
import type { Tool } from './types';

export const thankYou: Tool = {
  path: 'thank-you-card-generator',
  group: 'card',
  menu: 'Thank You Card',
  h1: 'Thank You Card Generator',
  title: 'Thank You Card Generator: Note Written for You',
  description:
    'Say who and what you are thankful for and the note writes itself, warm, formal or light. Print one cursive thank you card, or four on a sheet. Free.',
  intro: 'Say who and what you are thankful for, and the note writes itself.',
  short: 'Writes the note, then prints four to a sheet',
  parent: 'card-generator',
  related: ['card-generator', 'wedding-card-generator', 'cursive-handwriting-font-generator'],
  generator: {
    id: 'thankyou',
    label: 'Who are you thanking?',
    placeholder: 'Mrs Patel',
    max: 40,
    views: {
      key: 'reason',
      options: [
        ['A gift', 'gift'],
        ['Help', 'help'],
        ['Hospitality', 'stay'],
        ['Work', 'work'],
        ['A teacher', 'teacher'],
      ],
    },
    fonts: [
      ['Parisienne', 'Classic'],
      ['Allura', 'Classic'],
      ['Great Vibes', 'Classic'],
      ['Dancing Script', 'Friendly'],
      ['Satisfy', 'Friendly'],
      ['Sacramento', 'Light'],
      ['Homemade Apple', 'Handwritten'],
      ['Caveat', 'Handwritten'],
      ['Style Script', 'Friendly'],
    ],
    controls: [
      { type: 'text', key: 'thing', label: 'For what? (it completes “Thank you for …”)', max: 80 },
      {
        type: 'chips',
        key: 'tone',
        label: 'Tone',
        options: [
          ['Warm', 'warm'],
          ['Formal', 'formal'],
          ['Light', 'light'],
        ],
      },
      { type: 'report', name: 'note' },
      { type: 'text', key: 'msg', label: 'Or write your own note', max: 320, rows: 3 },
      sign(),
      design(['Vines', 'vines'], ['Blooms', 'blooms'], ['Fine line', 'frame'], ['Arch', 'arch'], ['Confetti', 'confetti']),
      colours,
      shape,
      {
        type: 'chips',
        key: 'sheet',
        label: 'Paper for the sheet of four',
        options: [
          ['A4', 'a4'],
          ['US Letter', 'letter'],
        ],
      },
    ],
    buttons: [
      { act: 'save', label: 'Download card', main: true },
      { act: 'four', label: 'Four on a sheet' },
      { act: 'reset', label: 'Reset' },
    ],
    start: {
      text: 'Mrs Patel',
      font: 'Parisienne',
      kind: 'All',
      reason: 'gift',
      thing: 'the beautiful blue vase',
      tone: 'warm',
      msg: '',
      sign: 'Yours, Amelia',
      sheet: 'a4',
      design: 'vines',
      hue: 'White',
      shape: 'tall',
    },
  },
  sections: [
    {
      heading: 'What to write in a thank you card',
      text: [
        'Three sentences are enough. Name the thing, say what it means to you, and look forward to seeing the person again.',
        'Naming the thing matters most. “Thank you for the blue vase” shows that you know who gave what.',
      ],
      visual: {
        kind: 'pick',
        cue: 'The three parts of a note',
        items: [
          { label: '1. The thing', ground: '#e3ebdf', ink: '#2c4a36', lines: [{ text: 'Thank you for\nthe blue vase.', font: 'Parisienne', size: 48 }], title: 'Be exact.', note: 'If it was money, say what it will help you buy, and leave out the amount.' },
          { label: '2. The meaning', ground: '#e3ebdf', ink: '#2c4a36', lines: [{ text: 'It is already\nfull of tulips.', font: 'Parisienne', size: 48 }], title: 'Show it in use.', note: 'One small picture is better than “I love it”.' },
          { label: '3. The next time', ground: '#e3ebdf', ink: '#2c4a36', lines: [{ text: 'Come and see it\nsoon.', font: 'Parisienne', size: 48 }], title: 'Look ahead.', note: 'It ends the note without another “thank you”.' },
        ],
      },
    },
    {
      heading: 'Thank you messages for every reason',
      text: [
        'These lines replace the note that the tool has written. Clear your own note to bring the written one back.',
        'Thanking wedding guests? The [wedding card generator](/wedding-card-generator/) makes a thank you card that matches the invitation.',
      ],
      visual: {
        kind: 'lines',
        cue: 'Choose a reason',
        sets: [
          { label: 'Money or voucher', lines: ['Thank you for your generous gift. It is going straight into our garden fund.', 'Your voucher became a stack of new books. Thank you so much.', 'Thank you for helping us save for our first home.'] },
          { label: 'Interview', lines: ['Thank you for your time today. I enjoyed hearing about the team and your plans.', 'Thank you for a thoughtful conversation. I left even keener to join you.', 'I appreciate the time you took to answer my questions.'] },
          { label: 'Nurse or carer', lines: ['Thank you for your kindness on days that were hard for all of us.', 'You looked after my father as if he were your own. We will always be grateful.', 'Your patience and your smile made a real difference.'] },
          { label: 'Neighbour', lines: ['Thank you for feeding the cat, watering the plants and taking in every parcel.', 'We are lucky to live next door to you.', 'Thank you for being the first person we call.'] },
        ],
      },
    },
    {
      heading: 'Formal or friendly lettering',
      text: [
        'The script sets the tone before a word is read. A formal hand suits a client or a host. A loose one looks as if you wrote it yourself.',
        'To turn a whole letter into handwriting on ruled paper, use the [cursive handwriting generator](/cursive-handwriting-font-generator/).',
      ],
      visual: {
        kind: 'compare',
        cue: 'Drag to compare',
        a: { label: 'Formal', text: 'Thank you', font: 'Great Vibes', size: 72, ground: '#ffffff', ink: '#24343f' },
        b: { label: 'By hand', text: 'Thank you', font: 'Homemade Apple', size: 48, ground: '#e3ebdf', ink: '#1d2c8a' },
        note: 'Whichever you choose, sign the printed card with a real pen.',
      },
    },
    {
      heading: 'Printing four thank you cards on one sheet',
      text: [
        'Small cards suit a small message, and four fit on one page. Each is about 3.6 × 5 inches, or 9 × 13 cm, in portrait. The short grey lines at the corners show where to cut.',
      ],
      visual: {
        kind: 'steps',
        cue: 'One sheet, four cards',
        frame: 'sheet',
        steps: [
          { title: 'Choose the paper', text: 'A4 in most of the world, US Letter in North America.', scene: [{ kind: 'row', text: 'Paper', button: 'A4', on: true }] },
          { title: 'Leave the name out', text: 'For four different people, clear the name and the “for what” line, and fill them in by hand.', scene: [{ kind: 'sheet', text: 'Dear friend,', font: 'Parisienne', size: 38, on: true }] },
          { title: 'Print at 100%', text: 'Use heavy paper, about 200 g/m² if your printer takes it.', scene: [{ kind: 'row', text: 'Scale', button: '100%', on: true }, { kind: 'row', text: 'Paper type', button: 'Heavy' }] },
          { title: 'Cut along the marks', text: 'Lay a metal ruler from mark to mark and use a sharp knife.', scene: [{ kind: 'sheet', text: '✂ – – – – –', size: 34 }] },
        ],
      },
    },
  ],
  questionsTitle: 'Thank you card questions',
  questions: [
    { question: 'Who writes the note?', answer: 'The tool has a set of notes for each reason and tone, and it puts your words into the right place. Nothing is sent to an AI service.' },
    { question: 'Can I use my own words?', answer: 'Yes. Anything in “Or write your own note” replaces the written one. Empty the box to get it back.' },
    { question: 'How soon should I send a thank you card?', answer: 'Within a week or two for a gift or a dinner, and within a day for a job interview. Late is still better than never.' },
    { question: 'Should I mention how much money I was given?', answer: 'It is usual to leave the amount out. Say “your generous gift” and what you will use it for.' },
    { question: 'How large are the cards on the sheet?', answer: 'Portrait and landscape cards are about 3.6 × 5 inches, and landscape ones are printed on their side. The single card prints at 5 × 7 inches.' },
  ],
};
