import type { Section } from './types';

/** English home page copy. The other languages keep their translated sections until this text is approved for translation. */
export const homeTitle = 'Cursive Font Generator: Free Cursive Text to Copy';

export const homeSections: (Section & { id?: string })[] = [
  {
    heading: 'What is a cursive font generator?',
    text: [
      'A cursive font generator turns ordinary typing into script. It takes the text you enter and swaps every letter for a matching cursive character, or draws your words in a script typeface and saves them as an image.',
      'The [cursive text you copy and paste](/cursive-font-copy-and-paste/) is not a font in the strict sense. A font tells a device how to draw a letter. A generator gives you different letters, taken from Unicode, that already look handwritten. That is why the style goes with the text when you paste it.',
    ],
    visual: {
      kind: 'swap',
      cue: 'Tap a letter to see what the generator swaps it for',
      text: 'Amelia',
      uni: 'bold',
    },
  },
  {
    id: 'how-it-works',
    heading: 'How do you make cursive text?',
    text: [
      'It takes four steps and no installation. Type your words in the box at the top, compare the styles, then copy the one you like or save it as a picture.',
      'Every style updates as you type, so you see your own name and not a sample word.',
    ],
    visual: {
      kind: 'steps',
      cue: 'Move through the steps',
      frame: 'phone',
      steps: [
        {
          title: 'Type or paste your words',
          text: 'Up to 500 characters. Line breaks and accents are kept.',
          scene: [
            { kind: 'note', text: 'Write your text here' },
            { kind: 'field', text: 'With love, Amelia', on: true },
          ],
        },
        {
          title: 'Compare the styles',
          text: 'There are 22 copyable styles and 30 script fonts for images. Tap a heart to save a favourite.',
          scene: [
            { kind: 'row', text: 'With love', uni: 'cursive', size: 24 },
            { kind: 'row', text: 'With love', uni: 'bold', size: 24, on: true },
            { kind: 'row', text: 'With love', font: 'Great Vibes', size: 32 },
            { kind: 'row', text: 'With love', font: 'Pacifico', size: 24 },
          ],
        },
        {
          title: 'Copy the text or save a PNG',
          text: 'Copy for bios, captions and chats. Save an image when the exact shape of the letters matters.',
          scene: [
            { kind: 'row', text: 'With love', uni: 'bold', size: 24, on: true },
            { kind: 'button', text: 'Copy' },
            { kind: 'toast', text: 'Bold cursive copied' },
          ],
        },
        {
          title: 'Paste it anywhere',
          text: 'It behaves like any other text, so paste it into the app you were using.',
          scene: [
            { kind: 'bubble', text: 'Happy birthday!' },
            { kind: 'bubble', text: 'With love, Amelia', uni: 'bold', size: 22 },
          ],
        },
      ],
    },
  },
  {
    heading: 'How does Unicode make cursive text possible?',
    text: [
      'Unicode is the shared list of characters that phones and computers use. It gives every letter a number, and it includes a set of script letters that were added for mathematics.',
      'The set covers A to Z in capitals and small letters, in a light and a bold weight, and you can copy each one from the [cursive alphabet](/blog/cursive-alphabet-copy-and-paste/). It has no script numbers, and none for Greek, Cyrillic or Arabic. An accent is kept by placing it on top of the script letter. The full story is in [how ordinary text becomes cursive](/blog/how-cursive-text-works/).',
    ],
    visual: {
      kind: 'analyse',
      cue: 'Type anything and see which characters have a cursive twin',
      mode: 'coverage',
      text: 'Zoë & José 2027',
      uni: 'cursive',
    },
  },
  {
    heading: 'What are the different types of cursive fonts?',
    text: [
      'Designers group script typefaces by the tool and the habit behind them. [Formal, elegant scripts](/beautiful-cursive-font-generator/) follow the pointed pen. Brush scripts follow the paintbrush. Signature, casual and school scripts follow everyday handwriting.',
      'The best cursive font is the one that suits the length and the job. The more dramatic the script, the fewer words it can carry. Our guide helps you [choose a cursive font](/blog/choosing-a-cursive-font/).',
    ],
    visual: {
      kind: 'pick',
      cue: 'Choose a type to see it with a typical use',
      layout: 'rail',
      items: [
        {
          label: 'Formal',
          ground: '#fffaf0',
          ink: '#3a2b26',
          lines: [{ text: 'Clara & James', font: 'Pinyon Script', size: 70 }],
          title: 'Pinyon Script, Great Vibes, Allura.',
          note: 'Thick and thin strokes with tall capitals. For weddings, certificates and names.',
        },
        {
          label: 'Signature',
          ground: '#ffffff',
          ink: '#17090d',
          lines: [{ text: 'Amelia Hart', font: 'Mrs Saint Delafield', size: 84 }],
          title: 'Mrs Saint Delafield, Sacramento.',
          note: 'Quick and slightly careless, like a name signed at the end of a letter.',
        },
        {
          label: 'Brush',
          ground: '#b3203f',
          ink: '#ffffff',
          lines: [{ text: 'Grand opening', font: 'Yellowtail', size: 62 }],
          title: 'Yellowtail, Pacifico, Mr Dafoe.',
          note: 'Heavy strokes that read from across a street. For logos and headlines.',
        },
        {
          label: 'Casual',
          ground: '#dfe7ee',
          ink: '#1d3557',
          lines: [{ text: 'see you at eight', font: 'Dancing Script', size: 58 }],
          title: 'Dancing Script, Satisfy, Caveat.',
          note: 'Relaxed and easy to read. It can hold a whole sentence.',
        },
        {
          label: 'School',
          ground: 'repeating-linear-gradient(#fffefb 0 42px,#a9c3dc 42px 43px)',
          ink: '#1d2c6b',
          lines: [{ text: 'My summer', font: 'Playwrite US Trad', size: 48 }],
          title: 'Playwrite, Cedarville Cursive.',
          note: 'The joined hand taught in classrooms, with clear loops and even letters.',
        },
      ],
    },
  },
  {
    heading: 'What are the parts of a cursive letter?',
    text: [
      'Cursive letters hang on four lines. Small letters fill the space between the baseline and the x-height. Tall letters climb to the ascender line, and tails drop to the descender line.',
      'Between the letters run the joins, the strokes that turn separate shapes into one word. When you compare fonts, look at the joins and the loops first, because they decide how easy a word is to read.',
    ],
    visual: {
      kind: 'hotspots',
      cue: 'Tap a number to name the part',
      text: 'lovely',
      font: 'Allura',
      guides: true,
      points: [
        {
          at: 0,
          side: 'top',
          title: 'Ascender loop',
          text: 'The tall part of l, b, h and k. An open loop looks relaxed, and a closed one looks formal.',
        },
        {
          at: 1,
          side: 'top',
          title: 'Counter',
          text: 'The space inside o, a and e. Wide counters keep small text readable.',
        },
        {
          at: 3,
          side: 'join',
          title: 'Join',
          text: 'The stroke that leaves one letter and starts the next. After o and v it runs high. After most letters it runs along the baseline.',
        },
        {
          at: 5,
          side: 'drop',
          title: 'Descender',
          text: 'The tail below the baseline in g, j and y. Long tails need more space between lines.',
        },
      ],
    },
  },
  {
    heading: 'Is cursive the same as calligraphy or handwriting?',
    text: [
      'They overlap, but each word means something different. Handwriting is any writing done by hand. [Cursive handwriting](/cursive-handwriting-font-generator/) is the joined kind, built for speed. [Calligraphy](/cursive-calligraphy-font-generator/) is writing done slowly, to be looked at.',
      'Italic is the odd one out. It is a slanted style of type used for emphasis, and its letters usually stand apart. We compare all of them in [cursive, calligraphy or script](/blog/cursive-vs-calligraphy-vs-script/).',
    ],
    visual: {
      kind: 'spot',
      cue: 'Five samples to sort',
      ask: 'What would you call this?',
      options: ['Cursive', 'Calligraphy', 'Print', 'Italic type'],
      rounds: [
        {
          sample: { text: 'see you soon', font: 'Cedarville Cursive', size: 58 },
          answer: 0,
          why: 'The letters join and the line is one width all the way, as with a ballpoint.',
        },
        {
          sample: { text: 'Honourable', font: 'Pinyon Script', size: 74 },
          answer: 1,
          why: 'The thick downstrokes and hairlines come from a pointed pen used with care.',
        },
        {
          sample: { text: 'Emphasis', css: 'font:italic 400 46px/1.3 "Times New Roman",Georgia,serif' },
          answer: 3,
          why: 'It leans, but every letter stands alone. This is how a book stresses a word.',
        },
        {
          sample: { text: 'grocery list', font: 'Patrick Hand', size: 52 },
          answer: 2,
          why: 'It is written by hand, but the letters are separate. That is print handwriting.',
        },
        {
          sample: { text: 'with love', font: 'Homemade Apple', size: 52 },
          answer: 0,
          why: 'Joined, quick and uneven: everyday cursive writing.',
        },
      ],
    },
  },
  {
    heading: 'What gives cursive writing its slant and rhythm?',
    text: [
      'Cursive writing repeats a few movements: a loop, a cup and an arch. When those repeat at one slant and one width, the line looks even, and people call the hand good.',
      'Slant sets the mood. Formal penmanship leans well to the right, everyday cursive writing leans a little, and an upright hand looks calm and modern.',
    ],
    visual: {
      kind: 'stroke',
      cue: 'Lean the same line of loops',
      mode: 'slant',
      word: 'ellel',
      value: 20,
      notes: [
        [-1, 'Leaning back.', 'Unusual, and often seen in left-handed writing.'],
        [10, 'Upright.', 'Clear and modern. Loops stay wide open.'],
        [25, 'A natural lean.', 'Where much everyday handwriting falls.'],
        [40, 'Formal.', 'Close to the slope of copperplate and Spencerian penmanship.'],
        [50, 'Very steep.', 'The loops begin to close, and reading slows down.'],
      ],
    },
  },
  {
    heading: 'Where can you use cursive text?',
    text: [
      'Copyable cursive works in most places that accept emoji. It suits short text that people look at: a name, a first line, a title. Each app has its own page here: [Instagram](/instagram-cursive-font-generator/), [TikTok](/cursive-fonts-for-tiktok/), [Discord](/cursive-fonts-for-discord/), [WhatsApp](/cursive-fonts-for-whatsapp/), [Pinterest](/cursive-fonts-for-pinterest/), [Facebook](/cursive-fonts-for-facebook/) and [Reddit](/cursive-fonts-for-reddit/). Players can check the rules for [Roblox](/cursive-fonts-for-roblox/), [PUBG](/cursive-fonts-for-pubg/), [Free Fire](/cursive-fonts-for-free-fire/) and [Minecraft](/cursive-fonts-for-minecraft/).',
      'It fails where software has to read the letters, such as usernames, links and search. Use a script image for print and design work, or [add a cursive font to Word, Google Docs or Canva](/blog/cursive-fonts-in-word-google-docs-canva/).',
    ],
    visual: {
      kind: 'pick',
      cue: 'Pick a place and see how it holds up',
      items: [
        {
          label: 'Social bio',
          lines: [{ text: 'chasing sunsets', uni: 'bold', size: 40 }],
          title: 'Instagram, TikTok and Facebook.',
          note: 'One cursive line, with the useful details in plain letters.',
          verdict: 'yes',
        },
        {
          label: 'Message',
          lines: [{ text: 'miss you already', uni: 'bold', size: 38 }],
          title: 'WhatsApp, Discord and texts.',
          note: 'It shows on phones that have the characters. Very old ones may show boxes.',
          verdict: 'yes',
        },
        {
          label: 'Invitation',
          ground: '#fffaf0',
          ink: '#3a2b26',
          lines: [{ text: 'You are invited', font: 'Great Vibes', size: 68 }],
          title: 'Save it as an image.',
          note: 'A script font prints smoothly at any size. The text version does not.',
          verdict: 'yes',
        },
        {
          label: 'Tattoo',
          ground: '#ecc7ad',
          ink: '#1b1418',
          lines: [{ text: 'Breathe', font: 'Sacramento', size: 90 }],
          title: 'Use the tattoo tool.',
          note: 'It shows real size and warns you when the loops are too small.',
          verdict: 'yes',
        },
        {
          label: 'Email',
          lines: [{ text: 'Meeting at noon', uni: 'bold', size: 36 }],
          title: 'Subjects and signatures.',
          note: 'Some inboxes show it and some filters distrust it. Send yourself one first.',
          verdict: 'maybe',
        },
        {
          label: 'Username',
          lines: [{ text: '@amelia', size: 40 }],
          title: 'Handles, links and passwords.',
          note: 'Plain letters only. Cursive will be refused or will not be found.',
          verdict: 'no',
        },
      ],
    },
  },
  {
    heading: 'Can everyone read cursive text?',
    text: [
      'Not always. A screen reader, the software that reads aloud for blind people, may [skip these letters or name them one by one](https://business.scope.org.uk/accessibility-screen-readers-special-characters-and-unicode-symbols/). Search tools can miss them as well. Older phones may show [empty boxes](/blog/why-cursive-text-shows-as-boxes/) instead.',
      'Keep names, prices, dates and links in ordinary text, and let cursive decorate something that is not essential.',
    ],
    visual: {
      kind: 'analyse',
      cue: 'Type a word to see both sides',
      mode: 'reader',
      text: 'Hello',
      uni: 'bold',
    },
  },
  {
    heading: 'Should you copy text or save an image?',
    text: [
      'Copied text is quick and can be edited. An image keeps every curve of the script and looks the same on every screen. For [tattoo lettering](/cursive-tattoo-font-generator/), always use an image.',
      'Answer three questions to see which one fits.',
    ],
    visual: {
      kind: 'quiz',
      cue: 'Pick one answer in each row',
      questions: [
        {
          ask: 'Where is it going?',
          options: [
            { label: 'An app or chat', points: [3, 0, 0] },
            { label: 'Paper or a product', points: [0, 3, 0] },
            { label: 'My skin', points: [0, 0, 6] },
          ],
        },
        {
          ask: 'Must it look the same for everyone?',
          options: [
            { label: 'Not really', points: [1, 0, 0] },
            { label: 'Yes, exactly', points: [0, 2, 1] },
          ],
        },
        {
          ask: 'Will you change it later?',
          options: [
            { label: 'Often', points: [2, 0, 0] },
            { label: 'Never', points: [0, 1, 1] },
          ],
        },
      ],
      results: [
        {
          title: 'Copy it as text.',
          text: 'Choose bold cursive, which the most devices can show.',
          sample: { text: 'copy me', uni: 'bold', size: 44 },
          link: ['Open copy and paste', '/cursive-font-copy-and-paste/'],
        },
        {
          title: 'Save it as an image.',
          text: 'Use a script font with a transparent background, up to 3,200 pixels wide.',
          sample: { text: 'Save me', font: 'Great Vibes', size: 78 },
          link: ['Open the beautiful cursive tool', '/beautiful-cursive-font-generator/'],
        },
        {
          title: 'Make a stencil.',
          text: 'You need the real size and a check on the loops, so use the tattoo tool.',
          sample: { text: 'Breathe', font: 'Sacramento', size: 84 },
          link: ['Open the tattoo tool', '/cursive-tattoo-font-generator/'],
        },
      ],
    },
  },
];
