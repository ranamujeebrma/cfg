/** Cursive tattoo generator: lettering at real size on a forearm, on skin, on paper or on the visitor's own photo. */
import { toast } from 'theme/scripts/dom.js';
import { drawLetters, newCanvas, shade, tint, type Drawn } from './ink';
import { byId, download, report, stage, start, words } from './kit';
import { length, onSkin, ruler, stencil, stencilPixels } from './skin-stage';

type Settings = {
  text: string;
  font: string;
  kind: string;
  view: string;
  unit: string;
  width: number;
  curve: number;
  weight: number;
  slant: number;
  turn: number;
  zoom: number;
  outline: boolean;
  flourish: boolean;
  mirror: boolean;
  white: boolean;
  ink: string;
  tone: string;
  armX: number;
  armY: number;
  photoX: number;
  photoY: number;
};

let photo: HTMLCanvasElement | null = null;
/** Where the lettering sits on the stage, for dragging. */
let box: { cx: number; cy: number; w: number; h: number; turn: number } | null = null;

const lettering = (s: Settings, target: number) =>
  drawLetters({
    text: words(s.text),
    font: s.font,
    target,
    weight: s.weight,
    slant: s.slant,
    curve: s.curve,
    outline: s.outline,
    flourish: s.flourish,
  });

function paint(s: Settings, canvas?: HTMLCanvasElement, scale?: number) {
  const { x, width: w, height: h } = stage(canvas, scale);
  if (!w || !h) return;
  const made = lettering(s, 1100);
  const ink = tint(made.canvas, s.ink);
  const label = length(s.width, s.unit);
  box = null;
  if (s.view === 'skin') onSkin(x, w, h, ink, s.tone, label);
  else if (s.view === 'stencil') paper(x, w, h, ink, s, label);
  else {
    let cx = w / 2;
    let cy = h / 2;
    let wide: number;
    if (s.view === 'photo') {
      if (!photo) return;
      const fit = Math.min(w / photo.width, h / photo.height);
      const pw = photo.width * fit;
      const ph = photo.height * fit;
      x.drawImage(photo, (w - pw) / 2, (h - ph) / 2, pw, ph);
      x.beginPath();
      x.rect((w - pw) / 2, (h - ph) / 2, pw, ph);
      x.clip();
      wide = (pw * s.zoom) / 100;
      cx += s.photoX * pw;
      cy += s.photoY * ph;
    } else {
      const mm = w / 235;
      arm(x, w, h, mm, s.tone);
      wide = s.width * mm;
      cx = w * 0.44 + s.armX * mm;
      cy = h / 2 + s.armY * mm;
    }
    const tall = (wide * made.height) / made.width;
    x.save();
    x.translate(cx, cy);
    x.rotate((s.turn * Math.PI) / 180);
    x.globalCompositeOperation = 'multiply';
    x.globalAlpha = 0.9;
    x.drawImage(ink, -wide / 2, -tall / 2, wide, tall);
    x.restore();
    box = { cx, cy, w: wide, h: tall, turn: s.turn };
  }
  check(s, made);
}

function paper(
  x: CanvasRenderingContext2D,
  w: number,
  h: number,
  ink: HTMLCanvasElement,
  s: Settings,
  label: string,
) {
  const scale = Math.min((w * 0.78) / s.width, (h * 0.66) / ((s.width * ink.height) / ink.width));
  const wide = s.width * scale;
  const tall = (wide * ink.height) / ink.width;
  const square = (s.unit === 'in' ? 25.4 : 10) * scale;
  x.fillStyle = '#fffdfb';
  x.fillRect(0, 0, w, h);
  x.fillStyle = '#f0dfdc';
  for (let a = ((w - wide) / 2) % square; a < w; a += square) x.fillRect(a, 0, 1, h);
  for (let b = ((h + tall) / 2) % square; b < h; b += square) x.fillRect(0, b, w, 1);
  x.drawImage(ink, (w - wide) / 2, (h - tall) / 2, wide, tall);
  ruler(x, w / 2, Math.min((h + tall) / 2 + 34, h - 40), wide, label, '#6d3344');
}

