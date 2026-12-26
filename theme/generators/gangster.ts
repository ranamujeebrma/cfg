/** Gangster cursive generator: heavy script with block shadow, outline, grey fade and highlights, on paper, a wall or skin. */
import { drawLetters, flourish, isDark, newCanvas, skin, trim } from './ink';
import { byId, download, stage, start, words } from './kit';
import { shadeLetters } from './shading';

type Settings = {
  text: string;
  font: string;
  kind: string;
  view: string;
  curve: number;
  weight: number;
  slant: number;
  depth: number;
  angle: number;
  shadow: boolean;
  outline: boolean;
  fade: boolean;
  highlight: boolean;
  banner: boolean;
  palette: string;
  tone: string;
};

const palettes: Record<string, { dark: string; light: string; edge: string }> = {
  grey: { dark: '#17131a', light: '#d9d5da', edge: '#ffffff' },
  wine: { dark: '#4d0a1f', light: '#f0b9bd', edge: '#fff4f0' },
  gold: { dark: '#3b2407', light: '#ecc873', edge: '#fff5da' },
  blue: { dark: '#0f1c4d', light: '#a9c0ee', edge: '#ffffff' },
};

/** A tapering stroke with a curl under each end of the words, like the tails sign painters add. */
function tails(source: HTMLCanvasElement, small: number, colour: string) {
  const extra = small * 1.7;
  const canvas = newCanvas(source.width, source.height + extra);
  const x = canvas.getContext('2d')!;
  x.fillStyle = x.strokeStyle = colour;
  const y = source.height + extra * 0.3;
  flourish(x, source.width * 0.12, source.width * 0.88, y, small * 2.4, small * 0.09);
  x.lineCap = 'round';
  x.lineWidth = small * 0.1;
  for (const side of [-1, 1]) {
    const at = source.width / 2 + side * source.width * 0.36;
    x.beginPath();
    x.moveTo(at, y);
    x.bezierCurveTo(
      at + side * small * 1.3,
      y - small * 0.4,
      at + side * small * 1.4,
      y + small * 0.9,
      at + side * small * 0.5,
      y + small * 0.7,
    );
    x.bezierCurveTo(
      at + side * small * 0.1,
      y + small * 0.6,
      at + side * small * 0.4,
      y + small * 0.2,
      at + side * small * 0.75,
      y + small * 0.4,
    );
    x.stroke();
  }
  x.drawImage(source, 0, 0);
  return canvas;
}

function make(s: Settings, target: number) {
  const letter = {
    text: words(s.text),
    font: s.font,
    target,
    weight: s.weight,
    slant: s.slant,
    curve: s.curve,
    lineGap: 1.05,
  };
  const colours = s.view === 'skin' ? { ...palettes.grey, light: '#a7a2a8', edge: '' } : palettes[s.palette];
  // On skin there is no white ink, so the outer edge is left as bare skin.
  if (s.view === 'skin') {
    const drawn = shadeLetters(letter, {
      shadow: s.shadow,
      depth: s.depth / 100,
      angle: s.angle,
      outline: false,
      fade: s.fade,
      highlight: false,
      dark: colours.dark,
      light: colours.light,
      edge: '',
    });
    const done = s.banner ? tails(drawn.canvas, drawn.small, colours.dark) : drawn.canvas;
    return trim(done).canvas;
  }
  const drawn = shadeLetters(letter, {
    shadow: s.shadow,
    depth: s.depth / 100,
    angle: s.angle,
    outline: s.outline,
    fade: s.fade,
    highlight: s.highlight,
    ...colours,
  });
  return trim(s.banner ? tails(drawn.canvas, drawn.small, colours.dark) : drawn.canvas).canvas;
}

/** Painted brick, drawn once per size. */
let brick: HTMLCanvasElement | null = null;
function wall(w: number, h: number) {
  if (brick && brick.width === Math.round(w) && brick.height === Math.round(h)) return brick;
  brick = newCanvas(w, h);
  const x = brick.getContext('2d')!;
  x.fillStyle = '#a89a90';
  x.fillRect(0, 0, w, h);
  const bw = 74;
  const bh = 26;
  for (let row = 0; row * bh < h; row++)
    for (let col = -1; col * bw < w + bw; col++) {
      const v = Math.sin(row * 91.7 + col * 47.3) * 0.5 + 0.5;
      x.fillStyle = `rgb(${196 + v * 22} ${184 + v * 20} ${172 + v * 20})`;
      x.fillRect(col * bw + (row % 2 ? bw / 2 : 0) + 1.5, row * bh + 1.5, bw - 3, bh - 3);
    }
  return brick;
}

start<Settings>({
  draw(s) {
    const { x, width: w, height: h } = stage();
    if (!w) return;
    const made = make(s, 1100);
    if (s.view === 'wall') x.drawImage(wall(w, h), 0, 0);
    else if (s.view === 'skin') skin(x, w, h, s.tone);
    else {
      x.fillStyle = '#fbfaf7';
      x.fillRect(0, 0, w, h);
    }
    const scale = Math.min((w * 0.86) / made.width, (h * 0.78) / made.height);
    if (s.view === 'skin') {
      x.globalCompositeOperation = 'multiply';
      x.globalAlpha = isDark(s.tone) ? 1 : 0.92;
    }
    x.drawImage(
      made,
      (w - made.width * scale) / 2,
      (h - made.height * scale) / 2,
      made.width * scale,
      made.height * scale,
    );
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
    byId('cv').setAttribute('aria-label', `${words(s.text)} in shaded ${s.font}`);
  },
  readout: {
    curve: (v) => (v ? `${v > 0 ? 'Arch' : 'Dip'} ${Math.abs(v)}` : 'Straight'),
    depth: (v) => `${v}%`,
    angle: (v) => `${v}°`,
  },
  buttons: {
    save: (s) =>
      download(
        make({ ...s, view: 'paper' }, 2400),
        s.text,
        'gangster-cursive',
        'PNG saved with a clear background',
      ),
    sketch(s) {
      // Letter outlines only, for tracing or a stencil.
      const drawn = drawLetters({
        text: words(s.text),
        font: s.font,
        target: 2400,
        weight: s.weight,
        slant: s.slant,
        curve: s.curve,
        outline: true,
        lineGap: 1.05,
      });
      const canvas = newCanvas(drawn.width + 160, drawn.height + 160);
      const x = canvas.getContext('2d')!;
      x.fillStyle = '#fff';
      x.fillRect(0, 0, canvas.width, canvas.height);
      x.drawImage(drawn.canvas, 80, 80);
      return download(canvas, s.text, 'outline', 'Outline saved');
    },
  },
});
