import type { Tool } from './types';

export const fancy: Tool = {
  path: 'fancy-cursive-font-generator',
  group: 'style',
  menu: 'Fancy Cursive Text',
  h1: 'Fancy Cursive Font Generator',
  title: 'Fancy Cursive Font Generator: Cool Text with Symbols',
  description:
    'Build fancy cursive text with frames, hearts, stars and dividers. Mix the parts or shuffle for a new look, then copy the result and paste it anywhere.',
  intro: 'Add frames, hearts and swirls around cursive letters, then copy the finished line.',
  short: 'Cursive text with frames, symbols and a shuffle button',
  related: ['beautiful-cursive-font-generator', 'cursive-font-copy-and-paste', 'cute-cursive-font-generator'],
  generator: {
    id: 'fancy',
    custom: true,
    label: 'Write something to dress up',
    placeholder: 'A name, a title, a short line',
    max: 120,
    controls: [
      {
        type: 'chips',
        key: 'letters',
        label: 'Letters',
        options: [
          ['Bold cursive', 'bold'],
          ['Light cursive', 'cursive'],
          ['Bold capitals', 'mix'],
          ['Gothic', 'bf'],
          ['Italic', 'bi'],
          ['Outline', 'ds'],
        ],
      },
      {
        type: 'chips',
        key: 'frame',
        label: 'Frame',
        options: [
          ['None', 'none'],
          ['Swirl', 'swirl'],
          ['Hearts', 'hearts'],
          ['Leaves', 'leaves'],
          ['Stars', 'stars'],
          ['Corners', 'corner'],
          ['Wings', 'wings'],
          ['Waves', 'waves'],
          ['Petals', 'petals'],
          ['Arrows', 'arrows'],
        ],
      },
      {
        type: 'chips',
        key: 'divider',
        label: 'Between words',
        options: [
          ['Space', 'space'],
          ['♡', '♡'],
          ['✧', '✧'],
          ['·', '·'],
          ['❀', '❀'],
          ['～', '～'],
        ],
      },
      {
        type: 'chips',
        key: 'shower',
        label: 'Rows above and below',
        options: [
          ['None', 'none'],
          ['✦', '✦'],
          ['♡', '♡'],
          ['❀', '❀'],
          ['☾', '☾'],
        ],
      },
      {
        type: 'chips',
        key: 'line',
        label: 'Line through the letters',
        options: [
          ['None', 'none'],
          ['Underline', 'underline'],
          ['Dots below', 'dots'],
          ['Crossed out', 'strike'],
        ],
      },
    ],
    buttons: [],
    start: {
      text: 'midnight garden',
      letters: 'bold',
      frame: 'swirl',
      divider: 'space',
      shower: 'none',
      line: 'none',
    },
  },
  sections: [
    {
      heading: 'What is fancy cursive text?',
      text: [
        'Fancy cursive text is [script made of Unicode characters](/blog/how-cursive-text-works/) with symbols placed around it. The letters are one part. The frame, the divider and any line under them are separate characters that travel with the text when you copy it.',
        'Because each part is a character, each one uses up room in a bio or a name.',
      ],
      visual: {
        kind: 'builder',
        cue: 'Switch the parts and watch the count',
        text: 'moon child',
        uni: 'bold',
        start: [1, 1, 0],
        groups: [
          {
            label: 'Letters',
            options: [
              { label: 'Light', uni: 'cursive' },
              { label: 'Bold', uni: 'bold' },
              { label: 'Gothic', uni: 'bf' },
            ],
          },
          {
            label: 'Ends',
            options: [
              { label: 'Bare' },
              { label: 'Stars', left: '✧ ', right: ' ✧' },
              { label: 'Swirl', left: '꧁ ', right: ' ꧂' },
            ],
          },
          {
            label: 'Middle',
            options: [{ label: 'Space' }, { label: 'Heart', join: '♡' }, { label: 'Dot', join: '·' }],
          },
        ],
      },
    },
    {
      heading: 'Symbols that sit well with cursive',
      text: [
        'Script is thin and rounded, so light, rounded symbols match it. Solid blocks and heavy arrows pull the eye away from the words.',
        'Older symbols also travel better. Hearts and stars have been in Unicode for a long time, so most devices can draw them. For hearts and bows on coloured lettering, try the [cute cursive generator](/cute-cursive-font-generator/).',
      ],
      visual: {
        kind: 'pick',
        cue: 'Compare four families of symbol',
        items: [
          {
            label: 'Hearts',
            lines: [
              { text: '♡ ', uni: 'none', size: 30 },
              { text: 'soft launch', uni: 'bold', size: 40 },
              { text: '♡ ♥ ❥', uni: 'none', size: 30 },
            ],
            title: 'Open hearts match the line.',
            note: 'The outlined ♡ has the same weight as light cursive.',
            verdict: 'yes',
          },
          {
            label: 'Stars',
            lines: [
              { text: 'night sky', uni: 'cursive', size: 42 },
              { text: '✧ ✦ ⋆ ☆', uni: 'none', size: 30 },
            ],
            title: 'Four-point stars.',
            note: 'Small enough to act as punctuation around a name.',
            verdict: 'yes',
          },
          {
            label: 'Swirls',
            lines: [
              { text: 'queen bee', uni: 'bold', size: 40 },
              { text: '꧁ ꧂ ༺ ༻', uni: 'none', size: 30 },
            ],
            title: 'Large and showy.',
            note: 'These come from Javanese and Tibetan writing. Some phones have no drawing for them and show boxes.',
            verdict: 'maybe',
          },
          {
            label: 'Blocks',
            lines: [
              { text: 'too loud', uni: 'bold', size: 40 },
              { text: '█ ▓ ▶ ■', uni: 'none', size: 30 },
            ],
            title: 'They outweigh the letters.',
            note: 'The symbols become the message, and the script disappears.',
            verdict: 'no',
          },
        ],
      },
    },
    {
      heading: 'Cool text or too much?',
      text: [
        'Decoration works while the words are still read first. A quick test: look away, look back, and see whether you notice the name or the symbols. When the words are enough alone, [copy and paste plain cursive](/cursive-font-copy-and-paste/).',
      ],
      visual: {
        kind: 'spot',
        cue: 'Judge five examples',
        ask: 'Can you read it at a glance?',
        options: ['Reads well', 'Too busy'],
        rounds: [
          {
            sample: { text: '♡ 𝓛𝓾𝓷𝓪 ♡', size: 50, uni: 'none' },
            answer: 0,
            why: 'One symbol at each end, and a short name in bold.',
          },
          {
            sample: { text: '꧁✧♡𝓛̶𝓾̶𝓷̶𝓪̶♡✧꧂', size: 42, uni: 'none' },
            answer: 1,
            why: 'Three kinds of symbol and a line through the letters. The name comes last.',
          },
          {
            sample: { text: '𝓼𝓵𝓸𝔀 · 𝓶𝓸𝓻𝓷𝓲𝓷𝓰𝓼', size: 42, uni: 'none' },
            answer: 0,
            why: 'A single dot does the work of a divider.',
          },
          {
            sample: { text: '𝔰𝓵𝕠𝔀 𝖒𝓸𝕣𝔫𝓲𝕟𝖌𝓼', size: 42, uni: 'none' },
            answer: 1,
            why: 'Four alphabets in two words. Keep to one style, or use a second only for capitals.',
          },
          {
            sample: { text: '❧ 𝓽𝓱𝓮 𝓰𝓪𝓻𝓭𝓮𝓷 ☙', size: 42, uni: 'none' },
            answer: 0,
            why: 'A matching pair of leaves turns the line into a small title.',
          },
        ],
      },
    },
    {
      heading: 'Which fancy style suits you?',
      text: [
        'Three choices are enough to narrow it down. Set the same parts in the tool above, then change one at a time. If you need a picture instead of pasted text, [beautiful cursive fonts](/beautiful-cursive-font-generator/) save as images.',
      ],
      visual: {
        kind: 'quiz',
        cue: 'Pick one answer in each row',
        questions: [
          {
            ask: 'Where will it go?',
            options: [
              { label: 'A bio', points: [2, 1, 0] },
              { label: 'A game name', points: [0, 0, 3] },
              { label: 'A caption or title', points: [1, 2, 0] },
            ],
          },
          {
            ask: 'What mood?',
            options: [
              { label: 'Soft', points: [2, 1, 0] },
              { label: 'Calm', points: [0, 3, 0] },
              { label: 'Dramatic', points: [0, 0, 3] },
            ],
          },
          {
            ask: 'How long is it?',
            options: [
              { label: 'One or two words', points: [1, 0, 1] },
              { label: 'A whole line', points: [0, 2, 0] },
            ],
          },
        ],
        results: [
          {
            title: 'Bold cursive with hearts.',
            text: 'Frame: Hearts. Divider: Space. Short, sweet and widely supported.',
            sample: { text: '♡ 𝓼𝓸𝓯𝓽 𝓱𝓸𝓾𝓻𝓼 ♡', uni: 'none', size: 38 },
          },
          {
            title: 'Light cursive with a dot.',
            text: 'Frame: None. Divider: a dot. It stays readable across a whole line.',
            sample: { text: '𝓼𝓵𝓸𝔀 · 𝓺𝓾𝓲𝓮𝓽 · 𝓴𝓲𝓷𝓭', uni: 'none', size: 36 },
          },
          {
            title: 'Gothic with a swirl.',
            text: 'Frame: Swirl. Letters: Gothic. Test it in the game first, because some names allow only plain letters.',
            sample: { text: '꧁ 𝕹𝖎𝖌𝖍𝖙 𝕽𝖆𝖛𝖊𝖓 ꧂', uni: 'none', size: 38 },
          },
        ],
      },
    },
  ],
  questionsTitle: 'Fancy text questions',
  questions: [
    {
      question: 'How do I make fancy cursive text with symbols?',
      answer:
        'Type your words, choose a frame and a divider, then press Copy fancy text. Press Shuffle if you want ideas first.',
    },
    {
      question: 'Why does one symbol show as a box?',
      answer:
        'The device you are reading on has no drawing for that character. Swirls are the usual cause. Hearts, stars and dots are safer.',
    },
    {
      question: 'Can I use fancy text as a username?',
      answer:
        'Display names often allow it. Usernames and handles usually accept only plain letters, numbers and a few signs, so check the app before you plan around it.',
    },
    {
      question: 'Is it a real font?',
      answer:
        'No. These are separate Unicode characters, not a typeface you install. That is why the style stays when you paste it.',
    },
    {
      question: 'Does a crossed-out style count as extra characters?',
      answer:
        'Yes. Underlines, dots and strike-through add one hidden character for each letter, so the text can reach a limit twice as fast.',
    },
  ],
};
