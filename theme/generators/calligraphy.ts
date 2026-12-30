/** Cursive calligraphy generator: a broad nib swept over a script at a chosen angle and width, as artwork or a practice sheet. */
import { flourish, fontOf, newCanvas } from './ink';
import { byId, download, showPicture, start, words } from './kit';

type Settings = {
  text: string;
  font: string;
  kind: string;
  view: string;
  nib: number;
  angle: number;
  slant: number;
  ink: string;
  paper: string;
  guides: boolean;
  flourish: boolean;
};

const inks: Record<string, [string, string, string]> = {
  black: ['#1a1216', '#1a1216', '#1a1216'],
  wine: ['#8c1033', '#4d0a1f', '#8c1033'],
  gold: ['#8a6128', '#e9cd84', '#94692e'],
  walnut: ['#6b4327', '#3a2415', '#7d5233'],
  blue: ['#26357f', '#121b4a', '#2b3f97'],
};
const papers: Record<string, string> = { white: '#ffffff', cream: '#fbf4e4', wine: '#3d0618', clear: '' };

interface Line {
  x: CanvasRenderingContext2D;
  text: string;
  font: string;
  z: number;
  left: number;
  y: number;
}
/** Paints the words many times along the edge of the nib, which is how a flat pen lays down ink. */
function sweep({ x, text, font, z, left, y }: Line, s: Settings) {
  const reach = (z * s.nib) / 1000;
  const angle = (s.angle * Math.PI) / 180;
  const steps = Math.max(1, Math.ceil(reach / Math.max(1, z * 0.004)));
  x.font = fontOf(font, z);
  x.textAlign = 'left';
  for (let i = 0; i <= steps; i++) {
    const at = reach * (i / steps - 0.5);
    x.save();
    x.translate(left + Math.cos(angle) * at, y - Math.sin(angle) * at);
    x.transform(1, 0, -Math.tan((s.slant * Math.PI) / 180), 1, 0, 0);
    x.fillText(text, 0, 0);
    x.restore();
  }
}
const heights = (x: CanvasRenderingContext2D) => ({
  up: x.measureText('l').actualBoundingBoxAscent,
  mid: x.measureText('x').actualBoundingBoxAscent,
  down: x.measureText('g').actualBoundingBoxDescent,
});
function guide(x: CanvasRenderingContext2D, from: number, to: number, y: number, colour: string) {
  const { up, mid, down } = heights(x);
  x.save();
  x.strokeStyle = colour;
  x.lineWidth = Math.max(1, up / 90);
  for (const line of [0, -mid, -up, down]) {
    x.setLineDash(line === 0 ? [] : [up / 14, up / 14]);
    x.beginPath();
    x.moveTo(from, y + line);
    x.lineTo(to, y + line);
    x.stroke();
  }
  // Slope lines at 55 degrees to the baseline, a common copperplate angle.
  x.setLineDash([]);
  x.globalAlpha = 0.45;
  const lean = Math.tan((35 * Math.PI) / 180);
  x.beginPath();
  x.rect(from, y - up, to - from, up + down);
  x.clip();
  for (let at = from - up; at < to + up; at += up * 0.9) {
    x.beginPath();
    x.moveTo(at - down * lean, y + down);
    x.lineTo(at + up * lean, y - up);
    x.stroke();
  }
  x.restore();
}
const ramp = (x: CanvasRenderingContext2D, w: number, h: number, name: string) => {
  const fill = x.createLinearGradient(0, 0, w * 0.6, h);
  inks[name].forEach((colour, i) => fill.addColorStop(i / 2, colour));
  return fill;
};

