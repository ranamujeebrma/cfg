import { colours, design, message, shape, sign } from './card-controls';
import type { Tool } from './types';

export const eid: Tool = {
  path: 'eid-card-generator',
  group: 'card',
  menu: 'Eid Card',
  h1: 'Eid Card Generator',
  title: 'Eid Card Generator: Eid Mubarak in Arabic and Cursive',
  description:
    'Make an Eid Mubarak card with your name. Choose Arabic, Urdu, Turkish, Indonesian, Malay or English, add the Hijri year and lanterns, and download it free.',
  intro: 'Greetings in Arabic, Urdu and four more languages, with your name in cursive.',
  short: 'Eid and Ramadan greetings in six languages',
  parent: 'card-generator',
  related: ['card-generator', 'new-year-card-generator', 'cursive-calligraphy-font-generator'],
  generator: {
    id: 'eid',
    label: 'Who is it for? (leave empty for everyone)',
    placeholder: 'Uncle Yusuf',
    max: 40,
    views: {
      key: 'feast',
      options: [
        ['Eid al-Fitr', 'fitr'],
        ['Eid al-Adha', 'adha'],
        ['Ramadan', 'ramadan'],
      ],
    },
    fonts: [
      ['Alex Brush', 'Elegant'],
      ['Great Vibes', 'Elegant'],
      ['Allura', 'Elegant'],
      ['Parisienne', 'Clear'],
      ['Dancing Script', 'Clear'],
      ['Satisfy', 'Clear'],
      ['Kaushan Script', 'Bold'],
      ['Lobster', 'Bold'],
    ],
    controls: [
      {
        type: 'chips',
        key: 'tongue',
        label: 'Greeting in',
        options: [
          ['Arabic', 'ar'],
          ['Urdu', 'ur'],
          ['Turkish', 'tr'],
          ['Indonesian', 'id'],
          ['Malay', 'ms'],
          ['English', 'en'],
        ],
      },
      {
        type: 'chips',
        key: 'hand',
        label: 'Arabic lettering',
        when: 'tongue:ar,ur',
        options: [
          ['Ruqaa', 'Aref Ruqaa'],
          ['Naskh', 'Amiri'],
          ['Nastaliq', 'Noto Nastaliq Urdu'],
        ],
      },
      { type: 'switch', key: 'english', label: 'Add the greeting in cursive' },
      { type: 'switch', key: 'hijri', label: 'Add the Hijri year' },
      { type: 'report', name: 'feast' },
      message(),
      sign('From'),
      design(['Lanterns', 'lanterns'], ['Arch', 'arch'], ['Gold corners', 'deco'], ['Vines', 'vines']),
      colours,
      shape,
    ],
    buttons: [
      { act: 'save', label: 'Download card', main: true },
      { act: 'reset', label: 'Reset' },
    ],
    start: {
      text: '',
      font: 'Alex Brush',
      kind: 'All',
      feast: 'fitr',
      tongue: 'ar',
      hand: 'Aref Ruqaa',
      english: true,
      hijri: true,
      msg: 'May this Eid bring peace, joy and blessings to you and your family.',
      sign: 'The Rahman family',
      design: 'lanterns',
      hue: 'Emerald',
      shape: 'tall',
    },
  },
  sections: [
    {
      heading: 'How to say Eid Mubarak in other languages',
      text: [
        '“Eid Mubarak” means “blessed festival”. The Arabic words are understood across the Muslim world, but many families have a greeting of their own.',
        'Choose the language your reader grew up with. It is a small change that people notice.',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose a language',
        layout: 'rail',
        items: [
          { label: 'Arabic', ground: '#0c3b32', ink: '#f2d993', lines: [{ text: 'عيد مبارك', font: 'Aref Ruqaa', size: 76 }], title: 'Eid Mubarak.', note: 'A common reply is “Allah yubarik feek”, may God bless you.' },
          { label: 'Urdu', ground: '#0c3b32', ink: '#f2d993', lines: [{ text: 'عید مبارک', font: 'Noto Nastaliq Urdu', size: 60, css: 'line-height:2.2;' }], title: 'Eid Mubarak.', note: 'The same words in the hanging Nastaliq style that Urdu readers expect.' },
          { label: 'Turkish', ground: '#0c3b32', ink: '#f2d993', lines: [{ text: 'Bayramınız\nmübarek olsun', font: 'Alex Brush', size: 58 }], title: 'May your holiday be blessed.', note: '“İyi bayramlar” is the everyday version.' },
          { label: 'Indonesian', ground: '#0c3b32', ink: '#f2d993', lines: [{ text: 'Selamat\nIdulfitri', font: 'Alex Brush', size: 64 }], title: 'Happy Eid al-Fitr.', note: 'Often followed by “mohon maaf lahir dan batin”, a request for forgiveness.' },
          { label: 'Malay', ground: '#0c3b32', ink: '#f2d993', lines: [{ text: 'Selamat\nHari Raya', font: 'Alex Brush', size: 64 }], title: 'Happy festival day.', note: 'The usual greeting in Malaysia, Brunei and Singapore.' },
        ],
      },
    },
    {
      heading: 'Eid wishes for family, friends and colleagues',
      text: [
        'A short prayer suits elders. A joke about sweets suits cousins. For colleagues who do not celebrate, keep to peace and good health.',
      ],
      visual: {
        kind: 'lines',
        cue: 'Choose who will read it',
        sets: [
          {
            label: 'Family',
            lines: [
              'May your home be full of light, your table full of guests and your heart at peace.',
              'Your prayers have carried us all year. Eid Mubarak, with all our love.',
              'We miss you at our table. May next Eid find us together.',
            ],
          },
          {
            label: 'Friends',
            lines: [
              'May your sweets be many and your visitors leave a few.',
              'Wishing you a day of good food, good people and new clothes that fit.',
              'So thankful for a friend like you this Eid.',
            ],
          },
          {
            label: 'Colleagues',
            lines: [
              'Wishing you and your family a peaceful and joyful Eid.',
              'Eid Mubarak from all of us. Enjoy your well-earned rest.',
              'May the day bring you health, happiness and time with loved ones.',
            ],
          },
          {
            label: 'Ramadan',
            lines: [
              'May your fasts be easy and your prayers be answered.',
              'Wishing you a month of patience, mercy and quiet evenings.',
              'May this Ramadan bring you closer to all that matters.',
            ],
          },
        ],
      },
    },
    {
      heading: 'Eid al-Fitr or Eid al-Adha?',
      text: [
        'Eid al-Fitr comes at the end of Ramadan, on the first of Shawwal. Eid al-Adha falls on the tenth of Dhu al-Hijjah, at the time of the Hajj.',
        'Both move about eleven days earlier each year in the Gregorian calendar. The tool shows the expected date, but local moon sighting decides the day.',
      ],
      visual: {
        kind: 'cards',
        cue: 'Choose the occasion',
        items: [
          { label: 'Eid al-Fitr', top: 'After a month of fasting', main: 'Eid\nMubarak', msg: 'May every prayer you made be answered.', sign: 'From our home to yours', font: 'Alex Brush', design: 'lanterns', hue: 'Emerald', title: 'Eid al-Fitr.', note: 'Lanterns and a crescent, for the new moon that ends the month.' },
          { label: 'Eid al-Adha', top: 'On this blessed day', main: 'Eid al-Adha\nMubarak', msg: 'May your sacrifice be accepted and your home be blessed.', sign: 'The Rahman family', font: 'Great Vibes', design: 'arch', hue: 'Wine', title: 'Eid al-Adha.', note: 'An arch in place of the Ramadan lanterns.' },
          { label: 'Ramadan', top: 'Wishing you a blessed month', main: 'Ramadan\nMubarak', msg: 'May your fasts be easy and your nights be peaceful.', sign: 'With warm wishes', font: 'Allura', design: 'lanterns', hue: 'Navy', title: 'Ramadan.', note: 'Night blue suits a card that is read at sunset.' },
        ],
      },
    },
    {
      heading: 'Ruqaa, Naskh and Nastaliq lettering',
      text: [
        'Arabic is always joined, so it is cursive by nature. The style of the lettering tells the reader where it comes from.',
        'For pointed pen scripts in the Latin alphabet, see the [cursive calligraphy generator](/cursive-calligraphy-font-generator/).',
      ],
      visual: {
        kind: 'pick',
        cue: 'The same greeting in three hands',
        tall: true,
        items: [
          { label: 'Ruqaa', ground: '#fffaf0', ink: '#0c3b32', lines: [{ text: 'عيد مبارك', font: 'Aref Ruqaa', size: 92 }], title: 'Ruqaa.', note: 'Short, thick strokes from everyday handwriting. Strong on a small card.' },
          { label: 'Naskh', ground: '#fffaf0', ink: '#0c3b32', lines: [{ text: 'عيد مبارك', font: 'Amiri', size: 92 }], title: 'Naskh.', note: 'The clear style of printed books. The easiest to read.' },
          { label: 'Nastaliq', ground: '#fffaf0', ink: '#0c3b32', lines: [{ text: 'عید مبارک', font: 'Noto Nastaliq Urdu', size: 72, css: 'line-height:2.2;' }], title: 'Nastaliq.', note: 'Words slope down from right to left. Used for Urdu and Persian poetry.' },
        ],
      },
    },
  ],
  questionsTitle: 'Eid card questions',
  questions: [
    { question: 'Can I add my name to an Eid Mubarak card?', answer: 'Yes. Type the reader’s name in the box at the top and your own in “From”. Both are drawn on the card.' },
    { question: 'How is the Eid date worked out?', answer: 'From the Umm al-Qura calendar, which is built into your browser. Your country may start a day earlier or later, depending on the moon sighting.' },
    { question: 'Can I turn off the Hijri year?', answer: 'Yes, with the switch in the settings. The same goes for the second greeting in cursive.' },
    { question: 'Is there a card for Ramadan?', answer: 'Yes. Choose Ramadan above the card and the greeting changes in all six languages.' },
    { question: 'Can I send the card on WhatsApp?', answer: 'Yes. Download it and send it as a photo. The portrait shape fills most of a phone screen.' },
  ],
};
