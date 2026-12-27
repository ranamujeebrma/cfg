import type { Tool } from './types';

export const copyPaste: Tool = {
  path: 'cursive-font-copy-and-paste',
  group: 'style',
  menu: 'Cursive Copy and Paste',
  h1: 'Cursive Font Copy and Paste',
  title: 'Cursive Font Copy and Paste: One-Tap Cursive Text',
  description:
    'Turn text into cursive and copy it with one tap. Choose which words change, see whether it fits your bio or post, and check that it pasted correctly.',
  intro: 'Tap the words you want in cursive, copy the line and check that it pasted correctly.',
  short: 'Choose which words turn cursive, then copy and test the paste',
  related: [
    'instagram-cursive-font-generator',
    'fancy-cursive-font-generator',
    'cursive-handwriting-font-generator',
  ],
  generator: {
    id: 'copypaste',
    custom: true,
    label: 'Type or paste your text',
    placeholder: 'Your words here',
    max: 500,
    controls: [
      {
        type: 'chips',
        key: 'style',
        label: 'Style',
        options: [
          ['Bold cursive', 'bold'],
          ['Light cursive', 'cursive'],
          ['Bold capitals', 'mix'],
          ['Spaced', 'spaced'],
          ['Italic', 'bi'],
        ],
      },
      {
        type: 'chips',
        key: 'place',
        label: 'Where is it going?',
        options: [
          ['Instagram bio', 'igbio'],
          ['Instagram caption', 'igcaption'],
          ['TikTok bio', 'tiktok'],
          ['X post', 'x'],
          ['WhatsApp about', 'whatsapp'],
          ['Facebook bio', 'facebook'],
        ],
      },
    ],
    buttons: [],
    start: { text: 'Hand-poured candles by Amelia #smallshop', style: 'bold', place: 'igbio', plain: '8' },
  },
  sections: [
    {
      heading: 'What do you copy when you copy a cursive font?',
      text: [
        'A font changes how letters are drawn, and it stays behind when you copy the text. What you copy here is different: each letter is swapped for [a separate Unicode character](/blog/how-cursive-text-works/) that already looks like script.',
        'That is why the style survives in a bio or a chat, where you cannot choose a font. To copy one letter at a time, open the [cursive alphabet from A to Z](/blog/cursive-alphabet-copy-and-paste/).',
      ],
      visual: {
        kind: 'swap',
        cue: 'Tap a letter to see which character replaces it',
        text: 'Hello you',
        uni: 'bold',
      },
    },
    {
      heading: 'How to copy and paste cursive text',
      text: [
        'The steps are the same on a phone and on a computer. Bold cursive is the best first choice, because more devices can show it than the light style. If you still see squares, read [why cursive text shows as boxes](/blog/why-cursive-text-shows-as-boxes/).',
      ],
      visual: {
        kind: 'steps',
        cue: 'Walk through it on a phone',
        frame: 'phone',
        steps: [
          {
            title: 'Type your words',
            text: 'Write them in the box at the top of this page. Up to 500 characters.',
            scene: [
              { kind: 'note', text: 'Type or paste your text' },
              { kind: 'field', text: 'coffee first', on: true },
            ],
          },
          {
            title: 'Tap the words to change',
            text: 'Words you leave plain stay easy to search and to read aloud.',
            scene: [
              { kind: 'field', text: 'coffee first' },
              { kind: 'row', text: 'coffee', uni: 'bold', on: true, size: 24 },
              { kind: 'row', text: 'first', size: 20 },
            ],
          },
          {
            title: 'Press Copy',
            text: 'A short message confirms that the text is on your clipboard.',
            scene: [
              { kind: 'row', text: 'coffee', uni: 'bold', on: true, size: 24 },
              { kind: 'button', text: 'Copy text' },
              { kind: 'toast', text: 'Text copied' },
            ],
          },
          {
            title: 'Paste it in the app',
            text: 'Press and hold in the bio, caption or message box, then choose Paste. On a computer, press Ctrl+V or ⌘V.',
            scene: [
              { kind: 'note', text: 'Edit profile' },
              { kind: 'field', text: '𝓬𝓸𝓯𝓯𝓮𝓮 first ☕', on: true },
              { kind: 'button', text: 'Save' },
            ],
          },
        ],
      },
    },
    {
      heading: 'Where does cursive text paste correctly?',
      text: [
        'Any box that accepts emoji will usually accept these letters too. Trouble starts in fields that check what you type, such as usernames and email addresses. The limits differ between [Instagram](/instagram-cursive-font-generator/), [WhatsApp](/cursive-fonts-for-whatsapp/), [Discord](/cursive-fonts-for-discord/) and [Reddit](/cursive-fonts-for-reddit/), so each has its own page.',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose a place',
        layout: 'rail',
        items: [
          {
            label: 'Bios and captions',
            lines: [{ text: 'slow mornings', uni: 'bold', size: 40 }],
            title: 'Instagram, TikTok, Facebook.',
            note: 'Use it for a name or first line, and keep links and hashtags plain.',
            verdict: 'yes',
          },
          {
            label: 'Chats',
            lines: [{ text: 'good night', uni: 'bold', size: 40 }],
            title: 'WhatsApp, Discord, Telegram.',
            note: 'It shows for people whose phone has the letters. Older ones may see boxes.',
            verdict: 'yes',
          },
          {
            label: 'Documents',
            lines: [{ text: 'Dear Ms Hart', font: 'Alex Brush', size: 60 }],
            title: 'Word, Google Docs, Canva.',
            note: 'It pastes, but a real script font is better there. Your text stays searchable and spellcheck still works.',
            verdict: 'maybe',
          },
          {
            label: 'Email subjects',
            lines: [{ text: 'You are invited', uni: 'bold', size: 36 }],
            title: 'Shows in many inboxes.',
            note: 'Unusual characters can look like spam to a reader or a filter. Send yourself one first.',
            verdict: 'maybe',
          },
          {
            label: 'Usernames',
            lines: [{ text: '@amelia', uni: 'none', size: 40 }],
            title: 'Handles, logins, email addresses.',
            note: 'These accept plain letters only. Cursive will be refused.',
            verdict: 'no',
          },
        ],
      },
    },
    {
      heading: 'How do I turn cursive back into plain text?',
      text: [
        'Paste any cursive or fancy text below and read the plain version. This helps when you want to search for a name someone wrote in script, or fix a document that a screen reader cannot follow.',
      ],
      visual: {
        kind: 'analyse',
        cue: 'Replace the sample with text you found',
        mode: 'clean',
        text: 'Hello Amelia',
        uni: 'bold',
        label: 'Cursive or fancy text',
      },
    },
  ],
  questionsTitle: 'Copy and paste questions',
  questions: [
    {
      question: 'How do I copy cursive text on an iPhone or Android phone?',
      answer:
        'Press Copy text on this page, open the app, press and hold in the text box and choose Paste. You do not need to install a font or a keyboard.',
    },
    {
      question: 'Why did my text turn back into plain letters?',
      answer:
        'Some apps simplify unusual characters when you save. Paste the result into the test box on this page and it will tell you if that happened. An image is the way round it.',
    },
    {
      question: 'Why do I see squares or question marks?',
      answer:
        'Squares mean the device has no drawing for those letters. Question marks mean the app did not store them. Bold cursive has the best chance in both cases.',
    },
    {
      question: 'Can I copy cursive letters one at a time?',
      answer:
        'Yes. Open the Alphabet tab in the tool on the home page and tap a letter to copy just that one.',
    },
    {
      question: 'Will a cursive hashtag work?',
      answer:
        'Keep hashtags plain. An app that treats the cursive letters as different characters will not group your post with the ordinary hashtag. The “Keep links and tags plain” button does this for you.',
    },
  ],
};
