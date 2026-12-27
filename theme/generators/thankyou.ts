/** Thank you card generator: writes the note from who, what and tone, and lays four cards on one sheet to print. */
import { backdrop, saveFile, setWords, startCard } from './card-kit';
import { newCanvas, toBlob } from './ink';
import { report, words } from './kit';

type Settings = {
  text: string;
  font: string;
  kind: string;
  reason: string;
  thing: string;
  tone: string;
  msg: string;
  sign: string;
  sheet: string;
  design: string;
  hue: string;
  shape: string;
};

const notes: Record<string, Record<string, string>> = {
  gift: {
    warm: 'Thank you so much for {thing}. You chose it with such care, and I will think of you every time I use it.',
    formal: 'Thank you for your generous gift of {thing}. It was most kind of you, and it is greatly appreciated.',
    light: 'You really did not have to, but I am so glad you did. I love {thing}!',
  },
  help: {
    warm: 'Thank you for {thing}. You gave your time when I needed it most, and I will not forget it.',
    formal: 'I am writing to thank you for {thing}. Your help made a real difference, and I am very grateful.',
    light: 'You saved the day with {thing}. I owe you a very large coffee.',
  },
  stay: {
    warm: 'Thank you for {thing}. You made us feel completely at home, and we left with full hearts.',
    formal: 'Thank you for your kind hospitality and for {thing}. It was a pleasure to be your guest.',
    light: 'Thank you for {thing}. We are still full, and we are already hoping to be asked back.',
  },
  work: {
    warm: 'Thank you for {thing}. Working with you makes the hard weeks easier.',
    formal: 'Thank you for {thing}. Your care and professionalism have been noticed and valued.',
    light: 'Thank you for {thing}. The whole team is quietly naming a meeting room after you.',
  },
  teacher: {
    warm: 'Thank you for {thing}. You made learning feel possible, and that will last far longer than the school year.',
    formal: 'Thank you for {thing}. Your patience and dedication have made a lasting difference.',
    light: 'Thank you for {thing}, and for answering every single question. Even the odd ones.',
  },
};
const usual: Record<string, string> = {
  gift: 'the lovely gift',
  help: 'all your help',
  stay: 'dinner',
  work: 'your work on the project',
  teacher: 'a wonderful year',
};
const noteOf = (s: Settings) =>
  s.msg.trim() || notes[s.reason][s.tone].replace('{thing}', s.thing.trim() || usual[s.reason]);

const wired = startCard<Settings>({
  ending: 'thank-you-card',
  paint(x, W, H, h, s) {
    setWords(
      x,
      backdrop(x, s.design, W, H, h),
      [
        { text: 'Thank you', as: 'pen', size: 210, colour: h[1], lines: 2 },
        { text: `Dear ${words(s.text, 'friend')},`, as: 'serif', size: 50, colour: h[2], gap: 60, lines: 2 },
        { text: noteOf(s), as: 'serif', size: 46, colour: h[2], gap: 28, lines: 8 },
        { text: s.sign, as: 'pen', size: 84, colour: h[3], gap: 52, lines: 2 },
      ],
      s.font,
    );
  },
  update(s) {
    const count = noteOf(s).split(/\s+/).length;
    report(
      'note',
      `<b>${s.msg.trim() ? 'Your own note' : 'Note written for you'}</b>${count} words. ${
        count > 45 ? 'Long notes are set smaller.' : 'A comfortable length for a small card.'
      }`,
    );
  },
  buttons: {
    /** Four copies with cutting marks, at 300 dots per inch. */
    async four(s) {
      await wired.load(s);
      const [W, H] = s.sheet === 'letter' ? [2550, 3300] : [2480, 3508];
      let card = wired.make(s);
      if (card.width > card.height) {
        // Landscape cards lie on their side, so four still fit at full size.
        const turned = newCanvas(card.height, card.width);
        const y = turned.getContext('2d')!;
        y.translate(card.height, 0);
        y.rotate(Math.PI / 2);
        y.drawImage(card, 0, 0);
        card = turned;
      }
      const [across, down] = [2, 2];
      const [margin, gap] = [120, 60];
      const room = [(W - margin * 2 - gap * (across - 1)) / across, (H - margin * 2 - gap * (down - 1)) / down];
      const scale = Math.min(room[0] / card.width, room[1] / card.height);
      const [w, h] = [card.width * scale, card.height * scale];
      const left = (W - w * across - gap * (across - 1)) / 2;
      const top = (H - h * down - gap * (down - 1)) / 2;
      const page = newCanvas(W, H);
      const x = page.getContext('2d')!;
      x.fillStyle = '#ffffff';
      x.fillRect(0, 0, W, H);
      x.imageSmoothingQuality = 'high';
      x.strokeStyle = '#777777';
      x.lineWidth = 2;
      for (let i = 0; i < across * down; i++) {
        const X = left + (i % across) * (w + gap);
        const Y = top + Math.floor(i / across) * (h + gap);
        x.drawImage(card, X, Y, w, h);
        for (const [cx, sx] of [
          [X, -1],
          [X + w, 1],
        ])
          for (const [cy, sy] of [
            [Y, -1],
            [Y + h, 1],
          ]) {
            x.beginPath();
            x.moveTo(cx + sx * 6, cy);
            x.lineTo(cx + sx * 26, cy);
            x.moveTo(cx, cy + sy * 6);
            x.lineTo(cx, cy + sy * 26);
            x.stroke();
          }
      }
      saveFile(await toBlob(page), `thank-you-cards-${s.sheet}.png`, 'Sheet of four saved');
    },
  },
});
