/** Invitation card generator: the event as a card, as a phone story and as a calendar file guests can add. */
import { backdrop, daysTo, longDate, plural, readDate, saveFile, setWords, startCard } from './card-kit';
import { report, words } from './kit';
import { toast } from 'theme/scripts/dom.js';

type Settings = {
  text: string;
  font: string;
  kind: string;
  lead: string;
  host: string;
  start: string;
  hours: number;
  place: string;
  note: string;
  reply: string;
  design: string;
  hue: string;
  shape: string;
};

const clock = (date: Date) =>
  date
    .toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    .replace(':00', '')
    .replace(/\s?([AP])M/, (_, half: string) => ` ${half.toLowerCase()}m`);

/** A date as calendar files write it. Without a zone, it means the local time wherever the guest is. */
const stamp = (date: Date) => {
  const two = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}${two(date.getMonth() + 1)}${two(date.getDate())}T${two(date.getHours())}${two(date.getMinutes())}00`;
};
const safe = (text: string) => text.trim().replace(/[\\;,]/g, (mark) => `\\${mark}`).replace(/\n/g, '\\n');
/** Calendar files allow 75 bytes a line; longer ones go on after a line break and a space. */
const folded = (line: string) => {
  const out: string[] = [];
  let part = '';
  for (const char of line) {
    if (new TextEncoder().encode(part + char).length > (out.length ? 73 : 74)) {
      out.push(part);
      part = '';
    }
    part += char;
  }
  return [...out, part].join('\r\n ');
};

startCard<Settings>({
  ending: 'invitation-card',
  thumbs: 'design',
  paint(x, W, H, h, s) {
    const date = readDate(s.start);
    setWords(
      x,
      backdrop(x, s.design, W, H, h),
      [
        { text: s.lead, as: 'caps', size: 32, colour: h[2], lines: 2 },
        { text: words(s.text, 'Dinner at ours'), as: 'pen', size: 210, colour: h[1], gap: 50, lines: 3 },
        { text: s.host.trim() ? `hosted by ${s.host.trim()}` : '', as: 'serif', size: 42, colour: h[2], gap: 36 },
        { text: date ? `${longDate(date)}\n${clock(date)}` : '', as: 'serif', size: 50, colour: h[2], gap: 54, lines: 3 },
        { text: s.place, as: 'serif', size: 46, colour: h[2], gap: 28, lines: 3 },
        { text: s.note, as: 'pen', size: 70, colour: h[3], gap: 46, lines: 2 },
        { text: s.reply, as: 'caps', size: 28, colour: h[2], gap: 44, lines: 2 },
      ],
      s.font,
    );
  },
  readout: { hours: (v) => plural(v, 'hour') },
  update(s) {
    const date = readDate(s.start);
    const left = date ? daysTo(date) : 0;
    report(
      'event',
      date
        ? `<b>${longDate(date)}, ${clock(date)}</b>${left > 1 ? `In ${plural(left, 'day')}.` : left === 1 ? 'Tomorrow.' : left === 0 ? 'Today.' : '<span class="bad">This date has passed.</span>'}`
        : '<b>No date yet</b>Pick one to add the weekday and make a calendar file.',
    );
  },
  buttons: {
    calendar(s) {
      const from = readDate(s.start);
      if (!from) return toast('Pick a date and time first');
      const to = new Date(from.getTime() + s.hours * 36e5);
      const file = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//freecursivefontgenerator.com//Invitation//EN',
        'BEGIN:VEVENT',
        `UID:${crypto.randomUUID()}@freecursivefontgenerator.com`,
        `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
        `DTSTART:${stamp(from)}`,
        `DTEND:${stamp(to)}`,
        `SUMMARY:${safe(words(s.text, 'Invitation'))}`,
        ...(s.place.trim() ? [`LOCATION:${safe(s.place)}`] : []),
        ...(s.note.trim() || s.reply.trim() ? [`DESCRIPTION:${safe([s.note, s.reply].filter((t) => t.trim()).join('\n'))}`] : []),
        'END:VEVENT',
        'END:VCALENDAR',
        '',
      ];
      const blob = new Blob([file.map(folded).join('\r\n')], { type: 'text/calendar;charset=utf-8' });
      saveFile(blob, 'invitation.ics', 'Calendar file saved');
    },
  },
});
