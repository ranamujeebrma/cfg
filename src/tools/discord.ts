import type { Tool } from './types';

export const discord: Tool = {
  path: 'cursive-fonts-for-discord',
  group: 'social',
  h1: 'Cursive Fonts for Discord',
  title: 'Cursive Fonts for Discord: Channel Names, Nicknames',
  description:
    'Style a whole Discord channel list in cursive with dividers and icons, preview it in dark or light mode, and make a nickname or About me that fits.',
  intro: 'Paste your channel list, add dividers and icons, and preview the sidebar in dark or light.',
  short: 'Channel lists with dividers, nicknames and About me, in dark or light',
  related: ['cursive-fonts-for-reddit', 'cursive-fonts-for-roblox', 'fancy-cursive-font-generator'],
  generator: {
    id: 'discord',
    custom: true,
    label: 'Write your channels, one on each line',
    placeholder: 'welcome\nrules\nchat',
    max: 600,
    long: true,
    views: {
      key: 'view',
      options: [
        ['Channels', 'channels'],
        ['Nickname', 'nick'],
        ['About me', 'about'],
      ],
    },
    controls: [
      {
        type: 'chips',
        key: 'style',
        label: 'Letters',
        options: [
          ['Bold cursive', 'bold'],
          ['Light cursive', 'cursive'],
          ['Small capitals', 'sc'],
          ['Plain', 'none'],
        ],
      },
      {
        type: 'chips',
        key: 'divider',
        label: 'Divider',
        when: 'view:channels',
        options: [
          ['│ Line', 'pipe'],
          ['・ Dot', 'dot'],
          ['╭ Tree', 'tree'],
          ['None', 'none'],
        ],
      },
      {
        type: 'chips',
        key: 'icons',
        label: 'Icons',
        when: 'view:channels',
        options: [
          ['🌸 Cosy', 'cosy'],
          ['🎮 Gaming', 'gaming'],
          ['✧ Simple', 'plain'],
          ['None', 'none'],
        ],
      },
      {
        type: 'chips',
        key: 'theme',
        label: 'Preview in',
        options: [
          ['Dark', 'dark'],
          ['Light', 'light'],
        ],
      },
    ],
    buttons: [],
    start: {
      text: 'Lobby:\nwelcome\nrules\nintroductions\nCosy corner:\ngeneral chat\nmusic\nbook club',
      channels: 'Lobby:\nwelcome\nrules\nintroductions\nCosy corner:\ngeneral chat\nmusic\nbook club',
      nick: 'Amelia ☾',
      about: 'Night owl\nBooks, tea and very long playlists.\nUsually around after eight.',
      view: 'channels',
      style: 'bold',
      divider: 'pipe',
      icons: 'cosy',
      theme: 'dark',
    },
  },
  sections: [
    {
      heading: 'How do I use cursive in Discord channel names?',
      text: [
        'Open the channel’s settings, paste the finished name over the old one and save. You need permission to manage channels.',
        'Text channels turn spaces into hyphens and capitals into small letters, so the maker does that before it adds the cursive. Voice channels and categories keep both.',
      ],
      visual: {
        kind: 'steps',
        cue: 'Rename one channel',
        frame: 'phone',
        steps: [
          {
            title: 'Copy one name',
            text: 'Tap a channel in the preview above. Only that name is copied, without the # sign.',
            scene: [
              { kind: 'row', text: '🌸│welcome', uni: 'bold', on: true, size: 22 },
              { kind: 'toast', text: 'Channel name copied' },
            ],
          },
          {
            title: 'Open its settings',
            text: 'Use the cog beside the channel, then the Overview tab.',
            scene: [
              { kind: 'row', text: '# welcome', button: 'Edit' },
              { kind: 'row', text: '# rules' },
            ],
          },
          {
            title: 'Paste and save',
            text: 'Everyone in the server sees the new name at once.',
            scene: [
              { kind: 'note', text: 'Channel name' },
              { kind: 'field', text: '🌸│welcome', uni: 'bold', on: true, size: 22 },
              { kind: 'button', text: 'Save changes' },
            ],
          },
        ],
      },
    },
    {
      heading: 'Dividers that keep a sidebar tidy',
      text: [
        'A divider separates the icon from the word. Use the same one down the whole list and the names line up like a table. The [fancy cursive generator](/fancy-cursive-font-generator/) has more symbols to choose from.',
      ],
      visual: {
        kind: 'builder',
        cue: 'Put a channel name together',
        text: 'music room',
        uni: 'bold',
        start: [1, 0, 1],
        groups: [
          {
            label: 'Divider',
            options: [
              { label: '│', left: '│' },
              { label: '・', left: '・' },
              { label: '┊', left: '┊' },
              { label: 'None' },
            ],
          },
          {
            label: 'Icon',
            options: [{ label: '🎧', left: '🎧' }, { label: '✧', left: '✧' }, { label: 'None' }],
          },
          {
            label: 'Between words',
            options: [
              { label: 'Space', join: ' ' },
              { label: 'Hyphen', join: '-' },
              { label: 'Dot', join: '・' },
            ],
          },
        ],
      },
    },
    {
      heading: 'Where does Discord accept cursive?',
      text: [
        'Display names and nicknames hold [32 characters and take most Unicode](https://docs.discord.com/developers/resources/user). Your @username is the exception, with plain letters, numbers, full stops and underscores only. Reddit follows a similar pattern, explained in [cursive fonts for Reddit](/cursive-fonts-for-reddit/).',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose a place',
        layout: 'rail',
        items: [
          {
            label: 'Nickname',
            lines: [{ text: 'Amelia ☾', uni: 'bold', size: 44 }],
            title: 'Yes, up to 32.',
            note: 'You can have a different one in each server.',
            verdict: 'yes',
          },
          {
            label: 'Channel',
            lines: [{ text: '🌸│welcome', uni: 'bold', size: 38 }],
            title: 'Yes, and keep it short.',
            note: 'People type # to link a channel, which is harder when its name is cursive.',
            verdict: 'maybe',
          },
          {
            label: 'Role',
            lines: [{ text: '✧ Moderator', uni: 'bold', size: 38 }],
            title: 'Yes.',
            note: 'Give each role its own colour too, so it still stands out in a long member list.',
            verdict: 'yes',
          },
          {
            label: 'Status',
            lines: [{ text: 'reading, back soon', uni: 'cursive', size: 32 }],
            title: 'Yes.',
            note: 'A status is seen at a small size, where bold cursive reads better than light.',
            verdict: 'yes',
          },
          {
            label: '@username',
            lines: [{ text: '@ameliahart', uni: 'none', size: 36 }],
            title: 'Plain letters only.',
            note: 'Set the cursive version as your display name instead.',
            verdict: 'no',
          },
        ],
      },
    },
    {
      heading: 'What style suits your server?',
      text: [
        'The best lettering depends on who has to read it. A server for ten friends can be prettier than one for ten thousand strangers. Gaming servers can match their lettering to [Roblox](/cursive-fonts-for-roblox/) or [Minecraft](/cursive-fonts-for-minecraft/), which have rules of their own.',
      ],
      visual: {
        kind: 'quiz',
        cue: 'Three quick questions',
        questions: [
          {
            ask: 'How many members do you have?',
            options: [
              { label: 'A few friends', points: [2, 1, 0] },
              { label: 'Up to a thousand', points: [1, 2, 1] },
              { label: 'More than that', points: [0, 1, 2] },
            ],
          },
          {
            ask: 'Do people type channel names to find them?',
            options: [
              { label: 'Never', points: [2, 1, 0] },
              { label: 'Now and then', points: [0, 2, 1] },
              { label: 'All the time', points: [0, 0, 3] },
            ],
          },
          {
            ask: 'What is the mood?',
            options: [
              { label: 'Soft and cosy', points: [2, 1, 0] },
              { label: 'Friendly', points: [1, 2, 1] },
              { label: 'Organised', points: [0, 1, 2] },
            ],
          },
        ],
        results: [
          {
            title: 'Cursive all the way down',
            text: 'Use bold cursive with icons and the tree divider.',
            sample: { text: '╭・🌸welcome', uni: 'bold', size: 34 },
          },
          {
            title: 'Cursive categories, plain channels',
            text: 'Dress up the category titles only. The list looks designed and stays easy to search.',
            sample: { text: 'Cosy corner', uni: 'bold', size: 40 },
          },
          {
            title: 'Plain names with neat dividers',
            text: 'Choose Plain letters with the line divider, and keep cursive for the server’s banner or a role.',
            sample: { text: '📖│book-club', uni: 'none', size: 34 },
          },
        ],
      },
    },
  ],
  questionsTitle: 'Discord font questions',
  questions: [
    {
      question: 'Can I change the font of my Discord messages?',
      answer:
        'You can paste cursive letters into a message, or use Discord’s own bold, italic and code formatting. There is no setting that changes your typing font for other people.',
    },
    {
      question: 'Why did Discord change my channel name to small letters?',
      answer:
        'Text channels are always saved in small letters with hyphens for spaces. Categories and voice channels keep capitals.',
    },
    {
      question: 'Can people still mention me if my nickname is cursive?',
      answer: 'Yes. They can type @ and your plain username, or pick you from the list that opens.',
    },
    {
      question: 'Why does my name look different inside a game?',
      answer:
        'A game that shows Discord names uses its own fonts, and some cannot draw every character. A plain nickname is safer if you play with your Discord friends list open.',
    },
    {
      question: 'Will a bot understand a cursive channel name?',
      answer:
        'Bots that use the channel’s ID are not affected. A command that asks you to type the name needs the exact cursive characters, so copy them or choose the channel from the list.',
    },
  ],
};
