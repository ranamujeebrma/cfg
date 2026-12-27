/** Christmas card generator: the visitor's own photo in a window, with snow and holly around it. */
import { at, dot, leaf } from 'theme/scripts/card-art.js';
import { toast } from 'theme/scripts/dom.js';
import { backdrop, setWords, startCard, type Area, type Hue, type Pen } from './card-kit';
import { newCanvas } from './ink';
import { byId, words } from './kit';

type Settings = {
  text: string;
  font: string;
  kind: string;
  window: string;
  zoom: number;
  left: number;
  top: number;
  snow: number;
  msg: string;
  sign: string;
  hue: string;
  shape: string;
};

// The photo is held in memory only: it is neither stored nor sent.
let photo: HTMLCanvasElement | undefined;

const SKY = '#9fc4d8';
const PINE = '#2b6b50';
const spot = (W: number, H: number): Area =>
  W > H ? [W * 0.06, H * 0.09, W * 0.42, H * 0.82] : [W * 0.1, H * 0.06, W * 0.8, H * (W === H ? 0.46 : 0.49)];

function shapeOf(x: Pen, [a, b, w, h]: Area, kind: string, grow = 0) {
  const [l, t, wide, high] = [a - grow, b - grow, w + grow * 2, h + grow * 2];
  x.beginPath();
  if (kind === 'round') {
    const r = Math.min(wide, high) / 2;
    x.arc(l + wide / 2, t + high / 2, r, 0, 7);
  } else if (kind === 'arch') {
    const r = Math.min(wide / 2, high * 0.6);
    x.moveTo(l, t + high);
    x.lineTo(l, t + r);
    x.ellipse(l + wide / 2, t + r, wide / 2, r, 0, Math.PI, Math.PI * 2);
    x.lineTo(l + wide, t + high);
    x.closePath();
  } else x.roundRect(l, t, wide, high, 14);
}

function holly(x: Pen, X: number, Y: number, turn: number, k: number, h: Hue) {
  at(x, X, Y, turn, k, () => {
    for (const r of [-0.5, 0.35, 1.2]) {
      leaf(x, 0, 0, r, 150, PINE);
      x.strokeStyle = '#8fc3a4';
      x.lineWidth = 3;
      x.beginPath();
      x.moveTo(12, 6);
      x.lineTo(Math.cos(r) * 132, Math.sin(r) * 132);
      x.stroke();
    }
    dot(x, 0, 0, 20, h[3]);
    dot(x, 30, 12, 17, h[3]);
    dot(x, 8, 32, 16, h[3]);
  });
}

function frame(s: Settings, W: number, H: number) {
  const [, , w, h] = spot(W, H);
  const base = photo ? Math.max(w / photo.width, h / photo.height) : 1;
  const scale = base * (s.zoom / 100);
  const [pw, ph] = photo ? [photo.width * scale, photo.height * scale] : [w, h];
  const limit = (move: number, spare: number) => Math.max(-spare / 2, Math.min(spare / 2, move));
  return { pw, ph, dx: limit(s.left * w, pw - w), dy: limit(s.top * h, ph - h) };
}

