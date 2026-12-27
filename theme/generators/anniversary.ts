/** Anniversary card generator: counts the years from the wedding date and takes its colours from the traditional gift. */
import {
  backdrop,
  daysTo,
  longDate,
  ordinal,
  plural,
  readDate,
  setWords,
  startCard,
  today,
  type Hue,
} from './card-kit';
import { isDark } from './ink';
import { report } from './kit';

type Settings = {
  text: string;
  font: string;
  kind: string;
  second: string;
  date: string;
  years: string;
  design: string;
  match: boolean;
  msg: string;
  sign: string;
  hue: string;
  shape: string;
};

const gifts: Record<number, string> = {
  1: 'paper',
  2: 'cotton',
  3: 'leather',
  4: 'fruit and flowers',
  5: 'wood',
  6: 'iron',
  7: 'wool and copper',
  8: 'bronze',
  9: 'pottery',
  10: 'tin',
  11: 'steel',
  12: 'silk',
  13: 'lace',
  14: 'ivory',
  15: 'crystal',
  20: 'china',
  25: 'silver',
  30: 'pearl',
  35: 'coral',
  40: 'ruby',
  45: 'sapphire',
  50: 'gold',
  55: 'emerald',
  60: 'diamond',
  65: 'blue sapphire',
  70: 'platinum',
};
const tones: Record<string, Hue> = {
  paper: ['#fbf7ee', '#3b3a4a', '#565466', '#8a86a8', '#a9b8a4', '#d9cfe0'],
  wood: ['#efe3d2', '#4b2e1c', '#634632', '#9a6234', '#7c8a5c', '#cfa77c'],
  metal: ['#263238', '#f0f3f5', '#cfd8dc', '#b7c4cb', '#5f7682', '#e3eaed'],
  copper: ['#3a1d14', '#f8ddc8', '#ecc9b2', '#d68a5c', '#85503a', '#f0b590'],
  silk: ['#f3e6ef', '#5a2348', '#6d3c5c', '#b0578c', '#8d9f88', '#deb3cd'],
  crystal: ['#e4f1f5', '#1d4452', '#355b68', '#4e95ab', '#82abb0', '#b3d8e2'],
  silver: ['#eef0f3', '#2f3742', '#4b5562', '#8b97a6', '#a7b1ab', '#c9d0d9'],
  pearl: ['#f8f3ee', '#574a4c', '#6d5f61', '#b39a8f', '#a7afa0', '#e6d8d2'],
  coral: ['#fdeae3', '#7c2a20', '#8a4338', '#e4705a', '#82a08e', '#f6b7a4'],
  ruby: ['#4a0616', '#fbdcd9', '#f2c4c3', '#e0566e', '#8b2f45', '#f0a3ac'],
  sapphire: ['#0f1f4d', '#e6ecfb', '#c6d2f0', '#7f9ee6', '#3b57a0', '#b4c6f2'],
  gold: ['#fdf6e0', '#5b4210', '#6e5525', '#b98a22', '#98a06a', '#ecd28a'],
  emerald: ['#08372c', '#dff3e7', '#bfe0cf', '#5fc79b', '#24715a', '#a4e0c4'],
  diamond: ['#111827', '#f4f8ff', '#d3deee', '#b9d3f2', '#435773', '#e6f0ff'],
};
const toneOf = (gift: string) =>
  tones[gift] ??
  tones[
    (
      {
        cotton: 'paper',
        leather: 'wood',
        'fruit and flowers': 'coral',
        iron: 'metal',
        'wool and copper': 'copper',
        bronze: 'copper',
        pottery: 'wood',
        tin: 'metal',
        steel: 'metal',
        lace: 'pearl',
        ivory: 'pearl',
        china: 'sapphire',
        'blue sapphire': 'sapphire',
        platinum: 'silver',
      } as Record<string, string>
    )[gift]
  ];

/** The anniversary that comes next, or today's. */
function count(s: Settings) {
  const typed = Number.parseInt(s.years, 10);
  const wed = readDate(s.date);
  if (typed > 0) return { years: Math.min(typed, 99), next: undefined };
  if (!wed || wed > today()) return { years: 0, next: undefined };
  const next = new Date(wed);
  next.setFullYear(today().getFullYear());
  if (next < today()) next.setFullYear(next.getFullYear() + 1);
  return { years: next.getFullYear() - wed.getFullYear(), next };
}

startCard<Settings>({
  ending: 'anniversary-card',
  colours(s) {
    const gift = gifts[count(s).years];
    return s.match && gift ? toneOf(gift) : undefined;
  },
  paint(x, W, H, h, s) {
    const area = backdrop(x, s.design, W, H, h);
    const { years } = count(s);
    const shine = x.createLinearGradient(W * 0.3, 0, W * 0.7, H * 0.6);
    (isDark(h[0]) ? [h[3], h[5], h[3]] : [h[3], h[2], h[3]]).forEach((colour, i) => shine.addColorStop(i / 2, colour));
    const names = [s.text, s.second].map((name) => name.trim()).filter(Boolean);
    setWords(
      x,
      area,
      [
        ...(years ? [{ text: String(years), as: 'pen', size: 300, colour: shine }] : []),
        { text: years ? `${years === 1 ? 'year' : 'years'} together` : 'Together', as: 'caps', size: 34, colour: h[2], gap: 34 },
        { text: names.join('\n& ') || 'Your names', as: 'pen', size: 160, colour: h[1], gap: 56, lines: 2 },
        { text: s.msg, as: 'serif', size: 46, colour: h[2], gap: 54, lines: 6 },
        { text: s.sign, as: 'pen', size: 76, colour: h[1], gap: 48, lines: 2 },
      ],
      s.font,
    );
  },
  update(s) {
    const { years, next } = count(s);
    const gift = gifts[years];
    if (!years) return report('years', '<b>When was the wedding?</b>Pick the date, or type the number of years.');
    const left = next ? daysTo(next) : 0;
    report(
      'years',
      `<b>${ordinal(years)} anniversary${gift ? `: ${gift}` : ''}</b>${
        next ? (left ? `In ${plural(left, 'day')}, on ${longDate(next)}.` : 'That is today.') : ''
      } ${gift ? '' : 'This year has no traditional gift, so the card uses the colours you choose.'}`,
    );
  },
});
