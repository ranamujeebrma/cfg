import type { Tool } from './types';

export const pubg: Tool = {
  path: 'cursive-fonts-for-pubg',
  group: 'game',
  menu: 'Cursive Fonts for PUBG',
  h1: 'Cursive Fonts for PUBG and BGMI',
  title: 'Cursive Fonts for PUBG and BGMI: Stylish Names',
  description:
    'Build a stylish PUBG Mobile or BGMI name with a clan tag, cursive letters and symbols like 乡 么 ツ 〆, and keep it inside the 14-character limit.',
  intro:
    'Join a clan tag, a name and symbols like 乡\u00a0么\u00a0ツ\u00a0〆 without going over 14 characters.',
  short: 'Clan tag and name builder that stays inside 14 characters',
  related: ['cursive-fonts-for-free-fire', 'gangster-cursive-font-generator', 'fancy-cursive-font-generator'],
  generator: {
    id: 'pubg',
    custom: true,
    label: 'Write your player name',
    placeholder: 'Short names leave room for a tag',
    max: 20,
    controls: [
      {
        type: 'chips',
        key: 'frame',
        label: 'Symbols',
        options: [
          ['None', '|'],
          ['乡', '乡|'],
          ['么', '么|'],
          ['〆', '〆|'],
          ['ツ', '|ツ'],
          ['亗', '亗|'],
          ['彡 彡', '彡|彡'],
          ['乂 乂', '乂|乂'],
          ['꧁ ꧂', '꧁|꧂'],
        ],
      },
      {
        type: 'chips',
        key: 'join',
        label: 'Between tag and name',
        options: [
          ['Nothing', ''],
          ['×', '×'],
          ['•', '•'],
          ['丨', '丨'],
          ['〤', '〤'],
        ],
      },
      {
        type: 'chips',
        key: 'style',
        label: 'Name letters',
        options: [
          ['Bold cursive', 'bold'],
          ['Light cursive', 'cursive'],
          ['Bold gothic', 'bf'],
          ['Plain', 'none'],
        ],
      },
      {
        type: 'chips',
        key: 'tagstyle',
        label: 'Tag letters',
        options: [
          ['Clean bold', 'sb'],
          ['Bold cursive', 'bold'],
          ['Small capitals', 'sc'],
          ['Plain', 'none'],
        ],
      },
    ],
    buttons: [],
    start: { text: 'Reaper', tag: 'NVX', join: '×', frame: '|ツ', style: 'bold', tagstyle: 'sb' },
  },
  sections: [
    {
      heading: 'How long can a PUBG Mobile name be?',
      text: [
        'A nickname holds [4 to 14 characters](https://critfeed.com/how-to-change-name-in-pubg-mobile/). Each symbol takes one place, and so does each cursive letter.',
        'Changing your name later needs a rename card, so count before you confirm. Free Fire names are shorter, as [cursive fonts for Free Fire](/cursive-fonts-for-free-fire/) explains.',
      ],
      visual: {
        kind: 'analyse',
        cue: 'Type a name and see if it fits',
        mode: 'limits',
        text: 'NVX×Reaperツ',
        uni: 'none',
        limits: [
          { place: 'Free Fire nickname', max: 12 },
          { place: 'PUBG Mobile or BGMI name', max: 14 },
          { place: 'Roblox display name', max: 20 },
        ],
      },
    },
    {
      heading: 'What do 乡, 么, ツ and 〆 mean?',
      text: [
        'They are real characters from Chinese and Japanese. Players use them for their shape, but it helps to know what you are wearing. For frames and hearts, use the [fancy cursive generator](/fancy-cursive-font-generator/).',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose a symbol',
        items: [
          {
            label: '乡',
            lines: [
              { text: '乡', uni: 'none', size: 92 },
              { text: 'Reaper', uni: 'bold', size: 26 },
            ],
            title: 'Village, or home town.',
            note: 'A Chinese character. Its three strokes look like claw marks, which is why it sits in front of a name.',
          },
          {
            label: '么',
            lines: [
              { text: '么', uni: 'none', size: 92 },
              { text: 'Reaper', uni: 'bold', size: 26 },
            ],
            title: 'A question word in Chinese.',
            note: 'It is part of the word for “what”. In names it stands in for a capital A or a sharp emblem.',
          },
          {
            label: 'ツ',
            lines: [
              { text: 'ツ', uni: 'none', size: 92 },
              { text: 'Reaper', uni: 'bold', size: 26 },
            ],
            title: 'The Japanese sound “tsu”.',
            note: 'It looks like a tilted smile, so it usually ends a name.',
          },
          {
            label: '〆',
            lines: [
              { text: '〆', uni: 'none', size: 92 },
              { text: 'Reaper', uni: 'bold', size: 26 },
            ],
            title: 'A mark for “closed”.',
            note: 'Japanese writers use it for deadlines and sealed envelopes. It reads as a blade in front of a name.',
          },
        ],
      },
    },
    {
      heading: 'A tag, a name and one symbol',
      text: [
        'Fourteen places go quickly. A three-letter tag, a joiner and a symbol use five, which leaves nine letters for your name.',
      ],
      visual: {
        kind: 'builder',
        cue: 'Fill the fourteen places',
        text: 'Reaper',
        uni: 'bold',
        start: [1, 1, 1],
        groups: [
          {
            label: 'Tag',
            options: [{ label: 'None' }, { label: 'NVX×', left: 'NVX×' }, { label: 'TX丨', left: 'TX丨' }],
          },
          {
            label: 'Letters',
            options: [
              { label: 'Light', uni: 'cursive' },
              { label: 'Bold', uni: 'bold' },
              { label: 'Gothic', uni: 'bf' },
            ],
          },
          {
            label: 'End',
            options: [{ label: 'None' }, { label: 'ツ', right: 'ツ' }, { label: '乂', right: '乂' }],
          },
        ],
      },
    },
    {
      heading: 'Can teammates read and call your name?',
      text: [
        'In a match your name is read in half a second, often in the kill feed. Friends also have to say it aloud and find it in a search.',
      ],
      visual: {
        kind: 'compare',
        cue: 'Drag between a clear name and a crowded one',
        a: {
          label: 'Clear',
          text: '𝓡𝓮𝓪𝓹𝓮𝓻ツ',
          uni: 'none',
          size: 48,
          ground: '#2a2417',
          ink: '#ffd467',
        },
        b: {
          label: 'Crowded',
          text: '乂彡么𝓡𝓹𝓻〆彡乂',
          uni: 'none',
          size: 40,
          ground: '#3b1a1a',
          ink: '#ffd467',
        },
        note: 'Both fit in 14 places. Only the first can be called out by somebody who has never seen it.',
      },
    },
  ],
  questionsTitle: 'PUBG and BGMI name questions',
  questions: [
    {
      question: 'How do I put a cursive name into PUBG Mobile?',
      answer:
        'Copy the name here and paste it into the name field when you create the character or use a rename card. The game tells you at once if it does not accept a character.',
    },
    {
      question: 'Will every symbol work in the game?',
      answer:
        'No list from the publisher says which ones do, and updates can change it. Paste the name and look at it in the field before you spend a rename card.',
    },
    {
      question: 'Do BGMI and PUBG Mobile have the same limit?',
      answer:
        'Guides give 14 characters for both. They are separate apps with separate accounts, so a name taken in one can be free in the other.',
    },
    {
      question: 'What does the Shorten button do?',
      answer:
        'It drops vowels from the end of the name until everything fits, because a name such as Reapr is still easy to recognise.',
    },
    {
      question: 'How can friends find me if my name has symbols?',
      answer:
        'Give them your player ID, which is a plain number. They can also copy the name if you send it in a chat.',
    },
  ],
};