function artwork(s: Settings, clear = false) {
  const lines = words(s.text).split('\n');
  const z = 300;
  const probe = newCanvas(1, 1).getContext('2d')!;
  probe.font = fontOf(s.font, z);
  const sizes = lines.map((line) => probe.measureText(line));
  const { up, down } = heights(probe);
  const wide = Math.max(...sizes.map((m) => Math.max(m.width, m.actualBoundingBoxRight)), 1);
  const lean = Math.abs(Math.tan((s.slant * Math.PI) / 180)) * z;
  const pad = z * 0.55 + lean;
  const top = Math.max(up, sizes[0].actualBoundingBoxAscent) + z * 0.4;
  const gap = z * 1.45;
  const last = top + (lines.length - 1) * gap;
  const canvas = newCanvas(
    wide + pad * 2,
    last + Math.max(down, sizes[sizes.length - 1].actualBoundingBoxDescent) + z * (s.flourish ? 0.85 : 0.4),
  );
  const x = canvas.getContext('2d')!;
  if (papers[s.paper] && !clear) {
    x.fillStyle = papers[s.paper];
    x.fillRect(0, 0, canvas.width, canvas.height);
  }
  x.font = fontOf(s.font, z);
  const fill = ramp(x, canvas.width, canvas.height, s.ink);
  lines.forEach((line, i) => {
    const y = top + i * gap;
    if (s.guides) guide(x, 0, canvas.width, y, s.paper === 'wine' ? '#f7d9d566' : '#2348e055');
    x.fillStyle = fill;
    sweep({ x, text: line, font: s.font, z, left: pad + (wide - sizes[i].width) / 2, y }, s);
  });
  if (s.flourish) flourish(x, pad, pad + wide, last + down + z * 0.3, z, (z * s.nib) / 4000);
  return canvas;
}

/** An A4 page at 150 dpi: one solid model line, then paler lines to write over, then empty guides. */
function practice(s: Settings) {
  const canvas = newCanvas(1240, 1754);
  const x = canvas.getContext('2d')!;
  x.fillStyle = '#fff';
  x.fillRect(0, 0, 1240, 1754);
  const text = words(s.text).replace(/\n/g, ' ');
  x.font = fontOf(s.font, 100);
  const m = x.measureText(text);
  const z = Math.min(170, (100 * 1020) / Math.max(m.width, m.actualBoundingBoxRight));
  x.font = fontOf(s.font, z);
  const { up, down } = heights(x);
  const step = Math.max((up + down) * 1.32, 130);
  let row = 0;
  for (let y = 130 + up; y + down < 1660; y += step, row++) {
    guide(x, 90, 1150, y, '#2348e066');
    if (row > 3) continue;
    // Tint a separate layer, so overlapping passes of the nib do not build up.
    const layer = newCanvas(1240, step + down);
    const l = layer.getContext('2d')!;
    l.fillStyle = '#0f172e';
    sweep({ x: l, text, font: s.font, z, left: 110, y: up + 10 }, s);
    x.globalAlpha = row ? 0.2 : 1;
    x.drawImage(layer, 0, y - up - 10);
    x.globalAlpha = 1;
  }
  x.fillStyle = '#735a61';
  x.font = '500 20px "Instrument Sans", sans-serif';
  x.fillText(`${s.font}, nib at ${s.angle}°. Trace the pale lines, then write your own below.`, 90, 1706);
  return canvas;
}

start<Settings>({
  draw(s) {
    const made = s.view === 'sheet' ? practice(s) : artwork(s);
    const clear = s.view !== 'sheet' && s.paper === 'clear';
    byId('stage').style.background =
      s.view === 'sheet'
        ? ''
        : clear
          ? 'repeating-conic-gradient(#ece7e8 0 25%, #fff 0 50%) 0 0/20px 20px'
          : papers[s.paper];
    showPicture(made, s.view === 'sheet' ? 0.95 : 0.98);
    byId('cv').setAttribute('aria-label', `${words(s.text)} in ${s.font}, nib at ${s.angle} degrees`);
  },
  readout: {
    nib: (v) => (v ? `${v}` : 'Off'),
    angle: (v) => `${v}°`,
    slant: (v) => `${v}°`,
  },
  buttons: {
    save: (s) =>
      download(
        s.view === 'sheet' ? practice(s) : artwork(s),
        s.text,
        s.view === 'sheet' ? 'practice-sheet' : 'calligraphy',
      ),
  },
});
