import { colours, design, message, shape, sign } from './card-controls';
import type { Tool } from './types';

export const newYear: Tool = {
  path: 'new-year-card-generator',
  group: 'card',
  menu: 'New Year Card',
  h1: 'New Year Card Generator',
  title: 'New Year Card Generator with Names, One or Many',
  description:
    'Make New Year cards in cursive with the year in large script. Paste a list of names and download one personal card for each person in a single ZIP. Free.',
  intro: 'Paste a list of names and get a personal New Year card for each one.',
  short: 'One personal card for every name on your list',
  parent: 'card-generator',
  related: ['christmas-card-generator', 'eid-card-generator', 'card-generator'],
  generator: {
    id: 'newyear',
    label: 'Greeting',
    placeholder: 'Happy new year',
    max: 50,
    fonts: [
      ['Yellowtail', 'Bold'],
      ['Lobster', 'Bold'],
      ['Kaushan Script', 'Bold'],
      ['Great Vibes', 'Elegant'],
      ['Alex Brush', 'Elegant'],
      ['Parisienne', 'Elegant'],
      ['Style Script', 'Friendly'],
      ['Satisfy', 'Friendly'],
      ['Dancing Script', 'Friendly'],
    ],
    controls: [
      { type: 'text', key: 'names', label: 'Names, one on each line (up to 30)', max: 900, rows: 4 },
      { type: 'report', name: 'list' },
      { type: 'text', key: 'year', label: 'Year (empty for the coming one)', max: 4 },
      message(),
      sign(),
      design(['Fireworks', 'fireworks'], ['Confetti', 'confetti'], ['Gold corners', 'deco'], ['Winter', 'winter'], ['Fine line', 'frame']),
      colours,
      shape,
    ],
    buttons: [
      { act: 'all', label: 'Download every card', main: true },
      { act: 'save', label: 'Only this card' },
      { act: 'reset', label: 'Reset' },
    ],
    start: {
      text: 'Happy new year',
      font: 'Yellowtail',
      kind: 'All',
      year: '',
      names: 'Sara\nAunt Maria\nThe Khan family',
      now: 0,
      msg: 'May the next twelve months be your best yet.',
      sign: 'With love from us',
      design: 'fireworks',
      hue: 'Navy',
      shape: 'tall',
    },
  },
  sections: [
    {
      heading: 'New Year wishes for everyone on your list',
      text: [
        'One message can serve the whole list if it does not mention details that fit only one person. Keep the name for the personal touch.',
        'For close family, open their card with the arrows, change the message and download that one on its own.',
      ],
      visual: {
        kind: 'lines',
        cue: 'Choose the kind of reader',
        sets: [
          {
            label: 'Family',
            lines: [
              'Wishing you health, laughter and more dinners together this year.',
              'Thank you for being the best part of last year. Let us do it again.',
              'May your house be warm and your phone full of good news.',
            ],
          },
          {
            label: 'Friends',
            lines: [
              'New year, same wonderful you. Please never change.',
              'Here is to more trips, more coffee and fewer cancelled plans.',
              'May your best day of last year be your worst day of this one.',
            ],
          },
          {
            label: 'Clients',
            lines: [
              'Thank you for your trust this year. We look forward to the next one.',
              'Wishing you and your team a successful and healthy new year.',
              'It has been a pleasure working with you. Here is to what comes next.',
            ],
          },
          {
            label: 'Short',
            lines: ['Here is to a fresh start.', 'Health, peace and good company.', 'Onwards, and happily.'],
          },
        ],
      },
    },
    {
      heading: 'How to make many cards from one list',
      text: [
        'Copy the names from a message, a note or a spreadsheet column. Each line becomes one card, and the names never leave your device.',
      ],
      visual: {
        kind: 'steps',
        cue: 'From list to finished cards',
        frame: 'phone',
        steps: [
          {
            title: 'Paste the names',
            text: 'One on each line. “The Khan family” works as well as “Sara”.',
            scene: [
              { kind: 'field', text: 'Sara', on: true },
              { kind: 'field', text: 'Aunt Maria' },
              { kind: 'field', text: 'The Khan family' },
            ],
          },
          {
            title: 'Check the longest one',
            text: 'Use the arrows under the card. Long names take a second line.',
            scene: [{ kind: 'sheet', text: 'Dear The Khan family', font: 'Yellowtail', size: 26, on: true }, { kind: 'row', text: '3 of 3' }],
          },
          {
            title: 'Download every card',
            text: 'You get one ZIP file, and each image inside is named after its reader.',
            scene: [{ kind: 'button', text: 'Download every card' }, { kind: 'toast', text: '3 cards saved' }],
          },
          {
            title: 'Send them',
            text: 'Open the ZIP and send each person the card with their name on it.',
            scene: [{ kind: 'bubble', text: 'Happy new year, Sara!', font: 'Yellowtail', size: 26, on: true }],
          },
        ],
      },
    },
    {
      heading: 'New Year card designs, bright or quiet',
      text: [
        'Fireworks say midnight. A plain border says January. If the card arrives after the holiday, the quiet one feels right for longer.',
        'Sending one card for both holidays? The [Christmas card generator](/christmas-card-generator/) has room for a family photo.',
      ],
      visual: {
        kind: 'cards',
        cue: 'Choose a mood',
        items: [
          { label: 'Midnight', top: 'Cheers to a', main: 'Happy\nnew year', msg: 'May the next twelve months be your best yet.', sign: 'With love from us', font: 'Yellowtail', design: 'fireworks', hue: 'Navy', title: 'Midnight.', note: 'Gold on navy, for cards that arrive before the 31st.' },
          { label: 'Daylight', top: 'Hello to a', main: 'Bright\nnew year', msg: 'Good health, good company and good coffee.', sign: 'Nina & Paul', font: 'Satisfy', design: 'confetti', hue: 'White', title: 'Daylight.', note: 'White paper uses less ink when you print many.' },
          { label: 'Business', top: 'Season’s greetings', main: 'Thank you\nfor this year', msg: 'We look forward to working with you in the next one.', sign: 'The team', font: 'Parisienne', design: 'frame', hue: 'Emerald', title: 'Business.', note: 'It names no holiday, so it suits every client.' },
        ],
      },
    },
    {
      heading: 'Numbers in cursive: which font writes the year best?',
      text: [
        'A script is judged by its letters, but this card depends on four digits. In some fonts the numbers stand on one line. In others they rise and fall like handwriting.',
        'Unicode has no joined cursive digits at all, as [how cursive text works](/blog/how-cursive-text-works/) explains, so a drawn card is the way to get them.',
      ],
      visual: {
        kind: 'pick',
        cue: 'The same year in four scripts',
        items: [
          { label: 'Yellowtail', ground: '#10203f', ink: '#f5e1b2', lines: [{ text: '2028', font: 'Yellowtail', size: 120 }], title: 'Yellowtail.', note: 'Heavy, like a shop sign. It carries across a room.' },
          { label: 'Great Vibes', ground: '#10203f', ink: '#f5e1b2', lines: [{ text: '2028', font: 'Great Vibes', size: 120 }], title: 'Great Vibes.', note: 'Slim figures that sit well beside script words.' },
          { label: 'Lobster', ground: '#10203f', ink: '#f5e1b2', lines: [{ text: '2028', font: 'Lobster', size: 120 }], title: 'Lobster.', note: 'Bold and upright. The clearest at a small size.' },
          { label: 'Dancing Script', ground: '#10203f', ink: '#f5e1b2', lines: [{ text: '2028', font: 'Dancing Script', size: 120 }], title: 'Dancing Script.', note: 'Friendly, close to neat handwriting.' },
        ],
      },
    },
  ],
  questionsTitle: 'New Year card questions',
  questions: [
    { question: 'How do I make a New Year card with a name?', answer: 'Type the name in the list box. It appears as “Dear Sara,” at the top of the card. Clear the box for a card with no name.' },
    { question: 'How many cards can I make at once?', answer: 'Up to 30 names at a time. For a longer list, download the first 30, then paste the next ones.' },
    { question: 'Are the names I paste uploaded?', answer: 'No. The cards are drawn in your browser. The list is remembered on this device only, and you can clear the box at any time.' },
    { question: 'Which year does the card show?', answer: 'The coming one. During January it shows the year that has just begun. Type another year if you need it.' },
    { question: 'Is it too late to send a New Year card in January?', answer: 'No. Many people send them through the middle of January. A plain design ages better than fireworks.' },
  ],
};
