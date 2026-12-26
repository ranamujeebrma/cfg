/** Lettering on canvas: drawing, bending, colouring, measuring and saving. Shared by the tools and the visuals. */
export interface Letter {
  text: string;
  font: string;
  /** Width in pixels to aim for before bending. */
  target: number;
  weight?: number;
  slant?: number;
  outline?: boolean;
  flourish?: boolean;
  /** -100 (dip) to 100 (arch). */
  curve?: number;
  lineGap?: number;
}
export interface Drawn {
  canvas: HTMLCanvasElement;
  width: number;
  height: number;
  /** Height of a lowercase letter in canvas pixels. */
  small: number;
}

export const newCanvas = (width: number, height: number) => {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  return canvas;
};
const context2d = (canvas: HTMLCanvasElement) => canvas.getContext('2d', { willReadFrequently: true })!;
export const fontOf = (font: string, size: number) => `${size}px "${font}", cursive`;

/** One tapering pen stroke, used as the underline flourish. */
export function flourish(x: CanvasRenderingContext2D, a: number, b: number, y: number, z: number, extra = 0) {
  const w = b - a;
  const h = z * 0.045 + extra;
  x.beginPath();
  x.moveTo(a, y + z * 0.06);
  x.bezierCurveTo(a + w * 0.3, y - z * 0.13, a + w * 0.62, y - z * 0.05, b, y - z * 0.08);
  x.bezierCurveTo(a + w * 0.66, y - z * 0.05 + h, a + w * 0.32, y - z * 0.13 + h * 1.4, a, y + z * 0.06);
  x.fill();
}

/** Draws the words in black on clear, bends them if asked, and trims to the ink. */
export function drawLetters(options: Letter): Drawn {
  const { text, font, target, weight = 0, slant = 0, outline = false, curve = 0, lineGap = 1.12 } = options;
  const lines = text.split('\n');
  const probe = newCanvas(1, 1).getContext('2d')!;
  probe.font = fontOf(font, 200);
  const wide = Math.max(...lines.map((line) => probe.measureText(line).width), 40) / 200;
  const z = Math.min(target / wide, 900);
  const stroke = outline ? z * (0.014 + weight * 0.0022) : z * weight * 0.0032;
  const gap = z * lineGap;
  const side = z * 0.9;
  const textWidth = wide * z;
  probe.font = fontOf(font, z);
  const measured = lines.map((line) => probe.measureText(line));
  const up = Math.max(measured[0].actualBoundingBoxAscent, z * 0.4) + z * 0.15;
  const drop = Math.max(measured[measured.length - 1].actualBoundingBoxDescent, z * 0.1);
  const base = (lines.length - 1) * gap;
  const canvas = newCanvas(
    textWidth + 2 * side,
    up + base + drop + z * 0.15 + (options.flourish ? z * 0.42 : 0),
  );
  const x = context2d(canvas);
  x.font = probe.font;
  x.lineJoin = x.lineCap = 'round';
  x.lineWidth = stroke;
  const lean = Math.tan((slant * Math.PI) / 180);
  const each = (paint: (line: string) => void) =>
    lines.forEach((line, i) => {
      x.save();
      x.translate(side + (textWidth - measured[i].width) / 2, up + i * gap);
      x.transform(1, 0, -lean, 1, 0, 0);
      paint(line);
      x.restore();
    });
  if (outline) {
    x.lineWidth = stroke * 2;
    each((line) => x.strokeText(line, 0, 0));
    x.globalCompositeOperation = 'destination-out';
    each((line) => x.fillText(line, 0, 0));
    x.globalCompositeOperation = 'source-over';
  } else {
    each((line) => {
      x.fillText(line, 0, 0);
      if (stroke) x.strokeText(line, 0, 0);
    });
  }
  if (options.flourish)
    flourish(x, side + textWidth * 0.06, side + textWidth * 0.97, up + base + drop + z * 0.2, z, stroke / 3);
  const sample = /\p{Ll}/u.test(text) ? 'a' : ([...text.replace(/\s/g, '')][0] ?? 'a');
  const small = probe.measureText(sample).actualBoundingBoxAscent;
  return { ...trim(curve ? bend(canvas, up + base / 2, textWidth, curve) : canvas), small };
}

