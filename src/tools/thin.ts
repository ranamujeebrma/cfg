import { tattooInks, tones } from './tattoo';
import type { Tool } from './types';

const ground = '#ecc7ad';
const ink = '#1b1418';

export const thin: Tool = {
  path: 'cursive-tattoo-font-generator/thin',
  group: 'style',
  menu: 'Thin Tattoo Cursive',
  h1: 'Thin Cursive Tattoo Font Generator',
  title: 'Thin Cursive Tattoo Font Generator: Fine Line',
  description:
    'Test fine line cursive tattoo lettering before you book. Measures the thinnest lines and smallest loops at real size and shows which ones could close.',
  intro: 'Measures your thinnest lines and smallest loops, and shows which could close as ink spreads.',
  short: 'Fine line lettering, with a check for loops that may close',
  parent: 'cursive-tattoo-font-generator',
  related: [
    'cursive-tattoo-font-generator',
    'cursive-tattoo-font-generator/feminine',
    'cursive-calligraphy-font-generator',
  ],
  generator: {
    id: 'thin',
    label: 'Write your fine line tattoo',
    placeholder: 'One word reads best',
    max: 60,
    views: {
      key: 'view',
      options: [
        ['Fresh', 'fresh'],
        ['After ink spread', 'later'],
        ['Loop check', 'check'],
      ],
    },
    extraViews: {
      key: 'unit',
      options: [
        ['mm', 'cm'],
        ['Inches', 'in'],
      ],
    },
    fonts: [
      ['Sacramento', 'Even line'],
      ['WindSong', 'Even line'],
      ['Whisper', 'Hairline'],
      ['Mrs Saint Delafield', 'Even line'],
      ['Tangerine', 'Hairline'],
      ['League Script', 'Even line'],
      ['Herr Von Muellerhoff', 'Hairline'],
      ['Pinyon Script', 'Hairline'],
      ['Italianno', 'Hairline'],
      ['Monsieur La Doulaise', 'Hairline'],
      ['Imperial Script', 'Hairline'],
      ['La Belle Aurore', 'Even line'],
      ['Allura', 'Even line'],
      ['Ballet', 'Hairline'],
    ],
    controls: [
      { type: 'report', name: 'lines' },
      { type: 'range', key: 'width', label: 'Tattoo width', min: 15, max: 300, step: 5 },
      { type: 'range', key: 'spread', label: 'Ink spread to test', min: 0, max: 60, step: 5 },
      { type: 'range', key: 'weight', label: 'Added thickness', min: 0, max: 6 },
      { type: 'range', key: 'slant', label: 'Slant', min: -10, max: 25 },
      { type: 'colours', key: 'tone', label: 'Skin tone', options: tones, when: 'view:fresh,later' },
      { type: 'colours', key: 'ink', label: 'Ink', options: tattooInks },
      { type: 'switch', key: 'mirror', label: 'Mirror the stencil file' },
      { type: 'switch', key: 'white', label: 'White behind the stencil' },
    ],
    buttons: [
      { act: 'stencil', label: 'Download stencil PNG', main: true },
      { act: 'sheet', label: 'Save fresh and spread' },
      { act: 'reset', label: 'Reset' },
    ],
    start: {
      text: 'serenity',
      font: 'Sacramento',
      kind: 'All',
      view: 'check',
      unit: 'cm',
      width: 45,
      weight: 0,
      slant: 0,
      spread: 25,
      tone: '#e9bd9d',
      ink: '#17131a',
      white: true,
      mirror: false,
    },
  },
  sections: [
    {
      heading: 'What is a thin cursive tattoo font?',
      text: [
        'A thin cursive font is a script drawn with a light, narrow stroke. Some are even all the way through, like a ballpoint. Others are hairline scripts, with fine upstrokes and slightly heavier downstrokes. That contrast comes from [cursive calligraphy](/cursive-calligraphy-font-generator/).',
        'Fine line lettering is not new. In the mid-1970s a shop called [Good Time Charlie’s Tattooland](https://www.npr.org/sections/codeswitch/2018/04/15/602169159/black-and-gray-and-brown-a-tattoo-styles-chicano-roots) in East Los Angeles switched its machines to a single needle to get thinner lines.',
      ],
      visual: {
        kind: 'hotspots',
        cue: 'Tap a number to see where thin lettering needs care',
        text: 'peace',
        font: 'Sacramento',
        ground,
        points: [
          {
            at: 1,
            side: 'top',
            title: 'The eye of the e',
            text: 'The smallest opening in most scripts. It is the first loop to close when ink spreads.',
          },
          {
            at: 2,
            side: 'top',
            title: 'The bowl of the a',
            text: 'Wider than the e, so it usually stays open longer.',
          },
          {
            at: 2,
            side: 'join',
            title: 'The join',
            text: 'Two thin lines meet at a sharp angle here. The corner darkens because ink from both sides runs together.',
          },
          {
            at: 0,
            side: 'drop',
            title: 'The long stem',
            text: 'A single line with clear skin on both sides. It is safe, but any wobble shows.',
          },
        ],
      },
    },
    {
      heading: 'How thin is too thin?',
      text: [
        'There is no single figure, because skin, depth and the artist’s hand all change how far ink moves. What you can check in advance is geometry: a loop closes when the spread from both sides is wider than its opening.',
        'The “Ink spread to test” slider in the tool is your own what-if. It is not a forecast for your skin.',
      ],
      visual: {
        kind: 'slider',
        cue: 'Add spread and watch the loops',
        text: 'peace',
        font: 'Sacramento',
        param: 'age',
        label: 'Ink spread',
        min: 0,
        max: 60,
        value: 0,
        size: 130,
        ground,
        ink,
        notes: [
          [8, 'Fresh lines.', 'Every opening is clear.'],
          [30, 'Softer edges.', 'The e is closing while the a and p stay open.'],
          [
            60,
            'Loops have filled.',
            'The word still has its shape, but the small letters have merged. More width would have helped.',
          ],
        ],
      },
    },
    {
      heading: 'Fine line or bold: what changes?',
      text: [
        'A bold script starts with more ink, so the same spread changes it less. A fine script looks lighter and more personal, and asks for more width in return. For weight and shading, see [gangster cursive lettering](/gangster-cursive-font-generator/). For a thin name with an ornament, see [feminine cursive tattoos](/cursive-tattoo-font-generator/feminine/).',
      ],
      visual: {
        kind: 'compare',
        cue: 'Drag the divider',
        a: { label: 'Fine line', text: 'serenity', font: 'Sacramento', size: 88, ground, ink },
        b: { label: 'Bold script', text: 'serenity', font: 'Mr Dafoe', size: 74, ground: '#dfb091', ink },
        note: 'Same word, same width. The fine version needs taller letters to keep its loops as open as the bold one.',
      },
    },
    {
      heading: 'Is your fine line design ready?',
      text: [
        'Answer three questions about your word. The result suggests what to change before you talk to an artist. Then check the real size on the [cursive tattoo page](/cursive-tattoo-font-generator/).',
      ],
      visual: {
        kind: 'quiz',
        cue: 'Pick one answer in each row',
        questions: [
          {
            ask: 'How long is the text?',
            options: [
              { label: 'One word', points: [2, 0, 0] },
              { label: 'Two or three words', points: [1, 1, 0] },
              { label: 'A full quote', points: [0, 0, 3] },
            ],
          },
          {
            ask: 'How wide can it be?',
            options: [
              { label: 'Over 8 cm', points: [2, 0, 0] },
              { label: '4 to 8 cm', points: [1, 1, 0] },
              { label: 'Under 4 cm', points: [0, 3, 1] },
            ],
          },
          {
            ask: 'What does the loop check show?',
            options: [
              { label: 'All green', points: [2, 0, 0] },
              { label: 'One or two red', points: [0, 2, 0] },
              { label: 'Mostly red', points: [0, 2, 3] },
            ],
          },
        ],
        results: [
          {
            title: 'Ready to show an artist.',
            text: 'Save the stencil and the fresh and spread sheet, and take both along.',
            sample: { text: 'serenity', font: 'Sacramento', size: 80 },
          },
          {
            title: 'Go wider first.',
            text: 'Use the “Widen to” button in the tool, or choose Allura, which has rounder loops.',
            sample: { text: 'serenity', font: 'Allura', size: 80 },
          },
          {
            title: 'Shorten or split it.',
            text: 'Fewer letters give each one more room. Try two lines, or the single word that matters most.',
            sample: { text: 'serenity\nnow', font: 'WindSong', size: 54 },
          },
        ],
      },
    },
  ],
  questionsTitle: 'Fine line tattoo questions',
  questions: [
    {
      question: 'How does the loop check work?',
      answer:
        'The tool draws your word, finds every closed loop and measures its widest opening at the width you set. Loops narrower than twice the spread are marked red.',
    },
    {
      question: 'Do fine line tattoos fade faster?',
      answer:
        'Artists differ, and it depends on the skin, the placement and sun exposure. Ask to see healed photos of the artist’s own fine line lettering, not only fresh ones.',
    },
    {
      question: 'Which thin cursive font has the most open loops?',
      answer:
        'Compare them in the loop check with your own word, because the answer changes with the letters. Allura and Tangerine are good places to begin.',
    },
    {
      question: 'Should I add thickness?',
      answer:
        'Added thickness makes lines sturdier but narrows the loops. If the check turns red, add width before you add thickness.',
    },
    {
      question: 'Can a very small tattoo hold a quote?',
      answer:
        'Rarely in cursive. Choose one or two words from the quote, or give it a longer placement such as the forearm or ribs.',
    },
  ],
};
