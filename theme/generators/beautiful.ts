/** Beautiful cursive generator: names, a joining word and a date set as a finished piece of stationery. */
import { flourish, fontOf, newCanvas } from './ink';
import { byId, download, findAll, showPicture, start, words } from './kit';

type Settings = {
  text: string;
  second: string;
  joiner: string;
  top: string;
  date: string;
  font: string;
  kind: string;
  layout: string;
  look: string;
  frame: string;
  size: number;
};

const looks: Record<string, { paper: string; ink: string; soft: string; metal: [string, string, string] }> = {
  ivory: { paper: '#fffaf0', ink: '#3a2b26', soft: '#7d6a61', metal: ['#8f6a35', '#e2c27e', '#9a7440'] },
  blush: { paper: '#f8e3df', ink: '#6d0b28', soft: '#8f4d5b', metal: ['#a4583c', '#e9b394', '#a9603f'] },
  wine: { paper: '#3d0618', ink: '#f7d9d5', soft: '#dcb0b1', metal: ['#c79a5a', '#f6dfa8', '#c79a5a'] },
  sage: { paper: '#e7ece2', ink: '#2f4032', soft: '#5f7162', metal: ['#7a6a3c', '#cdb980', '#7a6a3c'] },
  night: { paper: '#141a2c', ink: '#eef0f7', soft: '#aab3cd', metal: ['#a9b0c4', '#ffffff', '#a9b0c4'] },
};
const W = 1500;
const H = 1500;

function centred(
  x: CanvasRenderingContext2D,
  text: string,
  font: string,
  size: number,
  y: number,
  room = W * 0.76,
) {
  x.font = fontOf(font, size);
  const m = x.measureText(text);
  const wide = Math.max(m.width, m.actualBoundingBoxRight + m.actualBoundingBoxLeft);
  const fitted = Math.min(size, (size * room) / wide);
  x.font = fontOf(font, fitted);
  x.textAlign = 'center';
  x.fillText(text, W / 2, y);
  return fitted;
}
const caps = (x: CanvasRenderingContext2D, text: string, size: number, y: number) => {
  x.font = `500 ${size}px "Cormorant Garamond", serif`;
  x.textAlign = 'center';
  x.letterSpacing = `${size * 0.22}px`;
  x.fillText(text.toUpperCase(), W / 2 + size * 0.11, y);
  x.letterSpacing = '0px';
};

function frame(x: CanvasRenderingContext2D, kind: string, metal: CanvasGradient) {
  x.strokeStyle = x.fillStyle = metal;
  x.lineWidth = 5;
  if (kind === 'line') {
    x.strokeRect(80, 80, W - 160, H - 160);
    x.lineWidth = 2;
    x.strokeRect(100, 100, W - 200, H - 200);
  } else if (kind === 'oval') {
    x.beginPath();
    x.ellipse(W / 2, H / 2, W * 0.45, H * 0.45, 0, 0, 7);
    x.stroke();
    x.lineWidth = 2;
    x.beginPath();
    x.ellipse(W / 2, H / 2, W * 0.433, H * 0.433, 0, 0, 7);
    x.stroke();
  } else if (kind === 'leaves') {
    // A sprig in two opposite corners, drawn leaf by leaf along a curve.
    for (const turn of [0, Math.PI]) {
      x.save();
      x.translate(W / 2, H / 2);
      x.rotate(turn);
      x.translate(-W / 2, -H / 2);
      for (const mirror of [false, true]) {
        x.save();
        if (mirror) x.transform(0, 1, 1, 0, 0, 0);
        x.lineWidth = 4;
        x.beginPath();
        x.moveTo(110, 110);
        x.quadraticCurveTo(260, 60, 640, 120);
        x.stroke();
        for (let i = 1; i < 9; i++) {
          const t = i / 9;
          const px = (1 - t) ** 2 * 110 + 2 * t * (1 - t) * 260 + t * t * 640;
          const py = (1 - t) ** 2 * 110 + 2 * t * (1 - t) * 60 + t * t * 120;
          for (const side of [-1, 1]) {
            x.save();
            x.translate(px, py);
            x.rotate(side * 0.75);
            x.beginPath();
            x.moveTo(0, 0);
            x.quadraticCurveTo(28, -18 + t * 6, 62 - t * 22, 0);
            x.quadraticCurveTo(28, 18 - t * 6, 0, 0);
            x.fill();
            x.restore();
          }
        }
        x.restore();
      }
      x.restore();
    }
  }
}