/** Moves every pixel onto a circle, so joined letters stay joined. */
function bend(source: HTMLCanvasElement, mid: number, textWidth: number, curve: number) {
  const sign = Math.sign(curve);
  const { width: W, height: H } = source;
  const outer = sign > 0 ? mid : H - mid;
  const inner = sign > 0 ? H - mid : mid;
  const R = Math.max(textWidth / ((Math.abs(curve) / 100) * 2.7), inner * 1.12);
  const angle = Math.min(W / 2 / R, Math.PI);
  const Ro = R + outer;
  const Ri = R - inner;
  const canvas = newCanvas(
    2 * Ro * Math.sin(Math.min(angle, Math.PI / 2)),
    Ro - Math.min(Ri * Math.cos(angle), Ro * Math.cos(angle)),
  );
  const x = context2d(canvas);
  const from = context2d(source).getImageData(0, 0, W, H).data;
  const image = x.createImageData(canvas.width, canvas.height);
  const alpha = (i: number, j: number) =>
    i < 0 || j < 0 || i >= W || j >= H ? 0 : from[(j * W + i) * 4 + 3];
  for (let Y = 0; Y < canvas.height; Y++) {
    const dy = Ro - (sign > 0 ? Y : canvas.height - 1 - Y);
    for (let X = 0; X < canvas.width; X++) {
      const dx = X - canvas.width / 2;
      const r = Math.hypot(dx, dy);
      if (r > Ro || r < Ri) continue;
      const u = W / 2 + Math.atan2(dx, dy) * R;
      const v = mid - sign * (r - R);
      const i = Math.floor(u);
      const j = Math.floor(v);
      if (i < -1 || i >= W || j < -1 || j >= H) continue;
      const f = u - i;
      const g = v - j;
      image.data[(Y * canvas.width + X) * 4 + 3] =
        (alpha(i, j) * (1 - f) + alpha(i + 1, j) * f) * (1 - g) +
        (alpha(i, j + 1) * (1 - f) + alpha(i + 1, j + 1) * f) * g;
    }
  }
  x.putImageData(image, 0, 0);
  return canvas;
}

export function trim(source: HTMLCanvasElement) {
  const { width: W, height: H } = source;
  const data = context2d(source).getImageData(0, 0, W, H).data;
  let left = W;
  let right = 0;
  let top = H;
  let bottom = 0;
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++)
      if (data[(y * W + x) * 4 + 3] > 24) {
        if (x < left) left = x;
        if (x > right) right = x;
        if (y < top) top = y;
        if (y > bottom) bottom = y;
      }
  if (right < left) return { canvas: newCanvas(1, 1), width: 1, height: 1 };
  const canvas = newCanvas(right - left + 1, bottom - top + 1);
  context2d(canvas).drawImage(source, -left, -top);
  return { canvas, width: canvas.width, height: canvas.height };
}

/** Recolours a drawing. `fill` is a colour, a gradient or a function that paints over the whole canvas. */
export function tint(
  source: HTMLCanvasElement,
  fill: string | ((x: CanvasRenderingContext2D, width: number, height: number) => void),
) {
  const canvas = newCanvas(source.width, source.height);
  const x = canvas.getContext('2d')!;
  x.drawImage(source, 0, 0);
  x.globalCompositeOperation = 'source-in';
  if (typeof fill === 'string') {
    x.fillStyle = fill;
    x.fillRect(0, 0, canvas.width, canvas.height);
  } else fill(x, canvas.width, canvas.height);
  return canvas;
}

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
/** Darkens (below 0) or lightens (above 0) a hex colour. */
export const shade = (hex: string, amount: number) =>
  `rgb(${rgb(hex)
    .map((v) => Math.round(amount < 0 ? v * (1 + amount) : v + (255 - v) * amount))
    .join()})`;
export const isDark = (hex: string) => {
  const [r, g, b] = rgb(hex);
  return r * 0.3 + g * 0.59 + b * 0.11 < 130;
};

/** Fills a box with lit skin in the chosen tone. */
export function skin(x: CanvasRenderingContext2D, w: number, h: number, tone: string) {
  const light = x.createRadialGradient(w * 0.36, h * 0.25, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.85);
  light.addColorStop(0, shade(tone, 0.13));
  light.addColorStop(0.55, tone);
  light.addColorStop(1, shade(tone, -0.2));
  x.fillStyle = light;
  x.fillRect(0, 0, w, h);
}

/* ---------- measuring ---------- */

/** Squared distance from every pixel to the nearest pixel where `mark` is 1. */
function distances(mark: Uint8Array, W: number, H: number) {
  const far = 1e12;
  const grid = new Float64Array(W * H);
  for (let i = 0; i < grid.length; i++) grid[i] = mark[i] ? 0 : far;
  const size = Math.max(W, H);
  const f = new Float64Array(size);
  const v = new Int32Array(size);
  const z = new Float64Array(size + 1);
  const pass = (n: number, offset: number, step: number) => {
    for (let q = 0; q < n; q++) f[q] = grid[offset + q * step];
    let k = 0;
    v[0] = 0;
    z[0] = -far;
    z[1] = far;
    for (let q = 1; q < n; q++) {
      let s: number;
      do {
        const r = v[k];
        s = (f[q] + q * q - f[r] - r * r) / (2 * q - 2 * r);
      } while (s <= z[k] && --k > -1);
      k++;
      v[k] = q;
      z[k] = s;
      z[k + 1] = far;
    }
    k = 0;
    for (let q = 0; q < n; q++) {
      while (z[k + 1] < q) k++;
      grid[offset + q * step] = (q - v[k]) ** 2 + f[v[k]];
    }
  };
  for (let x = 0; x < W; x++) pass(H, x, W);
  for (let y = 0; y < H; y++) pass(W, y * W, 1);
  return grid;
}

