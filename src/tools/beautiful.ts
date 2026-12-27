import type { Tool } from './types';

export const beautiful: Tool = {
  path: 'beautiful-cursive-font-generator',
  group: 'style',
  menu: 'Elegant Cursive',
  h1: 'Beautiful Cursive Font Generator',
  title: 'Beautiful Cursive Font Generator: Elegant and Pretty',
  description:
    'Set two names, a date and a joining word in beautiful cursive fonts. Choose a layout, paper and gold frame, then save a PNG for invitations, signs and gifts.',
  intro: 'Set names and a date in elegant script, framed and ready for an invitation or a gift.',
  short: 'Names and dates laid out as elegant stationery',
  related: [
    'cursive-calligraphy-font-generator',
    'fancy-cursive-font-generator',
    'cute-cursive-font-generator',
  ],
  generator: {
    id: 'beautiful',
    label: 'First name or title',
    placeholder: 'Clara',
    max: 40,
    views: {
      key: 'layout',
      options: [
        ['Stacked', 'stacked'],
        ['One line', 'line'],
        ['Initials', 'initials'],
      ],
    },
    fonts: [
      ['Pinyon Script', 'Formal'],
      ['Great Vibes', 'Romantic'],
      ['Imperial Script', 'Formal'],
      ['Allura', 'Pretty'],
      ['Mea Culpa', 'Romantic'],
      ['Parisienne', 'Pretty'],
      ['Italianno', 'Formal'],
      ['Alex Brush', 'Pretty'],
      ['Monsieur La Doulaise', 'Romantic'],
      ['Rouge Script', 'Pretty'],
      ['Tangerine', 'Formal'],
      ['Ballet', 'Romantic'],
      ['Luxurious Script', 'Romantic'],
      ['Petit Formal Script', 'Formal'],
    ],
    controls: [
      { type: 'text', key: 'second', label: 'Second name (leave empty for one)', max: 40 },
      {
        type: 'chips',
        key: 'joiner',
        label: 'Joined by',
        options: [
          ['&', '&'],
          ['and', 'and'],
          ['+', '+'],
          ['et', 'et'],
        ],
      },
      { type: 'text', key: 'top', label: 'Small line above', max: 40 },
      { type: 'text', key: 'date', label: 'Date or small line below', max: 40 },
      {
        type: 'chips',
        key: 'look',
        label: 'Paper',
        options: [
          ['Ivory', 'ivory'],
          ['Blush', 'blush'],
          ['Wine', 'wine'],
          ['Sage', 'sage'],
          ['Night', 'night'],
        ],
      },
      {
        type: 'chips',
        key: 'frame',
        label: 'Frame',
        options: [
          ['Leaves', 'leaves'],
          ['Double line', 'line'],
          ['Oval', 'oval'],
          ['None', 'none'],
        ],
      },
      { type: 'range', key: 'size', label: 'Lettering size', min: 60, max: 130, step: 5 },
    ],
    buttons: [
      { act: 'save', label: 'Download PNG', main: true },
      { act: 'reset', label: 'Reset' },
    ],
    start: {
      text: 'Clara',
      second: 'James',
      joiner: '&',
      top: 'Together with their families',
      date: '14 June 2027',
      font: 'Pinyon Script',
      kind: 'All',
      layout: 'stacked',
      look: 'ivory',
      frame: 'leaves',
      size: 100,
    },
  },
  sections: [
    {
      heading: 'What makes a cursive font beautiful?',
      text: [
        'Most scripts that people call beautiful share three habits: strokes that swell and thin, a steady slant, and generous capitals beside quiet lowercase letters.',
        'They come from [formal handwriting with a pointed pen](/cursive-calligraphy-font-generator/). The typeface keeps the rhythm of that pen, even though every letter is now drawn once and repeated.',
      ],
      visual: {
        kind: 'hotspots',
        cue: 'Tap a number to see what gives this script its grace',
        text: 'Amelia',
        font: 'Pinyon Script',
        points: [
          {
            at: 0,
            side: 'top',
            title: 'An open capital',
            text: 'The first letter is large and simple. It sets the mood without slowing the reader.',
          },
          {
            at: 3,
            side: 'mid',
            title: 'Swell and hairline',
            text: 'The downstroke is thick and the upstroke is a hairline. That contrast is what reads as elegance.',
          },
          {
            at: 2,
            side: 'join',
            title: 'Even joins',
            text: 'Every letter leaves the line at the same height, so the word has a steady rhythm.',
          },
          {
            at: 5,
            side: 'base',
            title: 'A quiet ending',
            text: 'The last stroke lifts and stops. Long tails are saved for display lines.',
          },
        ],
      },
    },
    {
      heading: 'Elegant cursive fonts for invitations',
      text: [
        'Wedding stationery uses script for the names and a plain serif for everything a guest must read quickly. For a full invitation with a matching reply card, use the [wedding card generator](/wedding-card-generator/).',
        'Each piece asks for a slightly different script. Our guide to [choosing a cursive font](/blog/choosing-a-cursive-font/) compares the five main groups. A place card is read across a table, so it wants a clearer one than the invitation itself. For print sizes, see [elegant cursive fonts for wedding invitations](/blog/elegant-cursive-fonts-for-wedding-invitations/).',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose a piece of stationery',
        tall: true,
        items: [
          {
            label: 'Invitation',
            ground: '#fffaf0',
            ink: '#3a2b26',
            lines: [
              {
                text: 'TOGETHER WITH THEIR FAMILIES',
                css: 'font:500 14px/1.4 "Cormorant Garamond",serif;letter-spacing:.2em',
              },
              { text: 'Clara & James', font: 'Pinyon Script', size: 70 },
              { text: '14 June 2027, 3 o’clock', css: 'font:500 21px/1.4 "Cormorant Garamond",serif' },
            ],
            title: 'Pinyon Script with a serif.',
            note: 'Formal, with plenty of space around the names.',
          },
          {
            label: 'Place card',
            ground: '#f8e3df',
            ink: '#6d0b28',
            lines: [{ text: 'Uncle Robert', font: 'Alex Brush', size: 76 }],
            title: 'Alex Brush.',
            note: 'Clear capitals, so guests find their seat without leaning in.',
          },
          {
            label: 'Menu',
            ground: '#e7ece2',
            ink: '#2f4032',
            lines: [
              { text: 'Dinner', font: 'Italianno', size: 80 },
              { text: 'Roast squash, sage butter', css: 'font:500 21px/1.5 "Cormorant Garamond",serif' },
            ],
            title: 'Italianno for headings only.',
            note: 'It is slim, so it needs a large size. The dishes stay in serif.',
          },
          {
            label: 'Thank you',
            ground: '#3d0618',
            ink: '#f7d9d5',
            lines: [{ text: 'With love\nand thanks', font: 'Great Vibes', size: 66 }],
            title: 'Great Vibes.',
            note: 'A few words, large, on a dark card.',
          },
        ],
      },
    },
    {
      heading: 'Pretty cursive names on one line or two',
      text: [
        'Two short names look balanced on one line. When one is much longer than the other, stack them and let the joining word sit between.',
        'In script, “&” often looks better than “and”, because it is one shape and not a third word. To paste two names with symbols around them, use [fancy cursive text](/fancy-cursive-font-generator/).',
      ],
      visual: {
        kind: 'compare',
        cue: 'Drag to compare the two layouts',
        a: {
          label: 'Stacked',
          text: 'Clara\n& Alexander',
          font: 'Allura',
          size: 60,
          ground: '#fffaf0',
          ink: '#3a2b26',
        },
        b: {
          label: 'One line',
          text: 'Clara & Alexander',
          font: 'Allura',
          size: 50,
          ground: '#f8e3df',
          ink: '#6d0b28',
        },
        note: 'Stacking lets the letters grow. On a square card the names come out noticeably larger than on one line.',
      },
    },
    {
      heading: 'Which elegant font stays readable when small?',
      text: [
        'Beauty at poster size can turn into a tangle on a gift tag. Two things decide it: how tall the small letters are beside the capitals, and how much the strokes thin out. Rounded, heavier scripts, like those in the [cute cursive generator](/cute-cursive-font-generator/), often stay clearer.',
      ],
      visual: {
        kind: 'measure',
        cue: 'Measured in your browser from each font',
        word: 'Clara',
        fonts: ['Pinyon Script', 'Great Vibes', 'Allura', 'Parisienne', 'Italianno', 'Petit Formal Script'],
        metrics: ['xheight', 'contrast', 'width'],
      },
    },
  ],
  questionsTitle: 'Beautiful cursive questions',
  questions: [
    {
      question: 'What is the most beautiful cursive font?',
      answer:
        'There is no single winner. Pinyon Script is the most formal here, Great Vibes the most romantic, and Allura the easiest to read. Type your own names, because the capitals decide it.',
    },
    {
      question: 'Which elegant cursive font is best for a wedding?',
      answer:
        'Use a formal script such as Pinyon Script or Imperial Script for the names, and a serif for the details. Two fonts are enough for a whole set.',
    },
    {
      question: 'Can I print the design?',
      answer:
        'Yes. The PNG is 1500 × 1500 pixels, which prints cleanly up to about 5 inches, or 13 cm, at 300 dots per inch.',
    },
    {
      question: 'Can I paste these fonts into Instagram?',
      answer:
        'Not these ones. They are drawn as an image so every curve is kept. For text you can paste, use the copy and paste page.',
    },
    {
      question: 'Can I make a full card?',
      answer:
        'Yes. The card generator has 27 editable cards, and there are separate tools for weddings, birthdays, anniversaries and other occasions.',
    },
  ],
};
