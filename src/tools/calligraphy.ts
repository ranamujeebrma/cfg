import type { Tool } from './types';

export const calligraphy: Tool = {
  path: 'cursive-calligraphy-font-generator',
  group: 'style',
  menu: 'Cursive Calligraphy',
  h1: 'Cursive Calligraphy Font Generator',
  title: 'Cursive Calligraphy Font Generator: Script Lettering',
  description:
    'Write cursive calligraphy with a nib you control. Set the nib width and angle, choose ink and paper, and save artwork or an A4 practice sheet.',
  intro: 'Set the width and angle of the nib, then save the lettering or a sheet to practise on.',
  short: 'A nib you can tilt and widen, plus printable practice sheets',
  related: [
    'beautiful-cursive-font-generator',
    'cursive-handwriting-font-generator',
    'cursive-tattoo-font-generator',
  ],
  generator: {
    id: 'calligraphy',
    label: 'Write the words to letter',
    placeholder: 'A name, a title, a short verse',
    max: 120,
    views: {
      key: 'view',
      options: [
        ['Artwork', 'art'],
        ['Practice sheet', 'sheet'],
      ],
    },
    fonts: [
      ['Alex Brush', 'Flowing'],
      ['Sacramento', 'Even line'],
      ['Tangerine', 'Italic'],
      ['Italianno', 'Italic'],
      ['Pinyon Script', 'Pointed pen'],
      ['Imperial Script', 'Pointed pen'],
      ['League Script', 'Even line'],
      ['Petit Formal Script', 'Pointed pen'],
      ['Allura', 'Flowing'],
      ['Playball', 'Italic'],
      ['Rouge Script', 'Flowing'],
      ['Mea Culpa', 'Pointed pen'],
      ['Kaushan Script', 'Brush'],
      ['Mr Dafoe', 'Brush'],
    ],
    controls: [
      { type: 'range', key: 'nib', label: 'Nib width', min: 0, max: 60 },
      { type: 'range', key: 'angle', label: 'Nib angle', min: 0, max: 90 },
      { type: 'range', key: 'slant', label: 'Slant', min: -10, max: 25 },
      {
        type: 'chips',
        key: 'ink',
        label: 'Ink',
        when: 'view:art',
        options: [
          ['Black', 'black'],
          ['Wine', 'wine'],
          ['Gold', 'gold'],
          ['Walnut', 'walnut'],
          ['Blue', 'blue'],
        ],
      },
      {
        type: 'chips',
        key: 'paper',
        label: 'Paper',
        when: 'view:art',
        options: [
          ['Cream', 'cream'],
          ['White', 'white'],
          ['Wine', 'wine'],
          ['Transparent', 'clear'],
        ],
      },
      { type: 'switch', key: 'guides', label: 'Guide lines', when: 'view:art' },
      { type: 'switch', key: 'flourish', label: 'Underline flourish', when: 'view:art' },
    ],
    buttons: [
      { act: 'save', label: 'Download PNG', main: true },
      { act: 'reset', label: 'Reset' },
    ],
    start: {
      text: 'Certificate\nof Honour',
      font: 'Alex Brush',
      kind: 'All',
      view: 'art',
      nib: 26,
      angle: 40,
      slant: 0,
      ink: 'black',
      paper: 'cream',
      guides: true,
      flourish: false,
    },
  },
  sections: [
    {
      heading: 'What is cursive calligraphy?',
      text: [
        'Calligraphy is decorative writing in which the tool shapes the stroke. Cursive calligraphy joins the letters as well, so it sits between [everyday cursive writing](/cursive-handwriting-font-generator/) and drawn lettering.',
        'With a broad nib, the angle you hold it at decides which strokes come out thick. Nothing else about the movement has to change. If the names confuse you, read [how cursive, calligraphy and script differ](/blog/cursive-vs-calligraphy-vs-script/).',
      ],
      visual: {
        kind: 'stroke',
        cue: 'Turn the nib and watch the same movement change',
        mode: 'nib',
        word: 'lele',
        value: 45,
        notes: [
          [15, 'Nearly flat.', 'Downstrokes are thick and the crossings at the top and bottom are thin.'],
          [35, 'A gentle angle.', 'Weight moves to the sides of each loop.'],
          [55, 'Around 45°.', 'The usual starting angle for italic hands. Thick and thin alternate evenly.'],
          [75, 'Steep.', 'Upstrokes and downstrokes lose weight together.'],
          [90, 'Upright.', 'Horizontal movement is now the thick one, so the loops look squashed.'],
        ],
      },
    },
    {
      heading: 'Ballpoint, broad nib or brush?',
      text: [
        'Each tool leaves its own signature. A ballpoint gives one even width. A broad nib changes with direction. A brush is softer, and stays fairly heavy in both.',
        'In the tool above, a narrow nib width imitates a pen and a wide one imitates a broad edge.',
      ],
      visual: {
        kind: 'stroke',
        cue: 'Choose a tool, then move the pen along the line',
        mode: 'write',
        word: 'elle',
        value: 70,
        tools: [
          { label: 'Broad nib', nib: 0.26, flat: 0.03 },
          { label: 'Ballpoint', nib: 0.07, flat: 0.07 },
          { label: 'Brush', nib: 0.32, flat: 0.15 },
        ],
        notes: [
          [25, 'Lead in.', 'The pen starts just off the baseline and climbs to the right.'],
          [
            60,
            'Into the tall loop.',
            'The upstroke crosses to the right, turns over the top and comes down on the left.',
          ],
          [100, 'And out again.', 'The last stroke lifts to the right, ready to join the next letter.'],
        ],
      },
    },
    {
      heading: 'Which scripts have the strongest thick and thin?',
      text: [
        'Contrast is the ratio between the thickest and the thinnest strokes. Pointed-pen scripts score high, because the nib opens under pressure. Even-line scripts score close to one.',
        'High contrast looks formal on a certificate. Low contrast survives small sizes and rough paper. Thin strokes are a risk on skin, so test them in the [cursive tattoo tool](/cursive-tattoo-font-generator/) first.',
      ],
      visual: {
        kind: 'measure',
        cue: 'Measured in your browser from each font',
        word: 'Honour',
        fonts: ['Pinyon Script', 'Tangerine', 'Alex Brush', 'Sacramento', 'Playball', 'Mr Dafoe'],
        metrics: ['contrast', 'xheight'],
      },
    },
    {
      heading: 'Calligraphy for cards and certificates',
      text: [
        'Use calligraphy for the one line that matters most: the name, the title or the greeting. Everything else reads better in a plain serif. For the names on a wedding card, compare [elegant cursive fonts by size](/blog/elegant-cursive-fonts-for-wedding-invitations/).',
        'Save the PNG with a transparent background and place it on your own design. For a finished layout, start from one of the [27 ready-made cards](/beautiful-cursive-font-generator/#cards). For a pin, use the [Pinterest title maker](/cursive-fonts-for-pinterest/).',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose a use',
        tall: true,
        items: [
          {
            label: 'Certificate',
            ground: '#fbf4e4',
            ink: '#1a1216',
            lines: [
              {
                text: 'THIS IS TO CERTIFY THAT',
                css: 'font:500 14px/1.4 "Cormorant Garamond",serif;letter-spacing:.2em',
              },
              { text: 'Samuel Okafor', font: 'Pinyon Script', size: 66 },
              { text: 'has completed the course', css: 'font:500 21px/1.4 "Cormorant Garamond",serif' },
            ],
            title: 'Only the name in script.',
            note: 'It becomes the largest thing on the page, which is what a certificate is for.',
          },
          {
            label: 'Envelope',
            ground: '#f8e3df',
            ink: '#4d0a1f',
            lines: [
              { text: 'Miss Nora Bell', font: 'Alex Brush', size: 60 },
              { text: '12 Orchard Lane', css: 'font:500 22px/1.4 "Cormorant Garamond",serif' },
            ],
            title: 'Script name, plain address.',
            note: 'The post has to read the address, so keep that part ordinary.',
          },
          {
            label: 'Quote print',
            ground: '#3d0618',
            ink: '#f7d9d5',
            lines: [{ text: 'Begin again', font: 'Tangerine', size: 92 }],
            title: 'Short and large.',
            note: 'An italic hand holds a two-word line without a frame.',
          },
        ],
      },
    },
  ],
  questionsTitle: 'Calligraphy questions',
  questions: [
    {
      question: 'Is calligraphy the same as cursive?',
      answer:
        'No. Cursive is a joined way of writing, made for speed. Calligraphy is writing made to be looked at, and it can be joined or not.',
    },
    {
      question: 'What nib angle should I use?',
      answer:
        'Italic hands are often taught at about 45 degrees. Start there, then change the angle in the tool to see which strokes gain weight.',
    },
    {
      question: 'How do I use the practice sheet?',
      answer:
        'Print it at A4. Copy the dark line at the top, trace the three pale ones, then write your own on the empty guides. The slope lines show a steady slant.',
    },
    {
      question: 'Does the nib setting work with every font?',
      answer:
        'It is clearest with even-line scripts such as Sacramento and League Script, because they have little contrast of their own. Fonts that already have contrast need a narrower nib.',
    },
    {
      question: 'Can I use the artwork on something I sell?',
      answer:
        'The fonts come from Google Fonts under open licences that allow commercial use. Check the font’s own page there before you register a logo.',
    },
  ],
};
