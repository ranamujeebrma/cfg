/** Wedding card generator: one set of details turned into four matching pieces. */
import {
  backdrop,
  daysTo,
  longDate,
  plural,
  readDate,
  saveFile,
  setWords,
  startCard,
  zip,
  type Part,
} from './card-kit';
import { report, words } from './kit';

type Settings = {
  text: string;
  font: string;
  kind: string;
  second: string;
  piece: string;
  wording: string;
  hosts: string;
  date: string;
  time: string;
  place: string;
  reply: string;
  design: string;
  hue: string;
  shape: string;
};

const pieces: [string, string][] = [
  ['invite', 'wedding invitation'],
  ['save', 'save the date'],
  ['reply', 'reply'],
  ['thanks', 'wedding thank you'],
];

const wired = startCard<Settings>({
  ending: 'wedding-card',
  thumbs: 'design',
  paint(x, W, H, h, s) {
    const area = backdrop(x, s.design, W, H, h);
    const day = readDate(s.date);
    const date = day ? longDate(day) : '';
    const names = `${words(s.text, 'Clara')}\n& ${words(s.second, 'James')}`;
    const script = (text: string, size = 190): Part => ({ text, as: 'pen', size, colour: h[1], gap: 52, lines: 3 });
    const line = (text: string, size = 44, gap = 46): Part => ({
      text,
      as: 'serif',
      size,
      colour: h[2],
      gap,
      lines: 4,
    });
    const small = (text: string, gap = 0): Part => ({ text, as: 'caps', size: 30, colour: h[2], gap, lines: 3 });
    const when = [date, s.time.trim()].filter(Boolean).join('\n');
    const hosts = s.hosts.trim();
    const invite: Record<string, Part[]> = {
      formal: [
        small(hosts || 'Together with their families'),
        line('request the pleasure of your company\nat the marriage of', 40, 28),
        script(names),
        line(when),
        line(s.place, 44, 26),
      ],
      warm: [
        small(hosts || 'Together with our families'),
        script(names),
        line('invite you to celebrate their wedding', 42),
        line(when, 46, 34),
        line(s.place, 44, 22),
      ],
      relaxed: [
        small('We are getting married'),
        script(names),
        line('and it would not be the same without you', 42),
        line(when, 46, 34),
        line(s.place, 44, 22),
      ],
    };
    const parts: Record<string, Part[]> = {
      invite: [
        ...invite[s.wording],
        ...(s.reply ? [small(`Please reply by ${longDate(readDate(s.reply)!, false)}`, 40)] : []),
      ],
      save: [
        script('Save the date', 170),
        small('for the wedding of', 50),
        line(names.replace('\n', ' '), 74, 34),
        line(date, 48, 50),
        small('Invitation to follow', 46),
      ],
      reply: [
        script('Kindly reply', 150),
        line(s.reply ? `by ${longDate(readDate(s.reply)!, false)}` : 'as soon as you can', 42, 24),
        line('Name  ______________________', 44, 72),
        line('○  Joyfully accepts\n○  Regretfully declines', 46, 48),
        line('Number of guests  ______', 44, 48),
      ],
      thanks: [
        script('Thank you', 200),
        line('for sharing our day and for your kind gift. It meant so much to have you there.', 46, 56),
        script(names.replace('\n', ' '), 90),
        small(day ? longDate(day, false) : '', 34),
      ],
    };
    setWords(x, area, parts[s.piece], s.font);
  },
  update(s) {
    const day = readDate(s.date);
    const reply = readDate(s.reply);
    if (!day) return report('when', '<b>No date yet</b>Pick one and the weekday is added for you.');
    const left = daysTo(day);
    const gap = reply ? Math.round((day.getTime() - reply.getTime()) / 864e5) : 0;
    report(
      'when',
      `<b>${longDate(day)}</b>${left > 0 ? `${plural(left, 'day')} to go.` : left === 0 ? 'That is today.' : 'This date has passed.'} ${
        !reply
          ? ''
          : gap < 1
            ? '<span class="bad">The reply date is after the wedding.</span>'
            : `Replies close ${plural(gap, 'day')} before.`
      }`,
    );
  },
  buttons: {
    async set(s) {
      await wired.load(s);
      const cards = pieces.map(([piece, name]) => ({
        name: `${s.text} ${s.second} ${name}`,
        canvas: wired.make({ ...s, piece }),
      }));
      saveFile(await zip(cards), 'wedding-card-set.zip', 'All four cards saved');
    },
  },
});
