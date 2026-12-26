/** Hotspots: a word in a script font with numbered points measured from the font itself. */
import { all, choose, esc, face, loadFont, makeCanvas, one, type VisualModule } from './shared';

interface Config {
  text: string;
  font: string;
  guides?: boolean;
  ground?: string;
  points: { at: number; side: 'top' | 'mid' | 'base' | 'drop' | 'join'; title: string; text: string }[];
}

const SIZE = 200;

/** The highest and lowest inked points of some text between two columns, measured from its start on the baseline. */
function inkOf(text: string, font: string, from = -SIZE, to = SIZE * 2) {
  const side = SIZE * 3;
  const context = makeCanvas(side, side).getContext('2d', { willReadFrequently: true })!;
  context.font = `${SIZE}px "${font}", cursive`;
  context.fillText(text, -from, SIZE * 1.7);
  const { data } = context.getImageData(0, 0, side, side);
  const middle = (y: number) => {
    let [first, last] = [-1, -1];
    for (let x = 0; x < Math.min(side, to - from); x++) {
      if (data[(y * side + x) * 4 + 3] < 128) continue;
      if (first < 0) first = x;
      last = x;
    }
    return first < 0 ? undefined : { x: (first + last) / 2 + from, y: y - SIZE * 1.7 };
  };
  let top: ReturnType<typeof middle>;
  let low: ReturnType<typeof middle>;
  for (let y = 0; y < side && !top; y++) top = middle(y);
  for (let y = side - 1; y > 0 && !low; y--) low = middle(y);
  return { top: top ?? { x: 0, y: -SIZE / 2 }, low: low ?? { x: 0, y: 0 } };
}

export default {
  html: ({ text, font, points, ground }) =>
    `<div class="scene" style="${ground ? `background:${ground};color:#2b1712` : ''}"><div class="word"><svg viewBox="0 0 600 300" aria-label="${esc(text)}" role="img"><g class="guides"></g><text style="${face(font)}font-size:${SIZE}px" x="60" y="190" fill="currentColor">${esc(text)}</text></svg>${points
      .map(
        (_, i) => `<button type="button" class="dot" aria-label="${esc(points[i].title)}">${i + 1}</button>`,
      )
      .join('')}</div></div><ol class="keys">${points
      .map(
        ({ title }, i) =>
          `<li><button type="button" aria-pressed="${i === 0}"><b>${i + 1}</b>${esc(title)}</button></li>`,
      )
      .join('')}</ol><p class="told plain" aria-live="polite">${esc(points[0].text)}</p>`,
  wire(root, { text, font, points, guides }) {
    const dots = all(root, '.dot');
    const keys = all(root, '.keys button');
    const show = (index: number) => {
      choose(dots, index);
      choose(keys, index);
      one(root, '.told').textContent = points[index].text;
    };
    dots.forEach((dot, i) => (dot.onclick = () => show(i)));
    keys.forEach((key, i) => (key.onclick = () => show(i)));
    show(0);
    loadFont(font, text).then(() => {
      const context = makeCanvas(1, 1).getContext('2d')!;
      context.font = `${SIZE}px "${font}", cursive`;
      const whole = context.measureText(text);
      const pad = 40;
      const room = guides ? 90 : pad;
      const left = pad + Math.max(0, whole.actualBoundingBoxLeft);
      const width = left + Math.max(whole.width, whole.actualBoundingBoxRight) + room;
      const up =
        Math.max(whole.actualBoundingBoxAscent, context.measureText('l').actualBoundingBoxAscent) + pad;
      const height =
        up +
        Math.max(whole.actualBoundingBoxDescent, context.measureText('g').actualBoundingBoxDescent) +
        pad;
      const svg = root.querySelector('svg')!;
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      const word = svg.querySelector('text')!;
      word.setAttribute('x', String(left));
      word.setAttribute('y', String(up));
      if (guides) {
        const lines: [string, number][] = [
          ['ascender', -context.measureText('l').actualBoundingBoxAscent],
          ['x-height', -context.measureText('x').actualBoundingBoxAscent],
          ['baseline', 0],
          ['descender', context.measureText('g').actualBoundingBoxDescent],
        ];
        svg.querySelector('.guides')!.innerHTML = lines
          .map(
            ([name, y]) =>
              `<line x1="0" x2="${width}" y1="${up + y}" y2="${up + y}"/><text x="${width - 6}" y="${up + y - 5}" text-anchor="end">${name}</text>`,
          )
          .join('');
      }
      points.forEach(({ at, side }, i) => {
        const start = context.measureText(text.slice(0, at)).width;
        const { width: advance } = context.measureText(text[at]);
        const ink = inkOf(text[at], font);
        // Some scripts reshape a letter inside a word, so tails are measured in place.
        const tail = inkOf(text, font, start - SIZE / 2, start + advance).low;
        const [x, y] = {
          top: [start + ink.top.x, ink.top.y - 20],
          mid: [start + advance / 2, ink.top.y / 2],
          base: [start + advance / 2, 22],
          drop: [tail.x, tail.y + 20],
          join: [start + advance, 24],
        }[side];
        dots[i].style.left = `${(((left + x) / width) * 100).toFixed(2)}%`;
        dots[i].style.top = `${Math.min(94, Math.max(6, ((up + y) / height) * 100)).toFixed(2)}%`;
      });
      root.classList.add('ready');
    });
  },
} satisfies VisualModule<Config>;
