import type { Tool } from './types';

export const reddit: Tool = {
  path: 'cursive-fonts-for-reddit',
  group: 'social',
  h1: 'Cursive Fonts for Reddit',
  title: 'Cursive Fonts for Reddit: Comments, Flair, Profile',
  description:
    'Mix cursive with Reddit bold, spoilers and superscript, preview the comment in a thread, and fit your title, flair, display name and About text.',
  intro: 'Write a comment with cursive, spoilers and bold, and see it in a thread before you post.',
  short: 'Comment editor with spoilers, plus title, profile and flair checks',
  related: ['cursive-fonts-for-discord', 'cursive-fonts-for-facebook', 'cursive-font-copy-and-paste'],
  generator: {
    id: 'reddit',
    custom: true,
    label: 'Write your comment',
    placeholder: 'Write a comment, then select the words to change',
    max: 10000,
    long: true,
    views: {
      key: 'view',
      options: [
        ['Comment', 'comment'],
        ['Title', 'title'],
        ['Profile', 'about'],
        ['Flair', 'flair'],
      ],
    },
    controls: [
      {
        type: 'chips',
        key: 'style',
        label: 'Cursive style',
        when: 'view:about,flair',
        options: [
          ['Bold cursive', 'bold'],
          ['Light cursive', 'cursive'],
          ['Small capitals', 'sc'],
          ['Plain', 'none'],
        ],
      },
      {
        type: 'chips',
        key: 'ends',
        label: 'Around the flair',
        when: 'view:flair',
        options: [
          ['None', '|'],
          ['✧ ✧', '✧ | ✧'],
          ['❀', '❀ |'],
          ['☕', '| ☕'],
          ['「 」', '「|」'],
          ['⋆˚ ˚⋆', '⋆˚ | ˚⋆'],
        ],
      },
    ],
    buttons: [],
    start: {
      text: '𝓛𝓸𝓷𝓰 𝓽𝓲𝓶𝓮 𝓵𝓾𝓻𝓴𝓮𝓻, first comment.\nThe **second book** is better than the first.\n\n>!The lighthouse keeper did it.!<\n\nAnyone else ~~cry~~ get dust in their eye at the end?',
      comment:
        '𝓛𝓸𝓷𝓰 𝓽𝓲𝓶𝓮 𝓵𝓾𝓻𝓴𝓮𝓻, first comment.\nThe **second book** is better than the first.\n\n>!The lighthouse keeper did it.!<\n\nAnyone else ~~cry~~ get dust in their eye at the end?',
      title: '𝓣𝓱𝓮 𝓼𝓮𝓬𝓸𝓷𝓭 𝓫𝓸𝓸𝓴 is better than the first, and here is why',
      about: 'slow reader, fast typist\nMostly here for the book recommendations.',
      flair: 'Team Lighthouse',
      name: 'Amelia Reads',
      handle: 'amelia_reads',
      view: 'comment',
      style: 'bold',
      ends: '✧ | ✧',
      breaks: true,
    },
  },
  sections: [
    {
      heading: 'Where does cursive work on Reddit?',
      text: [
        'Reddit has no font setting, so cursive arrives as [pasted Unicode letters](/cursive-font-copy-and-paste/). Your profile is the friendliest place for them. [Titles and usernames](https://www.teleprompter.com/tools/reddit-font-generator) are the worst.',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose a part of Reddit',
        layout: 'rail',
        items: [
          {
            label: 'Display name',
            lines: [{ text: 'Amelia Reads', uni: 'bold', size: 40 }],
            title: 'Yes, up to 30.',
            note: 'It appears on your profile page. In threads people see your plain username.',
            verdict: 'yes',
          },
          {
            label: 'User flair',
            lines: [{ text: '✧ Team Lighthouse ✧', uni: 'bold', size: 30 }],
            title: 'If the subreddit lets you.',
            note: 'Moderators decide who can write their own flair and what may be in it.',
            verdict: 'maybe',
          },
          {
            label: 'Comment',
            lines: [{ text: 'thank you, all', uni: 'bold', size: 38 }],
            title: 'A few words at most.',
            note: 'A greeting or a sign-off is charming. A whole paragraph tends to be scrolled past.',
            verdict: 'maybe',
          },
          {
            label: 'Post title',
            lines: [{ text: 'My first quilt', uni: 'none', size: 38 }],
            title: 'Keep it plain.',
            note: 'Some subreddits remove titles with special letters automatically, and search cannot match them.',
            verdict: 'no',
          },
          {
            label: 'Username',
            lines: [{ text: 'u/amelia_reads', uni: 'none', size: 34 }],
            title: 'Plain only, and permanent.',
            note: 'Letters, numbers, hyphens and underscores, from 3 to 20 characters.',
            verdict: 'no',
          },
        ],
      },
    },
    {
      heading: 'Can cursive go inside spoilers and bold?',
      text: [
        'Yes. Reddit reads the symbols around the words and leaves the letters alone, so you can hide a cursive word behind a [spoiler tag](https://www.online-tech-tips.com/reddit-flair-spoiler-tags-formatting-guide/).',
        'The symbols work in the Markdown editor. In the ordinary editor they may show as typed, so switch to Markdown before you paste. Other apps use other symbols, as the page on [WhatsApp formatting](/cursive-fonts-for-whatsapp/) shows.',
      ],
      visual: {
        kind: 'builder',
        cue: 'Put a line of Reddit Markdown together',
        text: 'worth the wait',
        uni: 'bold',
        start: [1, 1],
        groups: [
          {
            label: 'Letters',
            options: [
              { label: 'Plain', uni: 'none' },
              { label: 'Bold cursive', uni: 'bold' },
              { label: 'Light cursive', uni: 'cursive' },
            ],
          },
          {
            label: 'Formatting',
            options: [
              { label: 'None' },
              { label: 'Spoiler', left: '>!', right: '!<' },
              { label: 'Bold', left: '**', right: '**' },
              { label: 'Strike', left: '~~', right: '~~' },
              { label: 'Raised', left: '^(', right: ')' },
            ],
          },
        ],
      },
    },
    {
      heading: 'How long can flair, titles and comments be?',
      text: [
        'The usual figures are [64 characters for flair, 200 for About, 300 for a title and 10,000 for a comment](https://typecount.com/blog/reddit-post-character-limit). Phones may cut a long title, so the first few words matter most.',
      ],
      visual: {
        kind: 'analyse',
        cue: 'Type a line and see where it fits',
        mode: 'limits',
        text: 'Mostly here for the books',
        uni: 'bold',
        limits: [
          { place: 'Display name', max: 30 },
          { place: 'User flair', max: 64 },
          { place: 'About text', max: 200 },
          { place: 'Post title', max: 300 },
        ],
      },
    },
    {
      heading: 'Will a subreddit accept it?',
      text: [
        'Every subreddit has its own rules, and many use a bot to enforce them. Read the sidebar first, because the answer for a craft group can be the opposite of the answer for a news one. On a [Discord server](/cursive-fonts-for-discord/) that you run, the choice is yours.',
      ],
      visual: {
        kind: 'spot',
        cue: 'Judge five posts like a moderator',
        ask: 'Would a strict subreddit leave this up?',
        options: ['Probably fine', 'Risky'],
        rounds: [
          {
            sample: { text: 'My first finished quilt', uni: 'none', size: 38 },
            answer: 0,
            why: 'Plain words that say what the post is. Search can find it too.',
          },
          {
            sample: { text: 'My first finished quilt', uni: 'bold', size: 36 },
            answer: 1,
            why: 'A styled title is the classic target for a filter, because spam often looks like this.',
          },
          {
            sample: { text: 'Great pattern! 𝓽𝓱𝓪𝓷𝓴 𝔂𝓸𝓾', uni: 'none', size: 36 },
            answer: 0,
            why: 'Two cursive words at the end of a normal comment rarely bother anyone.',
          },
          {
            sample: { text: 'please read the whole pattern before you cut', uni: 'cursive', size: 25 },
            answer: 1,
            why: 'Advice in cursive is hard to read and a screen reader may skip it.',
          },
          {
            sample: { text: 'Is this beech or oak?', uni: 'none', size: 38 },
            answer: 0,
            why: 'A question works best when everybody can read it at once.',
          },
        ],
      },
    },
  ],
  questionsTitle: 'Reddit font questions',
  questions: [
    {
      question: 'Why did my line breaks disappear on Reddit?',
      answer:
        'In Markdown, a single new line is joined to the line before it. Leave Keep my line breaks on, and the copied comment gets two spaces at the end of each line, which Reddit reads as a break.',
    },
    {
      question: 'Why do I see >! !< instead of a hidden spoiler?',
      answer:
        'The comment was pasted into the ordinary editor. Switch to the Markdown editor and paste again. Leave no space just inside the marks, because some versions of Reddit then show them as text.',
    },
    {
      question: 'Can I change my Reddit username to cursive?',
      answer:
        'No. A username takes plain letters, numbers, hyphens and underscores, and it stays the same for good. The display name on your profile can be cursive and can be changed.',
    },
    {
      question: 'How do I add cursive user flair?',
      answer:
        'Open the subreddit, look for the user flair option in its menu, and choose to edit it. If there is no text box, the moderators have not allowed custom flair there.',
    },
    {
      question: 'Do people on Reddit mind fancy text?',
      answer:
        'Many do, mostly because long stretches are tiring to read. The meter above shows how much of your comment is cursive, so you can keep it to a touch.',
    },
  ],
};
