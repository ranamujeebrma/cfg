/** Cursive handwriting generator: typed notes written out on paper, line by line and page by page. */
import { toast } from 'theme/scripts/dom.js';
import { fontOf, newCanvas } from './ink';
import { byId, download, find, showPicture, start, words } from './kit';

type Settings = {
  text: string;
  font: string;
  kind: string;
  paper: string;
  pen: string;
  size: number;
  natural: number;
  margin: boolean;
  page: number;
};

/** A4 at 150 dots to the inch. */
const W = 1240;
const H = 1754;
const RULE = 47;

/** The same words always wobble the same way, so the page does not jump while typing. */
const noise = (seed: number) => {
  const v = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return (v - Math.floor(v)) * 2 - 1;
};

function layout(s: Settings) {
  const x = newCanvas(1, 1).getContext('2d')!;
  const size = RULE * (s.size / 100) * 1.15;
  x.font = fontOf(s.font, size);
  const left = s.margin ? 205 : 110;
  const room = W - left - 80;
  const lines: string[] = [];
  for (const paragraph of words(s.text, 'Dear friend,').split('\n')) {
    let line = '';
    for (const word of paragraph.split(' ')) {
      const longer = line ? `${line} ${word}` : word;
      if (line && x.measureText(longer).width > room) {
        lines.push(line);
        line = word;
      } else line = longer;
    }
    lines.push(line);
  }
  // Large writing takes two ruled lines, the way it would by hand.
  const step = s.paper === 'school' ? RULE * 2 : size > RULE * 1.35 ? RULE * 2 : RULE;
  const perPage = Math.floor((H - 330) / step);
  const pages: string[][] = [];
  for (let i = 0; i < lines.length; i += perPage) pages.push(lines.slice(i, i + perPage));
  return { pages, size, left, step };
}

function sheet(x: CanvasRenderingContext2D, s: Settings) {
  x.fillStyle = { cream: '#fbf3df', plain: '#ffffff' }[s.paper] ?? '#fffefb';
  x.fillRect(0, 0, W, H);
  const line = (y: number, colour: string, dash: number[] = []) => {
    x.strokeStyle = colour;
    x.setLineDash(dash);
    x.lineWidth = 1.6;
    x.beginPath();
    x.moveTo(0, y);
    x.lineTo(W, y);
    x.stroke();
    x.setLineDash([]);
  };
  if (s.paper === 'ruled') for (let y = 230; y < H - 60; y += RULE) line(y, '#a9c3dc');
  if (s.paper === 'school')
    for (let y = 230 + RULE; y < H - 60; y += RULE * 2) {
      line(y - RULE * 1.15, '#a9c3dc');
      line(y - RULE * 0.55, '#e59aa5', [12, 10]);
      line(y, '#6f97bd');
    }
  if (s.paper === 'grid') {
    x.fillStyle = '#bccbd9';
    for (let y = 230 - RULE * 4; y < H; y += RULE)
      for (let a = RULE; a < W; a += RULE) x.fillRect(a - 1.5, y - 1.5, 3.5, 3.5);
  }
  if (s.margin) {
    x.strokeStyle = '#e59aa5';
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(170, 0);
    x.lineTo(170, H);
    x.stroke();
  }
}

function write(s: Settings, page: number) {
  const { pages, size, left, step } = layout(s);
  const canvas = newCanvas(W, H);
  const x = canvas.getContext('2d')!;
  sheet(x, s);
  const wobble = s.natural / 100;
  x.font = fontOf(s.font, size);
  x.fillStyle = s.pen;
  pages[page].forEach((line, row) => {
    const seed = page * 100 + row;
    let at = left + wobble * 14 * noise(seed + 0.5);
    const base = 230 + (s.paper === 'school' ? RULE : step === RULE * 2 ? RULE : 0) + row * step - 4;
    const tilt = wobble * 0.006 * noise(seed + 0.7);
    line.split(' ').forEach((word, i) => {
      const spot = seed * 31 + i;
      const scale = 1 + wobble * 0.05 * noise(spot + 0.1);
      x.save();
      x.translate(at, base + wobble * 4 * noise(spot + 0.2) + (at - left) * tilt);
      x.rotate(wobble * 0.018 * noise(spot + 0.3));
      x.scale(scale, scale);
      x.globalAlpha = 0.92 - wobble * 0.12 * Math.abs(noise(spot + 0.4));
      x.fillText(word, 0, 0);
      x.restore();
      at += x.measureText(`${word} `).width * scale + wobble * 7 * noise(spot + 0.6);
    });
  });
  return { canvas, count: pages.length };
}

const tool = start<Settings>({
  draw(s) {
    const { pages } = layout(s);
    const page = Math.min(s.page, pages.length - 1);
    showPicture(write(s, page).canvas, 0.95);
    find('#pages').hidden = pages.length < 2;
    find('#pages span').textContent = `Page ${page + 1} of ${pages.length}`;
    byId<HTMLButtonElement>('back').disabled = page === 0;
    byId<HTMLButtonElement>('on').disabled = page === pages.length - 1;
    byId('cv').setAttribute(
      'aria-label',
      `Your note in ${s.font} on ${s.paper} paper, page ${page + 1} of ${pages.length}`,
    );
  },
  readout: { size: (v) => `${v}%`, natural: (v) => (v ? `${v}%` : 'Off') },
  buttons: {
    async save(s) {
      const page = Math.min(s.page, layout(s).pages.length - 1);
      await download(write(s, page).canvas, s.text.slice(0, 24), `page-${page + 1}`, 'Page saved at A4 size');
    },
    async every(s) {
      const { length } = layout(s).pages;
      for (let page = 0; page < length; page++) {
        await download(write(s, page).canvas, s.text.slice(0, 24), `page-${page + 1}`);
        await new Promise((done) => setTimeout(done, 350));
      }
      toast(length === 1 ? 'Page saved at A4 size' : `${length} pages saved`);
    },
  },
});
const turn = (by: number) =>
  tool.set({ page: Math.max(0, Math.min(layout(tool.settings).pages.length - 1, tool.settings.page + by)) });
byId('back').onclick = () => turn(-1);
byId('on').onclick = () => turn(1);
