import { colours, design } from './card-controls';
import type { Tool } from './types';

export const invitation: Tool = {
  path: 'invitation-card-generator',
  group: 'card',
  menu: 'Invitation Card',
  h1: 'Invitation Card Generator',
  title: 'Invitation Card Generator with Calendar File, Free',
  description:
    'Make a party invitation in cursive with the date, time and place. Save it to print or as a phone story, with a calendar file your guests can add. Free.',
  intro: 'A card to print, a story for phones and a calendar file for your guests.',
  short: 'Card, phone story and calendar file for any event',
  parent: 'card-generator',
  related: ['birthday-card-generator', 'wedding-card-generator', 'card-generator'],
  generator: {
    id: 'invitation',
    label: 'What is the event?',
    placeholder: 'Dinner at ours',
    max: 60,
    fonts: [
      ['Italianno', 'Elegant'],
      ['Great Vibes', 'Elegant'],
      ['Parisienne', 'Elegant'],
      ['Yellowtail', 'Party'],
      ['Pacifico', 'Party'],
      ['Lobster', 'Party'],
      ['Satisfy', 'Relaxed'],
      ['Dancing Script', 'Relaxed'],
      ['Caveat', 'Relaxed'],
    ],
    controls: [
      { type: 'text', key: 'start', label: 'Date and time', max: 16, input: 'datetime-local' },
      { type: 'report', name: 'event' },
      { type: 'range', key: 'hours', label: 'Lasts', min: 1, max: 12 },
      { type: 'text', key: 'place', label: 'Place', max: 120, rows: 2 },
      { type: 'text', key: 'host', label: 'Host', max: 60 },
      { type: 'text', key: 'lead', label: 'Line above', max: 60 },
      { type: 'text', key: 'note', label: 'Extra line, such as the dress code', max: 70 },
      { type: 'text', key: 'reply', label: 'How to reply', max: 80 },
      design(['Gold corners', 'deco'], ['Confetti', 'confetti'], ['Balloons', 'balloons'], ['Vines', 'vines'], ['Fine line', 'frame'], ['Arch', 'arch']),
      colours,
      {
        type: 'chips',
        key: 'shape',
        label: 'Shape',
        options: [
          ['Portrait', 'tall'],
          ['Phone story', 'story'],
          ['Square', 'square'],
          ['Landscape', 'wide'],
        ],
      },
    ],
    buttons: [
      { act: 'save', label: 'Download card', main: true },
      { act: 'calendar', label: 'Calendar file' },
      { act: 'reset', label: 'Reset' },
    ],
    start: {
      text: 'Dinner at ours',
      font: 'Italianno',
      kind: 'All',
      lead: 'You are warmly invited',
      host: 'Leila & Marco',
      start: '2027-05-14T19:00',
      hours: 4,
      place: '12 Willow Road',
      note: 'Bring only yourself',
      reply: 'Please reply by Monday',
      design: 'deco',
      hue: 'Wine',
      shape: 'tall',
    },
  },
  sections: [
    {
      heading: 'What every invitation needs',
      text: [
        'Guests look for five things: what, when, where, who is hosting and how to answer. Leave one out and your phone will ring.',
        'The weekday is added from the date, so “Friday 14 May” can never turn out to be a Thursday.',
      ],
      visual: {
        kind: 'pick',
        cue: 'Choose a line to see why it is there',
        layout: 'rail',
        items: [
          { label: 'What', ground: '#3d0618', ink: '#f7d9d5', lines: [{ text: 'Dinner at ours', font: 'Italianno', size: 68 }], title: 'The event, in script.', note: 'The only line that should be large and decorative.' },
          { label: 'When', ground: '#3d0618', ink: '#f7d9d5', lines: [{ text: 'Friday, 14 May 2027\n7 pm', css: 'font:500 26px/1.5 "Cormorant Garamond",serif;text-align:center' }], title: 'Day, date and time.', note: 'Always in plain letters. Script digits are easy to misread.' },
          { label: 'Where', ground: '#3d0618', ink: '#f7d9d5', lines: [{ text: '12 Willow Road', css: 'font:500 28px/1.5 "Cormorant Garamond",serif' }], title: 'The full address.', note: 'It also goes in the calendar file, so guests can open it in their maps app.' },
          { label: 'Reply', ground: '#3d0618', ink: '#f7d9d5', lines: [{ text: 'PLEASE REPLY BY MONDAY', css: 'font:500 17px/1.5 "Cormorant Garamond",serif;letter-spacing:.16em' }], title: 'How to answer, and by when.', note: 'Give a date. “RSVP” alone is easy to forget.' },
        ],
      },
    },
    {
      heading: 'Invitation ideas for any party',
      text: [
        'The design tells guests what to wear and how loud it will be. Balloons and gold corners make different promises.',
        'For the birthday itself, the [birthday card generator](/birthday-card-generator/) makes the card to go with the present. A wedding has [a set of its own](/wedding-card-generator/).',
      ],
      visual: {
        kind: 'cards',
        cue: 'Choose an event',
        items: [
          { label: 'Children’s party', top: 'You are invited', main: 'Zara\nturns six', msg: 'Saturday at 3 pm\n24 Maple Street\nCake, games and a treasure hunt', sign: 'Reply to Mum', font: 'Lobster', design: 'balloons', hue: 'Sunny', title: 'Children’s party.', note: 'Say when it ends as well. Parents need to know.' },
          { label: 'Housewarming', top: 'Come and see', main: 'Our new\nhome', msg: 'Sunday from 2 pm\n8 Orchard Lane', sign: 'Shoes off, please', font: 'Satisfy', design: 'vines', hue: 'Sage', title: 'Housewarming.', note: '“From 2 pm” tells guests that they can drop in.' },
          { label: 'Evening', top: 'An evening of', main: 'Music\n& wine', msg: 'Friday, 7 pm\nThe Old Library', sign: 'Dress up a little', font: 'Italianno', design: 'deco', hue: 'Emerald', title: 'Evening party.', note: 'Gold on green looks formal without a dress code.' },
          { label: 'Baby shower', top: 'Please join us for a', main: 'Baby\nshower', msg: 'In honour of Hannah\nSunday at 2 pm', sign: 'Lunch will be served', font: 'Dancing Script', design: 'arch', hue: 'Lilac', title: 'Baby shower.', note: 'If you do not know the colour theme, lilac suits everyone.' },
        ],
      },
    },
    {
      heading: 'Send an invitation guests cannot forget',
      text: [
        'A picture is easy to lose in a chat. The calendar file puts the event in the guest’s own calendar, with the place and your notes.',
        'Send both together: the card for the mood, the file for the memory.',
      ],
      visual: {
        kind: 'steps',
        cue: 'What your guest sees',
        frame: 'phone',
        steps: [
          { title: 'The card arrives', text: 'Send the phone story shape. It fills the screen.', scene: [{ kind: 'bubble', text: 'Dinner at ours', font: 'Italianno', size: 40, on: true }] },
          { title: 'So does the file', text: 'Attach invitation.ics to an email, or send it as a document in a chat.', scene: [{ kind: 'bubble', text: 'Dinner at ours', font: 'Italianno', size: 30 }, { kind: 'row', text: 'invitation.ics', button: 'Open', on: true }] },
          { title: 'One tap adds it', text: 'Apple Calendar, Google Calendar and Outlook all read this kind of file. Google Calendar imports it on a computer.', scene: [{ kind: 'row', text: 'Dinner at ours', on: true }, { kind: 'row', text: 'Fri 14 May, 7 pm' }, { kind: 'button', text: 'Add to calendar' }] },
          { title: 'Nobody asks again', text: 'The time, the address and your extra line are all in the entry.', scene: [{ kind: 'toast', text: 'Event added' }] },
        ],
      },
    },
    {
      heading: 'Keep the script for the title',
      text: [
        'An address in cursive looks lovely and sends guests to the wrong house. Set one line in script and the rest in a plain serif, as the card does.',
        'More on this in [how to choose a cursive font](/blog/choosing-a-cursive-font/).',
      ],
      visual: {
        kind: 'compare',
        cue: 'Drag to compare the two addresses',
        a: { label: 'All in script', text: '117 Willow Road, 7 pm', font: 'Italianno', size: 48, ground: '#3d0618', ink: '#f7d9d5' },
        b: { label: 'Plain serif', text: '117 Willow Road, 7 pm', css: 'font-family:"Cormorant Garamond",serif;font-weight:500;', size: 36, ground: '#fffaf0', ink: '#3a2b26' },
        note: 'In script, a 1 and a 7 can look alike. In the serif, nobody has to guess.',
      },
    },
  ],
  questionsTitle: 'Invitation card questions',
  questions: [
    { question: 'What is the calendar file?', answer: 'An .ics file, a standard format for events. Opened on a phone or computer, it offers to add your event to the calendar.' },
    { question: 'Which time zone does the file use?', answer: 'None. The event is saved in local time, so 7 pm stays 7 pm. If guests join online from other countries, write the time zone in the extra line.' },
    { question: 'What size is the phone story?', answer: '1080 × 1920 on the page, saved at one and a half times that size. It suits Instagram, WhatsApp and Facebook stories.' },
    { question: 'Can I print the invitation?', answer: 'Yes. Portrait and landscape cards print at 5 × 7 inches, and the square one at 6 × 6 inches.' },
    { question: 'How early should I send invitations?', answer: 'Two to three weeks is usual for a dinner or a birthday, and six to eight weeks for a wedding.' },
  ],
};