export function compose(s: Settings, layout = s.layout) {
  const canvas = newCanvas(W, H);
  const x = canvas.getContext('2d')!;
  const { paper, ink, soft, metal } = looks[s.look] ?? looks.ivory;
  const gold = x.createLinearGradient(W * 0.2, 0, W * 0.8, H);
  metal.forEach((colour, i) => gold.addColorStop(i / 2, colour));
  x.fillStyle = paper;
  x.fillRect(0, 0, W, H);
  frame(x, s.frame, gold);
  const first = words(s.text, 'Clara').replace(/\n/g, ' ');
  const second = s.second.trim();
  const size = 250 * (s.size / 100);
  x.fillStyle = ink;
  if (layout === 'initials') {
    const letter = (name: string) => [...name.trim()][0]?.toUpperCase() ?? '';
    x.fillStyle = gold;
    const pair = second ? [letter(first), letter(second)] : [letter(first)];
    x.font = fontOf(s.font, 560 * (s.size / 100));
    x.textAlign = 'center';
    pair.forEach((initial, i) => x.fillText(initial, W / 2 + (pair.length > 1 ? (i ? 175 : -175) : 0), 800));
    x.fillStyle = ink;
    centred(x, second ? `${first} ${s.joiner} ${second}` : first, s.font, size * 0.55, 1090);
    x.fillStyle = soft;
    if (s.top.trim()) caps(x, s.top, 36, 300);
    if (s.date.trim()) caps(x, s.date, 40, 1230);
    return canvas;
  }
  const lines =
    layout === 'line' || !second ? [second ? `${first} ${s.joiner} ${second}` : first] : [first, second];
  if (lines.length === 1) {
    centred(x, lines[0], s.font, size * 1.1, 800);
    x.fillStyle = gold;
    flourish(x, W * 0.3, W * 0.7, 930, 200);
  } else {
    const gap = size * 1.5;
    centred(x, lines[0], s.font, size, 790 - gap * 0.36);
    centred(x, lines[1], s.font, size, 790 + gap * 0.72);
    x.fillStyle = gold;
    centred(x, s.joiner, s.font, size * 0.62, 790 + gap * 0.13);
  }
  x.fillStyle = soft;
  if (s.top.trim()) caps(x, s.top, 38, lines.length === 1 ? 480 : 340);
  if (s.date.trim()) caps(x, s.date, 42, lines.length === 1 ? 1090 : 1230);
  return canvas;
}

start<Settings>({
  alsoLoad: ['Cormorant Garamond'],
  draw(s) {
    showPicture(compose(s), 0.9);
    // Thumbnails show the visitor's own words in each arrangement.
    for (const button of findAll('[data-chips="layout"] button')) {
      const small = button.querySelector('canvas') ?? button.appendChild(newCanvas(168, 168));
      if (!button.dataset.name) button.dataset.name = button.textContent!.trim();
      const x = small.getContext('2d')!;
      x.imageSmoothingQuality = 'high';
      x.drawImage(compose(s, button.dataset.v), 0, 0, 168, 168);
    }
    byId('cv').setAttribute('aria-label', `${words(s.text)} ${s.joiner} ${s.second} in ${s.font}`);
  },
  readout: { size: (v) => `${v}%` },
  buttons: {
    async save(s) {
      await download(compose(s), `${s.text} ${s.second}`, 'cursive');
    },
  },
});
