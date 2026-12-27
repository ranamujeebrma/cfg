/** Valentine card generator: turns a name into an acrostic, one kind word for every letter. */
import { backdrop, startCard, type Pen } from './card-kit';
import { byId, find, report } from './kit';

type Settings = {
  text: string;
  font: string;
  kind: string;
  lines: string;
  madeFor: string;
  title: string;
  sign: string;
  design: string;
  hue: string;
  shape: string;
};

const bank: Record<string, string> = {
  A: 'Adorable,Always kind,Amazing,All I ever wanted',
  B: 'Beautiful,Brave,Brilliant,Best part of my day',
  C: 'Caring,Clever,Charming,Calm in every storm',
  D: 'Darling,Daring,Dream come true,Dear to my heart',
  E: 'Easy to love,Endlessly funny,Elegant,Everything to me',
  F: 'Funny,Faithful,Forever mine,Full of light',
  G: 'Gentle,Generous,Gorgeous,Good to the core',
  H: 'Honest,Heart of gold,Hilarious,Home to me',
  I: 'Irresistible,Incredible,In my thoughts,Inspiring',
  J: 'Joyful,Just perfect,Jewel of my life,Joking all day',
  K: 'Kind,Keeper of my heart,Keen and curious,Kissable',
  L: 'Lovely,Loyal,Laughing eyes,Love of my life',
  M: 'Magical,Mine,My favourite person,Made for me',
  N: 'Never boring,Naturally lovely,Noble,Never far away',
  O: 'One of a kind,Open-hearted,Outstanding,Only you',
  P: 'Patient,Playful,Precious,Perfect to me',
  Q: 'Quick to laugh,Quietly strong,Queen or king of my heart,Quite the catch',
  R: 'Radiant,Romantic,Rare,Right beside me',
  S: 'Sweet,Sincere,Sunshine,So easy to hug',
  T: 'Thoughtful,Tender,Treasured,True to yourself',
  U: 'Unforgettable,Unique,Understanding,Up for anything',
  V: 'Very loved,Vibrant,Valentine of mine,Valued always',
  W: 'Warm,Wonderful,Wise,Worth every mile',
  X: 'Xtra special,X marks my heart,Xs and Os,Xceptional',
  Y: 'Your smile,Yours truly,Young at heart,You and me',
  Z: 'Zest for life,Zany,Zero doubts,Zinging with joy',
};
const lettersOf = (name: string) => [...name.normalize('NFC')].filter((letter) => /\p{L}/u.test(letter)).slice(0, 12);
const plain = (letter: string) => letter.normalize('NFD')[0].toUpperCase();

function verse(name: string, old = '') {
  const before = old.split('\n');
  const used = new Set<string>();
  return lettersOf(name)
    .map((letter, i) => {
      const choices = bank[plain(letter)]?.split(',') ?? [letter.toUpperCase()];
      const start = before[i] ? choices.indexOf(before[i]) + 1 : i;
      const order = choices.map((_, n) => choices[(start + n) % choices.length]);
      const pick = order.find((word) => !used.has(word)) ?? order[0];
      used.add(pick);
      return pick;
    })
    .join('\n');
}

const serif = (size: number) => `500 ${size}px "Cormorant Garamond", Georgia, serif`;
function fitted(x: Pen, text: string, font: (size: number) => string, size: number, room: number) {
  x.font = font(size);
  const wide = x.measureText(text).width;
  if (wide > room) x.font = font((size * room) / wide);
}

const wired = startCard<Settings>({
  ending: 'valentine-card',
  paint(x, W, H, h, s) {
    let [left, top, width, height] = backdrop(
      x,
      s.design,
      W,
      H,
      s.design === 'hearts' ? h.with(4, h[5]) : h,
    );
    const pen = (size: number) => `${size}px "${s.font}", cursive`;
    const rows = s.lines.split('\n').map((line) => line.trim()).filter(Boolean).slice(0, 12);
    const letters = lettersOf(s.text);
    if (rows.length > 6) {
      // A long name gets a clear panel over the design, so its lines stay large enough to read.
      [left, top, width, height] = [W * 0.14, H * 0.11, W * 0.72, H * 0.78];
      x.fillStyle = h[0];
      x.beginPath();
      x.roundRect(W * 0.09, H * 0.08, W * 0.82, H * 0.84, 28);
      x.fill();
    }
    const head = s.title.trim() ? Math.min(height * 0.16, 110) : 0;
    const foot = s.sign.trim() ? Math.min(height * 0.15, 110) : 0;
    const step = Math.min((height - head - foot) / Math.max(rows.length, 1), 150);
    const block = head + foot + step * rows.length;
    let y = top + (height - block) / 2;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    if (head) {
      x.fillStyle = h[2];
      fitted(x, s.title, serif, 48, width);
      x.fillText(s.title, W / 2, y + head * 0.4);
      y += head;
    }
    // The first letter stands in its own column, so the name reads downwards.
    const big = step * 0.84;
    const small = Math.min(step * 0.56, 58);
    const tails = rows.map((row, i) => (row.toUpperCase().startsWith(plain(letters[i] ?? ' ')) ? [...row].slice(1).join('') : ` ${row}`));
    x.font = serif(small);
    const longest = Math.max(...tails.map((tail) => x.measureText(tail).width), 1);
    const column = big * 1.15;
    const from = left + Math.max(0, (width - column - longest) / 2);
    rows.forEach((row, i) => {
      const middle = y + step * (i + 0.5);
      x.textAlign = 'center';
      x.fillStyle = h[3];
      fitted(x, letters[i]?.toUpperCase() ?? [...row][0], pen, big, column * 0.95);
      x.fillText((letters[i] ?? [...row][0]).toUpperCase(), from + column * 0.45, middle);
      x.textAlign = 'left';
      x.fillStyle = h[1];
      fitted(x, tails[i], serif, small, left + width - from - column);
      x.fillText(tails[i], from + column, middle + step * 0.06);
    });
    if (foot) {
      x.textAlign = 'center';
      x.fillStyle = h[1];
      fitted(x, s.sign, pen, 80, width);
      x.fillText(s.sign, W / 2, y + step * rows.length + foot * 0.62);
    }
  },
  update(s) {
    if (s.madeFor !== s.text) {
      s.lines = verse(s.text);
      s.madeFor = s.text;
      find<HTMLTextAreaElement>('[data-text="lines"]').value = s.lines;
    }
    const letters = lettersOf(s.text);
    const rows = s.lines.split('\n').map((row) => row.trim()).filter(Boolean);
    const wrong = letters.filter((letter, i) => rows[i] && !rows[i].toUpperCase().startsWith(plain(letter)));
    report(
      'poem',
      `<b>${letters.length} ${letters.length === 1 ? 'letter' : 'letters'}, ${rows.length} ${rows.length === 1 ? 'line' : 'lines'}</b>${
        rows.length < letters.length
          ? 'Some letters have no line yet.'
          : wrong.length
            ? `The line for ${wrong[0].toUpperCase()} starts with another letter, so the ${wrong[0].toUpperCase()} stands on its own.`
            : 'Read the large letters downwards and they spell the name.'
      }`,
    );
  },
  buttons: {
    again(s) {
      wired.set({ lines: verse(s.text, s.lines) });
    },
  },
});
byId('text').setAttribute('autocomplete', 'off');