/** Inner forearm, elbow on the left and wrist on the right. `mm` is pixels per millimetre. */
function arm(x: CanvasRenderingContext2D, w: number, h: number, mm: number, tone: string) {
  const X = (v: number) => v * mm;
  const Y = (v: number) => h / 2 + v * mm;
  const shape = new Path2D();
  shape.moveTo(X(-5), Y(-47));
  shape.bezierCurveTo(X(50), Y(-53), X(110), Y(-40), X(172), Y(-29));
  shape.bezierCurveTo(X(192), Y(-27), X(205), Y(-38), X(240), Y(-50));
  shape.lineTo(X(240), Y(43));
  shape.bezierCurveTo(X(212), Y(39), X(196), Y(28), X(172), Y(28));
  shape.bezierCurveTo(X(110), Y(37), X(50), Y(50), X(-5), Y(46));
  shape.closePath();
  x.save();
  x.translate(0, 9 * mm);
  x.globalAlpha = 0.16;
  x.fillStyle = '#3d0618';
  x.fill(shape);
  x.restore();
  x.save();
  x.clip(shape);
  const light = x.createLinearGradient(0, Y(-50), 0, Y(50));
  [
    [0, -0.1],
    [0.2, 0.1],
    [0.52, 0],
    [0.82, -0.16],
    [1, -0.34],
  ].forEach(([at, amount]) => light.addColorStop(at, shade(tone, amount)));
  x.fillStyle = light;
  x.fillRect(0, 0, w, h);
  x.lineCap = 'round';
  x.strokeStyle = shade(tone, -0.3);
  for (const [at, alpha, line] of [
    [178, 0.5, 0.7],
    [182.5, 0.35, 0.55],
  ]) {
    x.globalAlpha = alpha;
    x.lineWidth = line * mm;
    x.beginPath();
    x.moveTo(X(at), Y(-24));
    x.quadraticCurveTo(X(at + 4), Y(0), X(at - 1), Y(23));
    x.stroke();
  }
  x.globalAlpha = 0.2;
  x.lineWidth = 1.1 * mm;
  for (const b of [-5, 4]) {
    x.beginPath();
    x.moveTo(X(140), Y(b * 1.3));
    x.quadraticCurveTo(X(160), Y(b), X(177), Y(b * 0.9));
    x.stroke();
  }
  x.globalAlpha = 0.28;
  x.lineWidth = 0.8 * mm;
  x.beginPath();
  x.moveTo(X(188), Y(4));
  x.bezierCurveTo(X(203), Y(4), X(216), Y(-6), X(228), Y(-26));
  x.stroke();
  x.restore();
}

/** Reads the real height of the lowercase letters and says whether they are likely to stay open. */
function check(s: Settings, made: Drawn) {
  const mm = (made.small / made.width) * s.width;
  const need = Math.ceil((s.width * 5) / mm / 5) * 5;
  const figure = s.unit === 'in' ? `${(mm / 25.4).toFixed(2)} in` : `${mm.toFixed(1)} mm`;
  const advice =
    mm < 5
      ? 'Too small to stay clear. The loops may fill in over time.'
      : mm < 7
        ? 'Fine for plain scripts. Give delicate ones more room.'
        : 'Good room for the loops to stay open.';
  report(
    'size',
    `<b>${/\p{Ll}/u.test(words(s.text)) ? 'Lowercase letters' : 'Letters'}: ${figure} tall</b>${advice}${mm < 5 ? `<br><button type="button" class="line" id="grow">${need > 300 ? 'Split into lines' : `Make it ${length(need, s.unit)} wide`}</button>` : ''}`,
  );
  const button = document.getElementById('grow');
  if (button)
    button.onclick = () => {
      if (need <= 300) return tool.set({ width: need });
      const list = s.text.trim().split(/\s+/);
      if (list.length < 2) return toast('Try a plainer script or fewer letters');
      const count = Math.min(s.text.trim().split('\n').length + 1, list.length);
      const each = list.join(' ').length / count;
      const lines = [''];
      for (const word of list) {
        const last = lines[lines.length - 1];
        if (last && `${last}${word}`.length > each && lines.length < count) lines.push(word);
        else lines[lines.length - 1] = `${last} ${word}`.trim();
      }
      tool.set({ text: lines.join('\n') });
    };
}

