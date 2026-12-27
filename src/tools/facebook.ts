import type { Tool } from './types';

export const facebook: Tool = {
  path: 'cursive-fonts-for-facebook',
  group: 'social',
  h1: 'Cursive Fonts for Facebook',
  title: 'Cursive Fonts for Facebook: Posts, Bio and Names',
  description:
    'Give a Facebook post a cursive first line, see where the See more cut falls, fit a 101-character bio, and check a profile name against the name rules.',
  intro:
    'Make the first line of a post cursive, fit a 101-character bio, and check a name before you save it.',
  short: 'Post hooks, a 101-character bio and a profile name check',
  related: ['instagram-cursive-font-generator', 'cursive-fonts-for-whatsapp', 'cursive-font-copy-and-paste'],
  generator: {
    id: 'facebook',
    custom: true,
    label: 'Write your post',
    placeholder: 'Put your hook on the first line',
    max: 2000,
    long: true,
    views: {
      key: 'view',
      options: [
        ['Post', 'post'],
        ['Bio', 'bio'],
        ['Name check', 'person'],
      ],
    },
    controls: [
      {
        type: 'chips',
        key: 'style',
        label: 'First line in',
        when: 'view:post,bio',
        options: [
          ['Bold cursive', 'bold'],
          ['Light cursive', 'cursive'],
          ['Clean bold', 'sb'],
        ],
      },
      {
        type: 'chips',
        key: 'fold',
        label: 'Show the cut on',
        when: 'view:post',
        options: [
          ['Phone', 'phone'],
          ['Computer', 'desktop'],
        ],
      },
    ],
    buttons: [],
    start: {
      text: 'We have news\nAfter nine years of market stalls, the bakery is getting a real front door. We open on Mill Lane on the first Saturday in May, with coffee, warm bread and the lemon loaf that started it all. Come and say hello.',
      post: 'We have news\nAfter nine years of market stalls, the bakery is getting a real front door. We open on Mill Lane on the first Saturday in May, with coffee, warm bread and the lemon loaf that started it all. Come and say hello.',
      bio: 'Baker of small things\nBristol. Mum of two.',
      person: '𝓐𝓶𝓮𝓵𝓲𝓪 Hart',
      view: 'post',
      style: 'bold',
      fold: 'phone',
    },
  },
  sections: [
    {
      heading: 'Why only the first line?',
      text: [
        'A long post is folded behind a See more link, and [where the cut falls varies](https://lettercounter.org/blog/facebook-character-limit-guide/) by device and layout. The first line is the part that everyone sees.',
        'Cursive there works like a headline. A whole post in cursive is tiring to read, and the words cannot be searched.',
      ],
      visual: {
        kind: 'compare',
        cue: 'Drag between one cursive line and a whole post',
        a: {
          label: 'Hook only',
          text: '𝓦𝓮 𝓱𝓪𝓿𝓮 𝓷𝓮𝔀𝓼\nThe bakery opens on\nMill Lane in May.',
          uni: 'none',
          size: 29,
          ground: '#ffffff',
          ink: '#1c1719',
        },
        b: {
          label: 'All of it',
          text: 'We have news\nThe bakery opens on\nMill Lane in May.',
          uni: 'bold',
          size: 29,
          ground: '#f3e8e8',
          ink: '#1c1719',
        },
        note: 'On the hook-only side, the street and the month stay easy to spot.',
      },
    },
    {
      heading: 'Can I use a cursive name on Facebook?',
      text: [
        'On a personal profile, no. Facebook’s rules [turn down symbols, numbers and unusual capitals](https://www.tomsguide.com/how-to/how-to-change-your-name-on-facebook), and [cursive letters count as symbols](/blog/how-cursive-text-works/). A changed name also stays fixed for 60 days.',
      ],
      visual: {
        kind: 'spot',
        cue: 'Try five names',
        ask: 'Would Facebook accept this as a profile name?',
        options: ['Likely yes', 'Likely no'],
        rounds: [
          {
            sample: { text: 'Amelia Hart', uni: 'bold', size: 44 },
            answer: 1,
            why: 'The letters are mathematical symbols that look like script.',
          },
          {
            sample: { text: 'Amélie Hart', uni: 'none', size: 44 },
            answer: 0,
            why: 'An accent is part of ordinary spelling.',
          },
          {
            sample: { text: 'AmeLia HaRt', uni: 'none', size: 44 },
            answer: 1,
            why: 'Capitals inside a word are not allowed.',
          },
          {
            sample: { text: 'Amelia ♡ Hart', uni: 'none', size: 44 },
            answer: 1,
            why: 'A heart is a symbol.',
          },
          {
            sample: { text: 'Mia Hart-Lane', uni: 'none', size: 44 },
            answer: 0,
            why: 'A hyphen between two surnames is normal.',
          },
        ],
      },
    },
    {
      heading: 'A cursive bio in 101 characters',
      text: [
        'The bio under your name holds about 101 characters. That is one cursive phrase and one plain fact. The same line fits an [Instagram bio](/instagram-cursive-font-generator/), which holds 150.',
      ],
      visual: {
        kind: 'builder',
        cue: 'Build a short bio line',
        text: 'baker of small things',
        uni: 'bold',
        start: [0, 1, 0],
        groups: [
          {
            label: 'Letters',
            options: [
              { label: 'Bold cursive', uni: 'bold' },
              { label: 'Light cursive', uni: 'cursive' },
              { label: 'Clean bold', uni: 'sb' },
            ],
          },
          {
            label: 'Ends',
            options: [
              { label: 'None' },
              { label: '✧ ✧', left: '✧ ', right: ' ✧' },
              { label: '❀ ❀', left: '❀ ', right: ' ❀' },
            ],
          },
          {
            label: 'Finish with',
            options: [
              { label: 'Nothing' },
              { label: '· Bristol', right: ' · Bristol' },
              { label: '· est. 2016', right: ' · est. 2016' },
            ],
          },
        ],
      },
    },
    {
      heading: 'Profile, Page, group or event?',
      text: [
        'The letters paste into any text field, but each place has a different reader and a different risk. For a family group in a chat app, see [cursive fonts for WhatsApp](/cursive-fonts-for-whatsapp/).',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose where you are posting',
        layout: 'rail',
        items: [
          {
            label: 'Your profile',
            lines: [{ text: 'ten years ago today', uni: 'bold', size: 34 }],
            title: 'Good for a memory.',
            note: 'Friends already know you, so mood matters more than search.',
            verdict: 'yes',
          },
          {
            label: 'A Page',
            lines: [{ text: 'Open this Sunday', uni: 'bold', size: 36 }],
            title: 'First line only.',
            note: 'Customers search for your opening hours and address. Keep those plain.',
            verdict: 'yes',
          },
          {
            label: 'A group',
            lines: [{ text: 'Lost and found', uni: 'bold', size: 36 }],
            title: 'Check the group’s rules.',
            note: 'Some moderators remove posts in special letters, because spam often uses them.',
            verdict: 'maybe',
          },
          {
            label: 'An event',
            lines: [{ text: 'Summer Fair', uni: 'none', size: 38 }],
            title: 'Keep the event name plain.',
            note: 'Guests look for it in their calendar. Use the cursive in the description instead.',
            verdict: 'no',
          },
        ],
      },
    },
  ],
  questionsTitle: 'Facebook font questions',
  questions: [
    {
      question: 'How do I make text bold or cursive in a Facebook post?',
      answer:
        'An ordinary post has no font menu. Write it here, press Copy post, and paste it into Facebook. The first line arrives in cursive and the rest stays plain.',
    },
    {
      question: 'Is the See more cut exact?',
      answer:
        'No. It moves with the screen, the app version and whether there is a photo. The preview uses about 150 characters for a phone and 477 for a computer.',
    },
    {
      question: 'What happens if I use a fancy name anyway?',
      answer:
        'Facebook will probably refuse to save it, and it may ask you to confirm your real name. Use the name check tab to turn a styled name back into plain letters.',
    },
    {
      question: 'Do cursive letters work in comments and Messenger?',
      answer:
        'Yes. They are characters, so they paste into comments, replies and Messenger chats in the same way.',
    },
    {
      question: 'Will Facebook show my post to fewer people?',
      answer:
        'We have found no statement from Facebook that says so. What is certain is that cursive words are harder to search for and to translate automatically.',
    },
  ],
};
