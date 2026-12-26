/** Stroke: a cursive line drawn from maths, so the pen itself can be shown writing, tilting and joining. */
import { all, choose, cssColour, esc, fitCanvas, one, type VisualModule } from './shared';

interface Config {
  mode: 'write' | 'nib' | 'slant';
  /** Letters built from loops: e and l make loops, u makes cups, n makes arches. */
  word: string;
  value: number;
  notes: [number, string, string][];
  tools?: { label: string; nib: number; flat: number }[];
}
interface Point {
  x: number;
  y: number;
}

/** Heights are in x-heights; each letter starts and ends on the baseline, so any letters join. */
export function pathOf(word: string): Point[] {
  // The first stroke leaves the baseline level, so it runs straight into the first letter.
  const points: Point[] = [];
  for (let i = 0; i < 12; i++) points.push({ x: -0.6 + i * 0.05, y: 0.16 * (1 - i / 12) ** 2 });
  let start = 0;
  for (const letter of word) {
    const loop = letter === 'e' || letter === 'l';
    const height = letter === 'l' ? 2.3 : 1;
    const step = letter === 'l' ? 1.05 : 0.95;
    const turns = loop ? 1 : 2;
    const reach = loop ? (letter === 'l' ? 0.46 : 0.36) : 0.06;
    for (let i = 1; i <= 90; i++) {
      const t = (i / 90) * Math.PI * 2 * turns;
      const share = i / 90;
      points.push({
        x: start + step * (loop ? 1 : 1.5) * share + Math.sin(t) * (loop ? reach : -reach),
        y: (height * (1 - Math.cos(t))) / 2,
      });
    }
    start += step * (loop ? 1 : 1.5);
  }
  for (let i = 1; i <= 14; i++) points.push({ x: start + i * 0.05, y: 0.45 * (i / 14) ** 2 });
  return points;
}

const settings = {
  write: { label: 'Move the pen', min: 0, max: 100, unit: '%' },
  nib: { label: 'Nib angle', min: 0, max: 90, unit: '°' },
  slant: { label: 'Slant from upright', min: -10, max: 50, unit: '°' },
};
const note = (notes: Config['notes'], value: number) => {
  const [, title, text] = notes.find(([upTo]) => value <= upTo) ?? notes[notes.length - 1];
  return `<strong>${esc(title)}</strong> ${esc(text)}`;
};

export default {
  html({ mode, value, notes, tools }) {
    const { label, min, max, unit } = settings[mode];
    return `<div class="scene"><canvas class="pen" role="img" aria-label="A cursive line"></canvas></div>${tools ? `<div class="options" role="group">${tools.map((tool, i) => `<button type="button" aria-pressed="${i === 0}">${esc(tool.label)}</button>`).join('')}</div>` : ''}<label class="slide"><span>${label}</span><output>${value}${unit}</output><input type="range" min="${min}" max="${max}" value="${value}"></label><p class="told plain" aria-live="polite">${note(notes, value)}</p>`;
  },
  wire(root, { mode, word, notes, tools }) {
    const canvas = one<HTMLCanvasElement>(root, 'canvas');
    const input = one<HTMLInputElement>(root, 'input');
    const buttons = all(root, '.options button');
    const points = pathOf(word);
    const end = points[points.length - 1].x;
    let tool = tools?.[0] ?? {
      label: '',
      nib: mode === 'nib' ? 0.2 : 0.09,
      flat: mode === 'nib' ? 0.02 : 0.09,
    };
    const draw = () => {
      const value = Number(input.value);
      const { context: x, width, height } = fitCanvas(canvas);
      const lean = mode === 'slant' ? Math.tan((value * Math.PI) / 180) : 0.35;
      const unit = Math.min(width / (end + 2.6), height / 3.9);
      const at = ({ x: px, y }: Point): [number, number] => [
        (width - end * unit) / 2 + (px + (y - 0.6) * lean) * unit,
        height * 0.76 - y * unit,
      ];
      x.lineCap = x.lineJoin = 'round';
      x.strokeStyle = cssColour('--line');
      x.lineWidth = 1.2;
      for (const y of [0, 1, 2.3]) {
        x.beginPath();
        x.moveTo(12, at({ x: 0, y })[1]);
        x.lineTo(width - 12, at({ x: 0, y })[1]);
        x.stroke();
      }
      const ink = cssColour('--hi');
      const last =
        mode === 'write' ? Math.max(1, Math.round((points.length - 1) * (value / 100))) : points.length - 1;
      const angle = ((mode === 'nib' ? value : 45) * Math.PI) / 180;
      if (mode === 'write') {
        x.strokeStyle = cssColour('--tint');
        x.lineWidth = tool.nib * unit;
        x.beginPath();
        points.forEach((point) => x.lineTo(...at(point)));
        x.stroke();
      }
      x.strokeStyle = x.fillStyle = ink;
      if (tool.flat < tool.nib) {
        // A flat nib leaves a sliver between its edge at one point and the next.
        const half = (tool.nib * unit) / 2;
        const [nx, ny] = [Math.cos(angle) * half, -Math.sin(angle) * half];
        x.lineWidth = tool.flat * unit;
        for (let i = 1; i <= last; i++) {
          const [ax, ay] = at(points[i - 1]);
          const [bx, by] = at(points[i]);
          x.beginPath();
          x.moveTo(ax + nx, ay + ny);
          x.lineTo(bx + nx, by + ny);
          x.lineTo(bx - nx, by - ny);
          x.lineTo(ax - nx, ay - ny);
          x.closePath();
          x.fill();
          x.stroke();
        }
      } else {
        x.lineWidth = tool.nib * unit;
        x.beginPath();
        points.slice(0, last + 1).forEach((point) => x.lineTo(...at(point)));
        x.stroke();
      }
      if (mode === 'write') {
        const [px, py] = at(points[last]);
        x.save();
        x.translate(px, py);
        x.rotate(-0.6);
        x.fillStyle = cssColour('--ink');
        x.beginPath();
        x.moveTo(0, 0);
        x.lineTo(12, -6);
        x.lineTo(62, -6);
        x.lineTo(62, 6);
        x.lineTo(12, 6);
        x.closePath();
        x.fill();
        x.restore();
      }
      one(root, 'output').textContent = `${value}${settings[mode].unit}`;
      const told = one(root, '.told');
      const next = note(notes, value);
      if (told.innerHTML !== next) told.innerHTML = next;
    };
    input.oninput = draw;
    buttons.forEach(
      (button, i) =>
        (button.onclick = () => {
          tool = tools![i];
          choose(buttons, i);
          draw();
        }),
    );
    new ResizeObserver(draw).observe(canvas);
    new MutationObserver(draw).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
  },
} satisfies VisualModule<Config>;