const canvas = byId<HTMLCanvasElement>('cv');
const tool = start<Settings>({
  draw: (s) => paint(s),
  update(s) {
    const placed = s.view === 'arm' || s.view === 'photo';
    const waiting = s.view === 'photo' && !photo;
    byId('drop').hidden = !waiting;
    canvas.hidden = waiting;
    byId('hint').hidden = !placed || waiting;
    byId('hint').textContent =
      s.view === 'photo' ? 'Drag the words into place' : 'Drag to place. Drawn to scale on an adult forearm.';
    canvas.classList.toggle('grab', placed);
    canvas.setAttribute(
      'aria-label',
      `${words(s.text)} in ${s.font}, ${length(s.width, s.unit)} wide${placed ? '. Use the arrow keys to move it.' : ''}`,
    );
  },
  readout: {
    width: (v, s) => length(v, s.unit),
    curve: (v) => (v ? `${v > 0 ? 'Arch' : 'Dip'} ${Math.abs(v)}` : 'Straight'),
    turn: (v) => `${v}°`,
  },
  buttons: {
    async stencil(s) {
      if (!s.text.trim()) return toast('Write your words first');
      await download(
        await stencil(lettering(s, stencilPixels(s.width)), s.width, s.ink, s.white, s.mirror),
        s.text,
        'tattoo-stencil',
        'Stencil saved. Print it at 100%.',
      );
    },
    async preview(s) {
      if (s.view === 'photo' && !photo) return toast('Choose a photo first');
      const copy = newCanvas(1, 1);
      paint(s, copy, Math.max(2, 1600 / byId('stage').clientWidth));
      await download(copy, s.text, 'tattoo-preview', 'Preview saved');
    },
  },
});

async function take(file?: File | null) {
  if (!file) return;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
    photo = newCanvas(bitmap.width * scale, bitmap.height * scale);
    photo.getContext('2d')!.drawImage(bitmap, 0, 0, photo.width, photo.height);
    tool.set({ view: 'photo', photoX: 0, photoY: 0 });
  } catch {
    toast('That file could not be opened as a photo');
  }
}
const file = byId<HTMLInputElement>('file');
byId('choose').onclick = () => file.click();
file.onchange = () => {
  take(file.files?.[0]);
  file.value = '';
};
const board = byId('stage');
board.ondragover = (event) => event.preventDefault();
board.ondrop = (event) => {
  event.preventDefault();
  take(event.dataTransfer?.files[0]);
};

/* Dragging: a touch on the words moves them, a touch anywhere else still scrolls the page. */
let held: [number, number] | null = null;
const hits = (event: { clientX: number; clientY: number }) => {
  if (!box) return false;
  const area = canvas.getBoundingClientRect();
  const turn = (-box.turn * Math.PI) / 180;
  const dx = event.clientX - area.left - box.cx;
  const dy = event.clientY - area.top - box.cy;
  return (
    Math.abs(dx * Math.cos(turn) - dy * Math.sin(turn)) < box.w / 2 + 22 &&
    Math.abs(dx * Math.sin(turn) + dy * Math.cos(turn)) < box.h / 2 + 22
  );
};
const within = (value: number, most: number) => Math.max(-most, Math.min(most, value));
function move(dx: number, dy: number) {
  const s = tool.settings;
  const { clientWidth: w, clientHeight: h } = board;
  if (s.view === 'arm')
    tool.set({ armX: within(s.armX + (dx * 235) / w, 100), armY: within(s.armY + (dy * 235) / w, 45) });
  else if (s.view === 'photo' && photo) {
    const fit = Math.min(w / photo.width, h / photo.height);
    tool.set({
      photoX: within(s.photoX + dx / photo.width / fit, 0.5),
      photoY: within(s.photoY + dy / photo.height / fit, 0.5),
    });
  }
}
canvas.addEventListener('touchstart', (event) => hits(event.touches[0]) && event.preventDefault(), {
  passive: false,
});
canvas.onpointerdown = (event) => {
  if (!hits(event)) return;
  held = [event.clientX, event.clientY];
  canvas.setPointerCapture(event.pointerId);
  canvas.classList.add('held');
};
canvas.onpointermove = (event) => {
  if (!held) return;
  move(event.clientX - held[0], event.clientY - held[1]);
  held = [event.clientX, event.clientY];
};
canvas.onpointerup = canvas.onpointercancel = () => {
  held = null;
  canvas.classList.remove('held');
};
canvas.onkeydown = (event) => {
  const step = (
    { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] } as Record<
      string,
      [number, number]
    >
  )[event.key];
  if (!step || !box) return;
  event.preventDefault();
  move(...step);
};
