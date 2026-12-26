/** Feminine cursive tattoo generator: delicate lettering joined to a fine-line ornament, sized for a placement. */
import { toast } from 'theme/scripts/dom.js';
import { drawLetters, newCanvas, tint, trim } from './ink';
import { byId, download, report, stage, start, words } from './kit';
import { ornaments } from './ornaments';
import { length, onSkin, stencil, stencilPixels } from './skin-stage';

type Settings = {
  text: string;
  font: string;
  kind: string;
  ornament: string;
  spot: string;
  size: number;
  place: string;
  width: number;
  weight: number;
  slant: number;
  tone: string;
  ink: string;
  unit: string;
  white: boolean;
  mirror: boolean;
};

/** Starting widths in millimetres, for a first try at each placement. */
const places: Record<string, { from: number; to: number; note: string }> = {
  wrist: {
    from: 35,
    to: 55,
    note: 'A short word fits across the inner wrist. Leave space before the crease.',
  },
  ear: { from: 20, to: 35, note: 'Very little room behind the ear. Keep to a few letters.' },
  collar: { from: 80, to: 130, note: 'Follows the bone, so one line reads better than two.' },
  ribs: { from: 90, to: 170, note: 'Room for a full line. It moves as you breathe, so keep letters open.' },
  ankle: { from: 45, to: 75, note: 'Sits above the ankle bone. A small ornament at one end balances it.' },
  shoulder: { from: 80, to: 140, note: 'A broad, flat area that suits an ornament above or below the name.' },
};

const cache: { key: string; value?: ReturnType<typeof trim> } = { key: '' };
function design(s: Settings, target: number) {
  const key = JSON.stringify([
    s.text,
    s.font,
    s.ornament,
    s.spot,
    s.size,
    s.weight,
    s.slant,
    target,
    document.fonts.check(`20px "${s.font}"`),
  ]);
  if (cache.key === key) return cache.value!;
  const letters = drawLetters({
    text: words(s.text),
    font: s.font,
    target,
    weight: s.weight,
    slant: s.slant,
  });
  let value = trim(letters.canvas);
  if (s.ornament !== 'none') {
    const side = Math.min(letters.small * (1.4 + s.size / 22), target * 0.6);
    const gap = letters.small * 0.45;
    const both = s.spot === 'both';
    const across = s.spot === 'before' || s.spot === 'after' || both;
    const canvas = newCanvas(
      across ? letters.width + (side + gap) * (both ? 2 : 1) : Math.max(letters.width, side),
      across ? Math.max(letters.height, side) : letters.height + side + gap,
    );
    const x = canvas.getContext('2d')!;
    const middle = (canvas.height - side) / 2;
    const lettersX = across ? (s.spot === 'after' ? 0 : side + gap) : (canvas.width - letters.width) / 2;
    const lettersY = across ? (canvas.height - letters.height) / 2 : s.spot === 'above' ? side + gap : 0;
    x.drawImage(letters.canvas, lettersX, lettersY);
    x.lineCap = x.lineJoin = 'round';
    const line = Math.max(1, letters.small * (0.05 + s.weight * 0.012));
    const add = (left: number, top: number, flip = false) => {
      x.save();
      x.translate(left + (flip ? side : 0), top);
      x.scale(((flip ? -1 : 1) * side) / 100, side / 100);
      x.lineWidth = (line * 100) / side;
      x.stroke(new Path2D(ornaments[s.ornament]));
      x.restore();
    };
    if (s.spot === 'before' || both) add(0, middle, true);
    if (s.spot === 'after' || both) add(canvas.width - side, middle);
    if (s.spot === 'above') add((canvas.width - side) / 2, 0);
    if (s.spot === 'below') add((canvas.width - side) / 2, letters.height + gap);
    value = trim(canvas);
  }
  cache.key = key;
  cache.value = value;
  return value;
}

start<Settings>({
  draw(s) {
    const { x, width, height } = stage();
    if (!width) return;
    const made = design(s, 900);
    onSkin(x, width, height, tint(made.canvas, s.ink), s.tone, length(s.width, s.unit));
    const { from, to, note } = places[s.place];
    const fits =
      s.width < from
        ? 'Smaller than usual here.'
        : s.width > to
          ? 'Larger than usual here.'
          : 'A good starting size here.';
    report(
      'place',
      `<b>${fits} ${length(from, s.unit)} to ${length(to, s.unit)}</b>${note} At this width the design is ${length((s.width * made.height) / made.width, s.unit)} tall.`,
    );
    byId('cv').setAttribute(
      'aria-label',
      `${words(s.text)} in ${s.font} with ${s.ornament === 'none' ? 'no ornament' : `a ${s.ornament}`}, ${length(s.width, s.unit)} wide`,
    );
  },
  readout: { width: (v, s) => length(v, s.unit), size: (v) => `${v}` },
  buttons: {
    async stencil(s) {
      if (!s.text.trim()) return toast('Write a name or word first');
      await download(
        await stencil(design(s, stencilPixels(s.width)), s.width, s.ink, s.white, s.mirror),
        s.text,
        'feminine-tattoo',
        'Stencil saved. Print it at 100%.',
      );
    },
  },
});