export interface Anatomy {
  /** Line widths in canvas pixels: a thin one (10th percentile) and a thick one (95th). */
  thin: number;
  thick: number;
  /** Widest opening of each enclosed loop, in canvas pixels, smallest first. */
  loops: { size: number; x: number; y: number }[];
  /** Distance from each clear pixel to the ink, and from each inked pixel to its edge. */
  outside: Float64Array;
  inside: Float64Array;
}

/** Measures stroke widths and closed loops straight from the drawn shape. */
export function measure(canvas: HTMLCanvasElement): Anatomy {
  // A clear border keeps the outside joined up, so only real loops count as closed.
  const W = canvas.width + 2;
  const H = canvas.height + 2;
  const data = context2d(canvas).getImageData(0, 0, canvas.width, canvas.height).data;
  const ink = new Uint8Array(W * H);
  for (let y = 0; y < canvas.height; y++)
    for (let x = 0; x < canvas.width; x++)
      if (data[(y * canvas.width + x) * 4 + 3] > 127) ink[(y + 1) * W + x + 1] = 1;
  const clear = ink.map((v) => 1 - v);
  const inside = distances(clear, W, H);
  const outside = distances(ink, W, H);
  // Along the middle of a stroke the distance to the edge stops rising, so its slope there is close to flat.
  const edge = inside.map(Math.sqrt);
  const widths: number[] = [];
  for (let y = 1; y < H - 1; y++)
    for (let x = 1; x < W - 1; x++) {
      const i = y * W + x;
      if (!ink[i] || edge[i] < 1.4) continue;
      const slope = Math.hypot(edge[i + 1] - edge[i - 1], edge[i + W] - edge[i - W]) / 2;
      if (slope < 0.45) widths.push(2 * edge[i] - 1);
    }
  widths.sort((a, b) => a - b);
  const at = (share: number) => widths[Math.floor((widths.length - 1) * share)] ?? 0;
  // Flood the clear areas; any area that never reaches the border is a loop.
  const seen = new Uint8Array(W * H);
  const queue = new Int32Array(W * H);
  const loops: Anatomy['loops'] = [];
  for (let start = 0; start < seen.length; start++) {
    if (seen[start] || ink[start]) continue;
    let head = 0;
    let tail = 0;
    let best = start;
    queue[tail++] = start;
    seen[start] = 1;
    while (head < tail) {
      const i = queue[head++];
      if (outside[i] > outside[best]) best = i;
      const x = i % W;
      for (const next of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W])
        if (next >= 0 && next < seen.length && !seen[next] && !ink[next]) {
          seen[next] = 1;
          queue[tail++] = next;
        }
    }
    if (start > 0 && tail > 12)
      loops.push({ size: 2 * Math.sqrt(outside[best]) - 1, x: (best % W) - 1, y: Math.floor(best / W) - 1 });
  }
  loops.sort((a, b) => a.size - b.size);
  return { thin: Math.max(at(0.1), 1), thick: at(0.95), loops, outside, inside };
}

/** Repaints a measured drawing with every edge moved outwards by `spread` pixels. */
export function spreadInk(canvas: HTMLCanvasElement, { outside }: Anatomy, spread: number) {
  const pad = Math.ceil(spread) + 2;
  const out = newCanvas(canvas.width + pad * 2, canvas.height + pad * 2);
  const x = out.getContext('2d')!;
  const image = x.createImageData(canvas.width + 2, canvas.height + 2);
  for (let i = 0; i < outside.length; i++) {
    const gap = Math.sqrt(outside[i]);
    image.data[i * 4 + 3] = Math.max(0, Math.min(1, spread + 1 - gap)) * 255;
  }
  x.putImageData(image, pad - 1, pad - 1);
  return { canvas: out, pad };
}

/* ---------- files ---------- */
const crc = (bytes: Uint8Array) => {
  let c = ~0;
  for (const byte of bytes) {
    c ^= byte;
    for (let i = 0; i < 8; i++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
  }
  return ~c >>> 0;
};
export const toBlob = (canvas: HTMLCanvasElement) =>
  new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Empty image'))), 'image/png'),
  );
/** Writes the real size into a PNG, so it prints at the chosen width. */
export async function sizedPng(canvas: HTMLCanvasElement, pixelsPerMm: number) {
  const bytes = new Uint8Array(await (await toBlob(canvas)).arrayBuffer());
  const chunk = new Uint8Array(21);
  const view = new DataView(chunk.buffer);
  const perMetre = Math.round(pixelsPerMm * 1000);
  view.setUint32(0, 9);
  chunk.set([112, 72, 89, 115], 4);
  view.setUint32(8, perMetre);
  view.setUint32(12, perMetre);
  chunk[16] = 1;
  view.setUint32(17, crc(chunk.subarray(4, 17)));
  return new Blob([bytes.subarray(0, 33), chunk, bytes.subarray(33)], { type: 'image/png' });
}
export const fileName = (text: string, ending: string) =>
  `${
    text
      .normalize('NFKD')
      .replace(/\p{M}/gu, '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 40) || 'cursive'
  }-${ending}.png`;