const wired = startCard<Settings>({
  ending: 'christmas-card',
  share: 0.84,
  paint(x, W, H, h, s) {
    const area = spot(W, H);
    const [a, b, w, high] = area;
    x.save();
    shapeOf(x, area, s.window);
    x.clip();
    if (photo) {
      const { pw, ph, dx, dy } = frame(s, W, H);
      x.imageSmoothingQuality = 'high';
      x.drawImage(photo, a + w / 2 - pw / 2 + dx, b + high / 2 - ph / 2 + dy, pw, ph);
    } else {
      x.fillStyle = SKY;
      x.fillRect(a, b, w, high);
      x.translate(a, b);
      backdrop(x, 'winter', w, high, [SKY, h[1], h[2], h[3], PINE, '#ffffff']);
    }
    x.restore();
    x.strokeStyle = h[3];
    x.lineWidth = 5;
    shapeOf(x, area, s.window, 14);
    x.stroke();
    const k = Math.min(W, H) / 1000;
    const round = s.window === 'round' ? Math.min(w, high) / 2 : 0;
    const middle = [a + w / 2, b + high / 2];
    const corner = round ? [middle[0] - round * 0.72, middle[1] + round * 0.72] : [a, b + high];
    holly(x, corner[0], corner[1], -0.4, k, h);
    x.save();
    x.translate(round ? middle[0] + round * 0.72 : a + w, corner[1]);
    x.scale(-1, 1);
    holly(x, 0, 0, -0.4, k, h);
    x.restore();
    const room: Area =
      W > H ? [W * 0.54, H * 0.12, W * 0.4, H * 0.76] : [W * 0.1, b + high + H * 0.07, W * 0.8, H * 0.92 - b - high - H * 0.06];
    // The same seed keeps every flake in place while other settings change.
    let seed = 9;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < s.snow; i++) {
      const [px, py, r] = [random() * W, random() * H, 3 + random() * 9];
      x.globalAlpha = 0.35 + random() * 0.5;
      // No snow falls on the words.
      if (px > room[0] && px < room[0] + room[2] && py > room[1] && py < room[1] + room[3]) continue;
      dot(x, px, py, r, h[0] === '#ffffff' ? h[5] : '#ffffff');
    }
    x.globalAlpha = 1;
    setWords(
      x,
      room,
      [
        { text: words(s.text, 'Merry Christmas'), as: 'pen', size: 170, colour: h[1], lines: 2 },
        { text: s.msg, as: 'serif', size: 44, colour: h[2], gap: 44, lines: 5 },
        { text: s.sign, as: 'pen', size: 80, colour: h[1], gap: 40, lines: 2 },
      ],
      s.font,
    );
  },
  readout: { zoom: (v) => `${v}%`, snow: (v) => (v ? `${v} flakes` : 'None') },
  update() {
    byId('hint').textContent = photo ? 'Drag the photo to move it' : 'Add a photo, or keep the snowy trees';
    byId('cv').classList.toggle('grab', Boolean(photo));
  },
  buttons: { photo: () => byId('file').click() },
});

async function take(file?: File) {
  if (!file) return;
  try {
    const picture = await createImageBitmap(file);
    const scale = Math.min(1, 2400 / Math.max(picture.width, picture.height));
    photo = newCanvas(picture.width * scale, picture.height * scale);
    const x = photo.getContext('2d')!;
    x.imageSmoothingQuality = 'high';
    x.drawImage(picture, 0, 0, photo.width, photo.height);
    picture.close();
    wired.set({ zoom: 100, left: 0, top: 0 });
  } catch {
    toast('That file could not be opened as a photo');
  }
}
const input = byId<HTMLInputElement>('file');
input.onchange = () => {
  take(input.files?.[0]);
  input.value = '';
};
const stage = byId('stage');
stage.ondragover = (event) => event.preventDefault();
stage.ondrop = (event) => {
  event.preventDefault();
  take(event.dataTransfer?.files[0]);
};
const cv = byId('cv');
let held: { x: number; y: number; dx: number; dy: number } | undefined;
const sizeOf = () => {
  const { width, height } = wired.make(wired.settings, 1);
  return [width, height] as const;
};
cv.onpointerdown = (event) => {
  if (!photo) return;
  const { dx, dy } = frame(wired.settings, ...sizeOf());
  held = { x: event.clientX, y: event.clientY, dx, dy };
  cv.setPointerCapture(event.pointerId);
  cv.classList.add('held');
};
cv.onpointermove = (event) => {
  if (!held) return;
  const [W, H] = sizeOf();
  const [, , w, h] = spot(W, H);
  const shown = Math.min((cv.clientWidth * 0.84) / W, (cv.clientHeight * 0.84) / H);
  wired.set({
    left: (held.dx + (event.clientX - held.x) / shown) / w,
    top: (held.dy + (event.clientY - held.y) / shown) / h,
  });
};
cv.onpointerup = cv.onpointercancel = () => {
  held = undefined;
  cv.classList.remove('held');
};
