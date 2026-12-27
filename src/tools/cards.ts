import type { Tool } from './types';

export const cards: Tool = {
  path: 'card-generator',
  group: 'card',
  menu: 'All Cards',
  h1: 'Cursive Card Generator',
  title: 'Cursive Card Generator: 27 Free Cards to Edit',
  description:
    'Make a card in cursive for any occasion. Pick one of 27 designs, change every word, font and colour, and download it free, ready to print at 5 × 7 inches.',
  intro: 'Pick an occasion, change every word and download the card. No sign-up.',
  short: '27 editable cards for every occasion',
  related: ['birthday-card-generator', 'invitation-card-generator', 'thank-you-card-generator'],
  generator: { id: 'cards', label: '', placeholder: '', max: 0, controls: [], buttons: [], start: {} },
  sections: [
    {
      heading: 'Which card do you need?',
      text: [
        'Nine occasions have a generator of their own, with a feature the general card maker lacks. The [birthday card](/birthday-card-generator/) counts candles, the [wedding card](/wedding-card-generator/) makes a matching set, and the [anniversary card](/anniversary-card-generator/) works out the years.',
        'There are also separate tools for [New Year](/new-year-card-generator/), [Eid](/eid-card-generator/), [Christmas](/christmas-card-generator/), [Valentine’s Day](/valentine-card-generator/), [thank you notes](/thank-you-card-generator/) and [invitations](/invitation-card-generator/). Everything else is in the card maker above.',
      ],
      visual: {
        kind: 'quiz',
        cue: 'Answer two questions to find your card',
        questions: [
          {
            ask: 'What is the card for?',
            options: [
              { label: 'A person’s day', points: [3, 0, 0, 0] },
              { label: 'A couple', points: [0, 3, 0, 0] },
              { label: 'A festival', points: [0, 0, 3, 0] },
              { label: 'An event I host', points: [0, 0, 0, 3] },
            ],
          },
          {
            ask: 'What matters most?',
            options: [
              { label: 'The message', points: [1, 1, 1, 0] },
              { label: 'Date and place', points: [0, 1, 0, 2] },
              { label: 'Many people get one', points: [0, 0, 2, 1] },
            ],
          },
        ],
        results: [
          {
            title: 'Birthday card.',
            text: 'Set the age and the cake gets that many candles.',
            sample: { text: 'Happy birthday', font: 'Pacifico', size: 58 },
            link: ['Open the birthday card generator', '/birthday-card-generator/'],
          },
          {
            title: 'Wedding card.',
            text: 'Type the details once and get four matching pieces.',
            sample: { text: 'Clara & James', font: 'Pinyon Script', size: 66 },
            link: ['Open the wedding card generator', '/wedding-card-generator/'],
          },
          {
            title: 'New Year card.',
            text: 'Paste a list of names and get one card for each.',
            sample: { text: 'Happy new year', font: 'Yellowtail', size: 60 },
            link: ['Open the New Year card generator', '/new-year-card-generator/'],
          },
          {
            title: 'Invitation card.',
            text: 'It comes with a calendar file for your guests.',
            sample: { text: 'You are invited', font: 'Italianno', size: 72 },
            link: ['Open the invitation card generator', '/invitation-card-generator/'],
          },
        ],
      },
    },
    {
      heading: 'Cards for family days and new arrivals',
      text: [
        'Open a card straight at its occasion: [Mother’s Day](/card-generator/#mothers-day), [Father’s Day](/card-generator/#fathers-day), [new baby](/card-generator/#new-baby), [baby shower](/card-generator/#baby-shower) or [birthday party](/card-generator/#birthday-party).',
        'Each one starts with finished wording, so you can change a single name and be done.',
      ],
      visual: {
        kind: 'cards',
        cue: 'Choose a card to see it finished',
        items: [
          {
            label: 'Mother’s Day',
            top: 'For the best mum',
            main: 'Happy\nMother’s Day',
            msg: 'Thank you for every lift, every lunch and every late-night talk.',
            sign: 'Love, Ella',
            font: 'Great Vibes',
            design: 'blooms',
            hue: 'White',
            title: 'Flowers on white.',
            note: 'Great Vibes keeps long words such as “Mother’s” easy to read.',
          },
          {
            label: 'New baby',
            top: 'Hello, little one',
            main: 'Welcome,\nbaby Noah',
            msg: 'So much love for the three of you.',
            sign: 'Auntie Jo',
            font: 'Sacramento',
            design: 'balloons',
            hue: 'Sky',
            title: 'Balloons and a light script.',
            note: 'A thin font suits a short, gentle message.',
          },
          {
            label: 'Father’s Day',
            top: 'For the best dad',
            main: 'Happy\nFather’s Day',
            msg: 'Thanks for the lifts, the jokes and the good advice.',
            sign: 'Your biggest fan',
            font: 'Kaushan Script',
            design: 'deco',
            hue: 'Navy',
            title: 'Gold lines on navy.',
            note: 'A brush script looks bold without flowers.',
          },
        ],
      },
    },
    {
      heading: 'What to write in a difficult card',
      text: [
        'Short is kind. For [sympathy](/card-generator/#sympathy) and [get well](/card-generator/#get-well-soon) cards, two plain sentences are enough, and nobody minds if they are not original.',
        'Choose a line below and it goes on the card you have open above.',
      ],
      visual: {
        kind: 'lines',
        cue: 'Choose a line for your card',
        sets: [
          {
            label: 'Sympathy',
            lines: [
              'We are so sorry for your loss, and we are thinking of you all.',
              'There are no right words, only love. We are here whenever you need us.',
              'Your mother was kind to everyone she met. She will be missed.',
            ],
          },
          {
            label: 'Get well',
            lines: [
              'Rest up and take all the time you need. We will be here.',
              'Sending you good soup, good films and a quick recovery.',
              'Everyone misses you. Come back when you are ready, and not before.',
            ],
          },
          {
            label: 'Farewell',
            lines: [
              'This place will not be the same without you. Go and do wonderful things.',
              'Thank you for the laughs, the help and the good coffee.',
              'We will miss you, but we cannot wait to hear what you do next.',
            ],
          },
          {
            label: 'Well done',
            lines: [
              'All that hard work paid off. So proud of you.',
              'You earned every bit of this. Enjoy the moment.',
              'We knew you could do it. Now go and celebrate.',
            ],
          },
        ],
      },
    },
    {
      heading: 'How to print a card at home',
      text: [
        'Portrait and landscape cards are 1500 × 2100 pixels, which is exactly 5 × 7 inches at 300 dots per inch. The square card prints at 6 × 6 inches.',
        'To choose lettering that survives a home printer, read [how to choose a cursive font](/blog/choosing-a-cursive-font/).',
      ],
      visual: {
        kind: 'steps',
        cue: 'From download to envelope',
        frame: 'sheet',
        steps: [
          {
            title: 'Download the PNG',
            text: 'Use the download button. The file is much sharper than a screenshot.',
            scene: [
              { kind: 'sheet', text: 'Happy birthday', font: 'Pacifico', size: 40, on: true },
              { kind: 'button', text: 'Download card' },
            ],
          },
          {
            title: 'Set the paper size',
            text: 'Choose 5 × 7 inches, or 13 × 18 cm, and heavy matte paper. Plain paper lets thin strokes spread.',
            scene: [
              { kind: 'row', text: 'Paper size', button: '5 × 7 in' },
              { kind: 'row', text: 'Paper type', button: 'Matte', on: true },
            ],
          },
          {
            title: 'Print at full size',
            text: 'Pick “Actual size” or 100%. “Fit to page” adds a white border.',
            scene: [
              { kind: 'row', text: 'Scale', button: '100%', on: true },
              { kind: 'button', text: 'Print' },
            ],
          },
          {
            title: 'Let the ink dry',
            text: 'Dark cards use a lot of ink. Give them a few minutes before they go in an envelope.',
            scene: [{ kind: 'sheet', text: 'With love', font: 'Great Vibes', size: 46, on: true }],
          },
        ],
      },
    },
  ],
  questionsTitle: 'Card generator questions',
  questions: [
    {
      question: 'Is the card generator free?',
      answer: 'Yes. Every design, font and download is free, with no account and no watermark.',
    },
    {
      question: 'Which occasions are included?',
      answer:
        'There are 27, from weddings, birthdays, Eid, Diwali, Easter and Christmas to new homes, graduations, farewells and sympathy.',
    },
    {
      question: 'Are my cards saved?',
      answer:
        'Your edits stay in this browser, on this device. They are not sent anywhere, so they will not appear on your other devices.',
    },
    {
      question: 'Can I send the card on WhatsApp?',
      answer:
        'Yes. Download the image and send it like a photo. Sending it as a document keeps the full quality.',
    },
    {
      question: 'Can I add a photo?',
      answer: 'Not in this card maker. The Christmas card generator has a window for your own photo.',
    },
  ],
};
