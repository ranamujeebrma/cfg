import type { Tool } from './types';

export const tiktok: Tool = {
  path: 'cursive-fonts-for-tiktok',
  group: 'social',
  h1: 'Cursive Fonts for TikTok',
  title: 'Cursive Fonts for TikTok: Bio and Nickname Maker',
  description:
    'Write a TikTok bio and nickname in cursive, see both on a profile card with live counts, and find the characters that may turn into boxes on other phones.',
  intro: 'Fit a cursive line into 80 characters and catch the letters that could show as boxes.',
  short: 'Bio and nickname card with a check for characters that turn into boxes',
  related: ['instagram-cursive-font-generator', 'cute-cursive-font-generator', 'cursive-fonts-for-discord'],
  generator: {
    id: 'tiktok',
    custom: true,
    label: 'Write your TikTok bio',
    placeholder: 'What you post, and why to follow',
    max: 160,
    controls: [
      {
        type: 'chips',
        key: 'style',
        label: 'Cursive style',
        options: [
          ['Bold cursive', 'bold'],
          ['Light cursive', 'cursive'],
          ['Bold capitals', 'mix'],
          ['Underlined', 'under'],
        ],
      },
      {
        type: 'chips',
        key: 'which',
        label: 'What turns cursive',
        options: [
          ['First line', 'line'],
          ['First word', 'word'],
          ['Everything', 'all'],
        ],
      },
    ],
    buttons: [],
    start: {
      text: 'tiny kitchen, big dinners\nnew recipe every Sunday ✧',
      name: 'Amelia Cooks',
      handle: 'ameliacooks',
      style: 'bold',
      which: 'line',
    },
  },
  sections: [
    {
      heading: 'Why does fancy text turn into boxes on TikTok?',
      text: [
        'A box means the phone has [no drawing for that character](/blog/why-cursive-text-shows-as-boxes/). TikTok stores it correctly, but each viewer’s phone has to draw it, and older phones know fewer characters.',
        'The two cursive alphabets have been in Unicode since 2001, so most phones have them. The riskier parts are usually the decorations around them.',
      ],
      visual: {
        kind: 'spot',
        cue: 'Guess which ones are safe',
        ask: 'Likely to show, or likely to be a box?',
        options: ['Likely to show', 'Could be a box'],
        rounds: [
          {
            sample: { text: '𝓪𝓶𝓮𝓵𝓲𝓪', uni: 'none', size: 58 },
            answer: 0,
            why: 'Bold cursive is over twenty years old, and current phones include it.',
          },
          {
            sample: { text: '𓆩♡𓆪', uni: 'none', size: 58 },
            answer: 1,
            why: 'The wings are Egyptian hieroglyphs. Many devices have no font for them.',
          },
          {
            sample: { text: '✧ hello ✧', uni: 'none', size: 58 },
            answer: 0,
            why: 'These small stars come from an old set of printing symbols.',
          },
          {
            sample: { text: 'l̶o̶s̶t̶', uni: 'none', size: 58 },
            answer: 1,
            why: 'Each line is a separate mark laid over a letter. It rarely becomes a box, but it can drift out of place.',
          },
        ],
      },
    },
    {
      heading: 'How long can a TikTok bio and nickname be?',
      text: [
        'The usual figures are [80 characters for a bio and 30 for a nickname](https://replug.io/blog/tiktok-bio-character-limit). A few accounts report a longer bio, so trust the counter in your own app. An [Instagram bio](/instagram-cursive-font-generator/) has more room, with 150.',
      ],
      visual: {
        kind: 'analyse',
        cue: 'Type a line and see where it fits',
        mode: 'limits',
        text: 'tiny kitchen, big dinners',
        uni: 'bold',
        limits: [
          { place: 'TikTok username, plain letters only', max: 24 },
          { place: 'TikTok nickname', max: 30 },
          { place: 'TikTok bio', max: 80 },
        ],
      },
    },
    {
      heading: 'TikTok bio ideas for cursive',
      text: [
        'A bio has room for a hook and a fact. Put the hook in cursive, then say in plain letters what you post. Many of our [cursive bio ideas for Instagram](/blog/cursive-instagram-bio-ideas/) are short enough for TikTok too. Rounded lettering from the [cute cursive generator](/cute-cursive-font-generator/) suits a video cover.',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose the kind of account',
        layout: 'rail',
        items: [
          {
            label: 'Food',
            lines: [
              { text: 'tiny kitchen', uni: 'bold', size: 40 },
              { text: 'recipes every Sunday', uni: 'none', size: 20 },
            ],
            title: 'Say when you post.',
            note: 'A day of the week gives people a reason to come back.',
          },
          {
            label: 'Books',
            lines: [
              { text: 'one more chapter', uni: 'cursive', size: 36 },
              { text: 'fantasy and slow romance', uni: 'none', size: 20 },
            ],
            title: 'Name the shelf.',
            note: 'The plain line holds the words that readers look for.',
          },
          {
            label: 'Fitness',
            lines: [
              { text: 'stronger slowly', uni: 'bold', size: 40 },
              { text: 'beginner lifting at home', uni: 'none', size: 20 },
            ],
            title: 'Say who it is for.',
            note: 'Bold cursive suits an energetic account better than the light one.',
          },
          {
            label: 'Small shop',
            lines: [
              { text: 'made by hand', uni: 'bold', size: 40 },
              { text: 'orders open on Fridays', uni: 'none', size: 20 },
            ],
            title: 'Point to the link.',
            note: 'Finish with what to do next, in letters that everyone can read.',
          },
        ],
      },
    },
    {
      heading: 'Nickname, username or caption?',
      text: [
        'Only one of your two names can be cursive. The nickname accepts it, while the username after the @ is limited to letters, numbers, underscores and full stops.',
        'A nickname can be changed once every 7 days, so check it on the card above before you save.',
      ],
      visual: {
        kind: 'steps',
        cue: 'See what goes in each field',
        frame: 'phone',
        steps: [
          {
            title: 'Nickname: cursive is fine',
            text: 'Keep a readable word in it, because people search for names too.',
            scene: [
              { kind: 'note', text: 'Name' },
              { kind: 'field', text: 'Amelia Cooks', uni: 'bold', on: true, size: 24 },
            ],
          },
          {
            title: 'Username: plain letters',
            text: 'This is your address on TikTok, and cursive letters are not accepted.',
            scene: [
              { kind: 'note', text: 'Username' },
              { kind: 'field', text: 'ameliacooks', on: true },
            ],
          },
          {
            title: 'Bio: one cursive line',
            text: 'The second line stays plain, so the topic is clear at once.',
            scene: [
              { kind: 'note', text: 'Bio' },
              { kind: 'field', text: 'tiny kitchen, big dinners', uni: 'bold', on: true, size: 20 },
              { kind: 'field', text: 'new recipe every Sunday' },
            ],
          },
          {
            title: 'Caption: a few words',
            text: 'Keep hashtags and keywords plain. A cursive hashtag leads nowhere.',
            scene: [
              { kind: 'note', text: 'Caption' },
              { kind: 'field', text: 'Sunday soup', uni: 'bold', on: true, size: 22 },
              { kind: 'field', text: '#souprecipe #easydinner' },
            ],
          },
        ],
      },
    },
  ],
  questionsTitle: 'TikTok font questions',
  questions: [
    {
      question: 'How do I change the font in my TikTok bio?',
      answer:
        'TikTok has no font menu for the bio. Write it here, press Copy bio, open Edit profile in the app and paste it into the Bio field.',
    },
    {
      question: 'What does the box check look at?',
      answer:
        'It sorts each character by how old and how widely supported it is. It cannot see your followers’ phones, so treat it as a warning and not a promise.',
    },
    {
      question: 'Do cursive letters use up more of the 80 characters?',
      answer:
        'Each letter counts as one here. Underlined cursive uses two, because the line under each letter is a character of its own.',
    },
    {
      question: 'Can I put cursive text on a TikTok video?',
      answer:
        'You can paste it into the text tool, though the font you pick in the app may not apply to it. TikTok’s own handwriting style often looks better on screen.',
    },
    {
      question: 'Will a cursive nickname make me harder to find?',
      answer:
        'It might, because search looks for ordinary letters. Your username stays plain, so people who know it can still find you.',
    },
  ],
};
