/** Birthday card generator: a cake that carries the right number of candles, and wishes by age. */
import { at, dot } from 'theme/scripts/card-art.js';
import { backdrop, ordinal, setWords, startCard, type Area, type Hue, type Pen } from './card-kit';
import { report } from './kit';

type Settings = {
  text: string;
  font: string;
  kind: string;
  age: number;
  scene: string;
  greet: string;
  tone: string;
  msg: string;
  sign: string;
  hue: string;
  shape: string;
  told: boolean;
};

const child: Record<string, string[]> = {
  warm: [
    'May your day be full of cake, games and everyone you love.',
    'Watching you grow is the best part of every year.',
    'You make our whole family brighter. Have a wonderful day.',
  ],
  funny: [
    'Today you may eat cake before dinner. That is the law.',
    'You are officially too big for your old shoes and just right for more cake.',
    'Blow hard. The candles are counting on you.',
  ],
  short: ['Hip hip hooray!', 'Make a big wish.', 'Have the best day ever.'],
};
const grown: Record<string, string[]> = {
  warm: [
    'I hope this year brings you calm mornings, good company and time for what you love.',
    'Thank you for being the person everyone is glad to see. Enjoy every minute today.',
    'Here is to the year behind you and an even better one ahead.',
  ],
  funny: [
    'You are not older. You are a limited edition.',
    'Age is only a number, and yours is getting impressive.',
    'I counted the candles twice. The cake is fine. Mostly.',
  ],
  short: ['Enjoy every minute.', 'Here is to you.', 'Cake first, everything else later.'],
};

/** A two-tier cake standing on (0, 0), about 560 units wide. */
function cake(x: Pen, X: number, Y: number, k: number, age: number, h: Hue) {
  at(x, X, Y, 0, k, () => {
    const tier = (wide: number, top: number, high: number, body: string, icing: string) => {
      x.fillStyle = body;
      x.beginPath();
      x.roundRect(-wide / 2, top, wide, high, [22, 22, 6, 6]);
      x.fill();
      x.fillStyle = icing;
      x.beginPath();
      x.moveTo(-wide / 2, top + 24);
      x.quadraticCurveTo(-wide / 2, top, -wide / 2 + 24, top);
      x.lineTo(wide / 2 - 24, top);
      x.quadraticCurveTo(wide / 2, top, wide / 2, top + 24);
      const drips = Math.round(wide / 56);
      for (let i = drips; i > 0; i--) {
        const right = -wide / 2 + (wide * i) / drips;
        const left = right - wide / drips;
        const low = top + 46 + (i % 3) * 13;
        x.lineTo(right, low - 14);
        x.bezierCurveTo(right, low + 16, left + 8, low + 16, left, low - 14);
      }
      x.closePath();
      x.fill();
    };
    x.fillStyle = h[4];
    x.beginPath();
    x.ellipse(0, 0, 320, 24, 0, 0, 7);
    x.fill();
    tier(520, -180, 178, h[5], h[3]);
    for (let i = 0; i < 9; i++) dot(x, -216 + i * 54, -44, 10, i % 2 ? h[3] : h[0]);
    tier(350, -320, 142, h[4], h[0] === '#ffffff' ? h[5] : h[0]);
    const candle = (cx: number, base: number, tall: number, colour: string) => {
      x.fillStyle = colour;
      x.fillRect(cx - 5, base - tall, 10, tall);
      x.fillStyle = '#ffb52e';
      x.beginPath();
      x.moveTo(cx, base - tall - 36);
      x.quadraticCurveTo(cx + 15, base - tall - 10, cx, base - tall - 3);
      x.quadraticCurveTo(cx - 15, base - tall - 10, cx, base - tall - 36);
      x.fill();
    };
    if (age > 30) {
      // Past thirty the count moves to number candles.
      x.font = '150px "Lobster", cursive';
      x.textAlign = 'center';
      x.textBaseline = 'alphabetic';
      x.lineWidth = 14;
      x.lineJoin = 'round';
      x.strokeStyle = h[2];
      const wide = x.measureText(String(age)).width;
      x.strokeText(String(age), 0, -330);
      x.fillStyle = h[3];
      x.fillText(String(age), 0, -330);
      [...String(age)].forEach((_, i, all) => {
        const cx = -wide / 2 + (wide * (i + 0.5)) / all.length;
        candle(cx, -436, 16, h[2]);
      });
      return;
    }
    const count = Math.max(1, age);
    const back = count > 15 ? Math.floor(count / 2) : 0;
    const row = (n: number, base: number, wide: number) => {
      for (let i = 0; i < n; i++) {
        const cx = n === 1 ? 0 : -wide / 2 + (wide * i) / (n - 1);
        candle(cx, base, 74, h[[3, 2, 1][i % 3]]);
      }
    };
    row(back, -334, 270);
    row(count - back, -314, Math.min(296, count * 48));
  });
}

const wired = startCard<Settings>({
  ending: 'birthday-card',
  fonts: () => ['Lobster'],
  paint(x, W, H, h, s) {
    const name = s.text.trim() || 'your name';
    const greeting =
      s.told && s.age ? s.greet.replace(/birthday/i, (word) => `${ordinal(s.age)} ${word}`) : s.greet;
    let area: Area;
    if (s.scene === 'cake') {
      const small = Math.min(W, H) / 1000;
      if (W > H) {
        cake(x, W * 0.25, H * 0.86, 1.02, s.age, h);
        area = [W * 0.49, H * 0.12, W * 0.44, H * 0.76];
      } else {
        const k = small * (W === H ? 0.72 : 0.98);
        cake(x, W / 2, H * 0.94, k, s.age, h);
        area = [W * 0.1, H * 0.07, W * 0.8, H * (W === H ? 0.51 : 0.5)];
      }
    } else {
      area = backdrop(x, s.scene === 'number' ? 'confetti' : s.scene, W, H, h);
    }
    setWords(
      x,
      area,
      [
        ...(s.scene === 'number' && s.age
          ? [{ text: String(s.age), as: 'pen', size: 330, colour: h[3] }]
          : []),
        { text: greeting, as: 'serif', size: 58, colour: h[2], lines: 2 },
        { text: name, as: 'pen', size: 210, colour: h[1], gap: 44, lines: 2 },
        { text: s.msg, as: 'serif', size: 46, colour: h[2], gap: 54, lines: 6 },
        { text: s.sign, as: 'pen', size: 76, colour: h[1], gap: 48, lines: 2 },
      ],
      s.font,
    );
  },
  readout: { age: (v) => (v ? String(v) : 'Not shown') },
  update(s) {
    const candles =
      s.scene !== 'cake'
        ? 'Choose the cake to see candles.'
        : s.age === 0
          ? 'One candle, and no age on the card.'
          : s.age > 30
            ? `Number candles, because ${s.age} single ones would hide the cake.`
            : `${s.age} ${s.age === 1 ? 'candle' : 'candles'} on the cake.`;
    report('candles', `<b>${s.age ? `Turning ${s.age}` : 'Any age'}</b>${candles}`);
  },
  buttons: {
    idea(s) {
      const list = (s.age && s.age < 13 ? child : grown)[s.tone];
      wired.set({ msg: list[(list.indexOf(s.msg) + 1) % list.length] });
    },
  },
});
