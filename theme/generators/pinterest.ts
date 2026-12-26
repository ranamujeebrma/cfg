/** Pinterest generator: a tall pin with a cursive headline, beside the plain title that search can read. */
import { copy, toast } from 'theme/scripts/dom.js';
import { newCanvas } from './ink';
import { byId, download, escape, start, words } from './kit';
import { convert, meter, size } from './social';

type Settings = {
  text: string;
  title: string;
  about: string;
  board: string;
  font: string;
  look: string;
  place: string;
};
type Look = { from: string; to: string; ink: string; shape: string; accent: string };

const looks: Record<string, Look> = {
  linen: { from: '#fbf3ea', to: '#efdfd0', ink: '#4d1524', shape: 'arch', accent: '#d9a08c' },
  berry: { from: '#8c1033', to: '#3d0618', ink: '#fff1ec', shape: 'sun', accent: '#d4577a' },
  sage: { from: '#dfe7d8', to: '#b7c7ab', ink: '#22391f', shape: 'leaf', accent: '#7f9a72' },
  sky: { from: '#d8e8f2', to: '#8fb4cf', ink: '#12344c', shape: 'sun', accent: '#f4f9fc' },
  clay: { from: '#f1c4a2', to: '#c9744f', ink: '#3a1408', shape: 'arch', accent: '#f8e2cf' },
};

function wrapLines(x: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  for (const paragraph of text.split('\n')) {
    let line = '';
    for (const word of paragraph.split(' ')) {
      const next = line ? `${line} ${word}` : word;
      if (line && x.measureText(next).width > width) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    lines.push(line);
  }
  return lines;
}

/** Draws the pin at its full 1000 by 1500 size. */
function pin(s: Settings) {
  const canvas = newCanvas(1000, 1500);
  const x = canvas.getContext('2d')!;
  const { from, to, ink, shape, accent } = looks[s.look];
  const ground = x.createLinearGradient(0, 0, 400, 1500);
  ground.addColorStop(0, from);
  ground.addColorStop(1, to);
  x.fillStyle = ground;
  x.fillRect(0, 0, 1000, 1500);
  const low = s.place === 'top';
  const middle = s.place === 'middle';
  // The drawing fills the end of the pin that the headline leaves free.
  x.fillStyle = accent;
  x.save();
  if (!low && !middle) {
    x.translate(0, 1500);
    x.scale(1, -1);
  }
  if (middle) x.globalAlpha = 0.35;
  x.beginPath();
  if (shape === 'arch') {
    x.arc(500, 1290, 250, Math.PI, 0);
    x.lineTo(750, 1500);
    x.lineTo(250, 1500);
    x.fill();
  } else if (shape === 'sun') {
    x.arc(500, 1540, 370, 0, Math.PI * 2);
    x.fill();
    x.strokeStyle = accent;
    x.lineWidth = 8;
    for (const ring of [425, 480]) {
      x.beginPath();
      x.arc(500, 1540, ring, 0, Math.PI * 2);
      x.stroke();
    }
  } else {
    x.lineWidth = 7;
    x.strokeStyle = accent;
    x.moveTo(500, 1500);
    x.quadraticCurveTo(480, 1280, 530, 1060);
    x.stroke();
    for (let i = 0; i < 6; i++) {
      const y = 1450 - i * 62;
      const side = i % 2 ? 1 : -1;
      x.beginPath();
      x.ellipse(505 + side * 100, y - 40, 118 - i * 7, 38 - i * 2, side * -0.6, 0, Math.PI * 2);
      x.fill();
    }
  }
  x.restore();
  x.fillStyle = ink;
  x.textAlign = 'center';
  const headline = words(s.text, 'Your headline');
  let z = 210;
  const fit = () => {
    x.font = `${z}px "${s.font}", cursive`;
    return wrapLines(x, headline, 820);
  };
  let lines = fit();
  while (z > 60 && (lines.length * z * 1.12 > 640 || lines.some((line) => x.measureText(line).width > 850))) {
    z -= 6;
    lines = fit();
  }
  const tall = lines.length * z * 1.12;
  const top = low ? 190 : middle ? 610 - tall / 2 : 1280 - tall;
  lines.forEach((line, i) => x.fillText(line, 500, top + z * 0.85 + i * z * 1.12));
  // The searchable title is repeated in plain type, so the picture reads well when small.
  x.font = '500 40px "Instrument Sans", sans-serif';
  wrapLines(x, s.title.trim(), 760)
    .slice(0, 2)
    .forEach((line, i) => x.fillText(line, 500, top + tall + 78 + i * 54));
  return canvas;
}

const isPlain = (text: string) => !/[\u{1d400}-\u{1d7ff}\u2100-\u214f\uff01-\uff5e]/u.test(text);

start<Settings>({
  draw(s) {
    const picture = pin(s);
    const canvas = byId<HTMLCanvasElement>('pn-pin');
    const x = canvas.getContext('2d')!;
    x.imageSmoothingQuality = 'high';
    x.drawImage(picture, 0, 0, canvas.width, canvas.height);
    canvas.setAttribute('aria-label', `Pin with the headline ${words(s.text)} in ${s.font}`);
    byId('pn-title').textContent = s.title || 'Your pin title';
    byId('pn-board').textContent = convert('bold', s.board) || 'Board name';
    byId('m-title').innerHTML = meter('Title', size(s.title), 100);
    byId('m-about').innerHTML = meter('Description', size(s.about), 800);
    byId('m-board').innerHTML = meter('Board name', size(s.board), 50);
    const missing = s.title
      .toLowerCase()
      .split(/[^\p{L}\p{N}]+/u)
      .filter((word) => word.length > 3 && !s.about.toLowerCase().includes(word));
    byId('verdict').innerHTML = !isPlain(s.title + s.about)
      ? '<b>There is fancy text in the title or description.</b> Search may not read it. Keep the cursive on the picture.'
      : !s.title.trim()
        ? '<b>Add a plain title.</b> It is what people search for.'
        : missing.length
          ? `<b>The title is easy to search.</b> The description leaves out: ${escape([...new Set(missing)].slice(0, 4).join(', '))}.`
          : '<b>Title and description are plain and agree with each other.</b>';
  },
  buttons: {
    save: (s) =>
      s.text.trim()
        ? download(pin(s), s.text, 'pin', 'Pin saved at 1000 × 1500')
        : toast('Write a headline first'),
    title: (s) => copy(s.title, 'Pin title'),
    about: (s) => copy(s.about, 'Description'),
    board: (s) => copy(convert('bold', s.board), 'Board name'),
  },
});
