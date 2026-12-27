import type { Tool } from './types';

export const instagram: Tool = {
  path: 'instagram-cursive-font-generator',
  group: 'social',
  menu: 'Cursive Fonts for Instagram',
  h1: 'Instagram Cursive Font Generator',
  title: 'Instagram Cursive Font Generator: Bio and Captions',
  description:
    'Write your Instagram bio, caption or story in cursive and see it in place, with a live character count for each. Includes a Facebook intro preview.',
  intro: 'Cursive fonts for Instagram bios, captions and stories, previewed in place with a live count.',
  short: 'Bio, caption and story previews with live character counts',
  related: ['cursive-fonts-for-tiktok', 'cursive-fonts-for-facebook', 'cursive-font-copy-and-paste'],
  generator: {
    id: 'instagram',
    custom: true,
    label: 'Write your bio',
    placeholder: 'What you do, where you are, what to do next',
    max: 300,
    long: false,
    controls: [],
    buttons: [],
    start: {
      text: 'Small-batch candles\nPoured in Bristol\nShop opens Fridays',
      bio: 'Small-batch candles\nPoured in Bristol\nShop opens Fridays',
      name: 'Amelia Hart',
      handle: 'ameliahart',
      caption:
        'Slow mornings, warm hands\nThe new autumn candles are ready, and each one was poured on a rainy Tuesday with the radio on. Which scent should come back next year? Tell me below. #candles #handmade',
      story: 'New candles\nthis Friday',
      view: 'profile',
      style: 'bold',
      which: 'line',
      ground: 'rose',
      font: 'Great Vibes',
    },
  },
  sections: [
    {
      heading: 'How do I put cursive in my Instagram bio?',
      text: [
        'Instagram has no font setting for a bio. You write the text here, copy it, and paste it into the app as you would any other words. If a friend sees squares, read [why cursive text shows as boxes](/blog/why-cursive-text-shows-as-boxes/).',
      ],
      visual: {
        kind: 'steps',
        cue: 'Follow the steps on a phone',
        frame: 'phone',
        steps: [
          {
            title: 'Write the bio here',
            text: 'Turn the first line cursive and leave the rest plain, so people can still find you by what you do.',
            scene: [
              { kind: 'field', text: 'slow mornings', uni: 'bold', on: true, size: 24 },
              { kind: 'field', text: 'Candles from Bristol' },
            ],
          },
          {
            title: 'Press Copy bio',
            text: 'The count turns red if you go over the limit.',
            scene: [
              { kind: 'row', text: 'slow mornings', uni: 'bold', on: true, size: 24 },
              { kind: 'button', text: 'Copy bio' },
              { kind: 'toast', text: 'Bio copied' },
            ],
          },
          {
            title: 'Open Edit profile',
            text: 'In the app, go to your profile and choose Edit profile, then Bio.',
            scene: [
              { kind: 'note', text: 'Edit profile' },
              { kind: 'field', text: 'Name' },
              { kind: 'field', text: 'Username' },
              { kind: 'field', text: 'Bio', on: true },
            ],
          },
          {
            title: 'Paste and save',
            text: 'Look at your profile from another phone, to be sure it shows there too.',
            scene: [
              { kind: 'note', text: 'Bio' },
              { kind: 'field', text: 'slow mornings', uni: 'bold', on: true, size: 24 },
              { kind: 'button', text: 'Done' },
            ],
          },
        ],
      },
    },
    {
      heading: 'How many characters fit?',
      text: [
        'An Instagram bio holds [150 characters](https://bitly.com/blog/instagram-character-limit/) and a caption 2,200, of which about the first 125 show before the fold. Cursive letters count towards the same limit. For a quick start, copy one of these [20 cursive bio ideas](/blog/cursive-instagram-bio-ideas/).',
        'X gives emoji and [other special characters](https://docs.x.com/fundamentals/counting-characters) a weight of two, so a cursive post there runs out twice as fast.',
      ],
      visual: {
        kind: 'analyse',
        cue: 'Type a line and compare the limits',
        mode: 'limits',
        text: 'Slow mornings and warm hands',
        uni: 'bold',
        limits: [
          { place: 'TikTok bio', max: 80 },
          { place: 'Facebook bio', max: 101 },
          { place: 'Instagram caption before the fold', max: 125 },
          { place: 'Instagram bio', max: 150 },
          { place: 'X post', max: 280, double: true },
        ],
      },
    },
    {
      heading: 'Bio, caption, story or username?',
      text: [
        'Each part of a profile has its own rules. The safest pattern is one cursive line near something plain that says the same thing. TikTok has its own limits, listed under [cursive fonts for TikTok](/cursive-fonts-for-tiktok/). For text on a picture, use the [Pinterest title maker](/cursive-fonts-for-pinterest/).',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose a part of the profile',
        layout: 'rail',
        items: [
          {
            label: 'Bio',
            lines: [{ text: 'slow mornings', uni: 'bold', size: 40 }],
            title: 'One line.',
            note: 'Put it first and keep your job, town and link plain.',
            verdict: 'yes',
          },
          {
            label: 'Name',
            lines: [{ text: 'Amelia', uni: 'bold', size: 46 }],
            title: 'It looks lovely, and it has a cost.',
            note: 'Search may not match a cursive name. Keep one plain keyword beside it.',
            verdict: 'maybe',
          },
          {
            label: 'Caption',
            lines: [{ text: 'autumn is here', uni: 'bold', size: 38 }],
            title: 'As a title.',
            note: 'Use it for the first few words, before the fold.',
            verdict: 'yes',
          },
          {
            label: 'Story',
            lines: [{ text: 'New in', font: 'Great Vibes', size: 92 }],
            title: 'Use an image instead.',
            note: 'The story maker above draws real script fonts, which paste as a picture.',
            verdict: 'yes',
          },
          {
            label: 'Username',
            lines: [{ text: '@ameliahart', uni: 'none', size: 38 }],
            title: 'Plain letters only.',
            note: 'Handles take ordinary letters, numbers, full stops and underscores.',
            verdict: 'no',
          },
        ],
      },
    },
    {
      heading: 'Cursive text on Facebook',
      text: [
        'The same letters paste into a Facebook bio, post or comment. A personal bio holds about 101 characters, so there is room for one line.',
        'For whole posts and a check of your profile name, use [Cursive Fonts for Facebook](/cursive-fonts-for-facebook/).',
      ],
      visual: {
        kind: 'compare',
        cue: 'Drag to compare a mixed intro with an all-cursive one',
        a: {
          label: 'One cursive line',
          text: '𝓢𝓶𝓪𝓵𝓵-𝓫𝓪𝓽𝓬𝓱 𝓬𝓪𝓷𝓭𝓵𝓮𝓼\nBristol. Open Fridays.',
          uni: 'none',
          size: 27,
          ground: '#ffffff',
          ink: '#22080f',
        },
        b: {
          label: 'Everything cursive',
          text: 'Small-batch candles\nBristol. Open Fridays.',
          uni: 'bold',
          size: 27,
          ground: '#f3e8e8',
          ink: '#22080f',
        },
        note: 'With one cursive line, the town and opening day can be read at a glance, searched for and read aloud.',
      },
    },
  ],
  questionsTitle: 'Instagram questions',
  questions: [
    {
      question: 'Does Instagram allow cursive fonts?',
      answer:
        'It allows the characters. They are part of Unicode, like emoji, so no app or permission is needed. Instagram can change what it accepts, so check your profile after saving.',
    },
    {
      question: 'Why does Instagram say my bio is too long?',
      answer:
        'Some software counts each cursive letter as two. If the app refuses a bio that looks short enough here, turn only the first word cursive.',
    },
    {
      question: 'Will cursive in my name hurt search?',
      answer:
        'It can. Search looks for ordinary letters, so a cursive name may not match what people type. Keep your main keyword plain.',
    },
    {
      question: 'Can I use cursive hashtags?',
      answer: 'Leave them plain. This tool skips anything that begins with # or @, and web addresses too.',
    },
    {
      question: 'What size is the story image?',
      answer:
        '1080 × 1920 pixels, the full-screen story shape. The words stay in the middle, clear of the buttons at the top and bottom.',
    },
  ],
};
