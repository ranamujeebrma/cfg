/** What every single-occasion card generator shares: sizes, setting the words, the preview and saving. */
import { designs, hues, shapes } from 'theme/scripts/card-art.js';
import { toast } from 'theme/scripts/dom.js';
import { fileName, newCanvas, toBlob } from './ink';
import { byId, download, findAll, showPicture, start, type State } from './kit';

export type Pen = CanvasRenderingContext2D;
export type Area = [x: number, y: number, width: number, height: number];
/** Background, main words, small text, accent, leaf, second accent. */
export type Hue = string[];
export interface Part {
  text: string;
  /** `pen` is the chosen script, `serif` and `caps` are the small print; anything else is a font name. */
  as: string;
  size: number;
  colour: string | CanvasGradient;
  /** Space above, when another part comes before it. */
  gap?: number;
  /** Most lines the text may take before it shrinks. */
  lines?: number;
}
export interface CardState extends State {
  text: string;
  font: string;
  hue: string;
  shape: string;
}

export const allHues = hues as Record<string, Hue>;
const art = designs as unknown as Record<string, [string, (x: Pen, W: number, H: number, h: Hue) => Area]>;
const sizes: Record<string, [number, number]> = {
  ...Object.fromEntries(
    Object.entries(shapes as Record<string, (string | number)[]>).map(([key, [, w, h]]) => [
      key,
      [Number(w), Number(h)] as [number, number],
    ]),
  ),
  story: [1080, 1920],
};
const SERIF = '"Cormorant Garamond", Georgia, serif';

/** Paints one of the shared designs and returns the clear area for the words. */
export function backdrop(x: Pen, design: string, W: number, H: number, h: Hue): Area {
  x.save();
  const area = (art[design] ?? art.frame)[1](x, W, H, h);
  x.restore();
  return area;
}

const wrap = (x: Pen, text: string, width: number) =>
  text.split('\n').flatMap((paragraph) => {
    const lines: string[] = [];
    let line = '';
    for (const word of paragraph.split(/\s+/)) {
      const next = line ? `${line} ${word}` : word;
      if (line && x.measureText(next).width > width) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    // An ampersand that opens a line needs more air before the capital in most scripts.
    return [...lines, line].map((words) => words.replace(/^& /, '&  '));
  });

/** Sets the words in the middle of an area, shrinking all of them together until they fit. */
export function setWords(x: Pen, [left, top, width, height]: Area, parts: Part[], script: string) {
  const shown = parts.filter(({ text }) => text.trim());
  let laid: { lines: string[]; y: number; step: number; part: Part; font: string; track: number }[] = [];
  let total = 0;
  for (let scale = 1; scale > 0.25; scale *= 0.95) {
    laid = [];
    total = 0;
    for (const part of shown) {
      const small = part.as === 'serif' || part.as === 'caps';
      const text = part.as === 'caps' ? part.text.trim().toUpperCase() : part.text.trim();
      let size = part.size * scale;
      let font = '';
      let lines: string[] = [];
      let track = 0;
      for (; size > 12; size *= 0.95) {
        font = small ? `500 ${size}px ${SERIF}` : `${size}px "${part.as === 'pen' ? script : part.as}", cursive`;
        track = part.as === 'caps' ? size * 0.16 : 0;
        x.font = font;
        x.letterSpacing = `${track}px`;
        lines = wrap(x, text, width);
        // A script title that nearly fits stays on one line.
        const long = x.measureText(text).width;
        if (!small && !text.includes('\n') && long > width && long * 0.7 <= width) continue;
        const most = Math.max(part.lines ?? 1, text.split('\n').length);
        if (lines.length <= most && lines.every((line) => x.measureText(line).width <= width)) break;
      }
      // Even line lengths, so no word is left alone on the last line.
      for (let narrow = width * 0.96; narrow > width * 0.5; narrow *= 0.96) {
        const next = wrap(x, text, narrow);
        if (next.length > lines.length || next.some((line) => x.measureText(line).width > narrow)) break;
        lines = next;
      }
      const boxes = lines.map((line) => x.measureText(line));
      const up = Math.max(boxes[0].actualBoundingBoxAscent, size * 0.3);
      const down = Math.max(boxes[boxes.length - 1].actualBoundingBoxDescent, 0);
      const full = x.measureText(small ? 'Hg' : 'Hbdfgpy');
      const step = small
        ? size * 1.28
        : Math.max((full.actualBoundingBoxAscent + full.actualBoundingBoxDescent) * 0.92, size * 0.9);
      if (laid.length) total += (part.gap ?? 40) * scale;
      laid.push({ lines, y: total + up, step, part, font, track });
      total += up + step * (lines.length - 1) + down;
    }
    if (total <= height) break;
  }
  const from = top + Math.max(0, (height - total) / 2);
  x.textAlign = 'center';
  x.textBaseline = 'alphabetic';
  for (const { lines, y, step, part, font, track } of laid) {
    x.font = font;
    x.letterSpacing = `${track}px`;
    x.fillStyle = part.colour;
    lines.forEach((line, i) => x.fillText(line, left + width / 2 + track / 2, from + y + i * step));
  }
  x.letterSpacing = '0px';
  return { top: from, bottom: from + total };
}

export type Paint<S> = (x: Pen, W: number, H: number, h: Hue, s: S) => void;
/** Draws a card. At 1.5 a portrait card is 1500 by 2100 pixels, which prints at 5 by 7 inches. */
export function makeCard<S extends CardState>(s: S, paint: Paint<S>, scale = 1.5, h = allHues[s.hue] ?? allHues.Blush) {
  const [W, H] = sizes[s.shape] ?? sizes.tall;
  const canvas = newCanvas(W * scale, H * scale);
  const x = canvas.getContext('2d')!;
  x.scale(scale, scale);
  x.fillStyle = h[0];
  x.fillRect(0, 0, W, H);
  paint(x, W, H, h, s);
  return canvas;
}

interface CardOptions<S extends CardState> {
  paint: Paint<S>;
  /** Colours that replace the chosen set. */
  colours?: (s: S) => Hue | undefined;
  update?: (s: S) => void;
  readout?: Record<string, (value: number, s: S) => string>;
  buttons?: Record<string, (s: S) => void | Promise<void>>;
  /** Fonts beside the chosen script and the serif. */
  fonts?: (s: S) => string[];
  /** A group of buttons that show the card with that one setting changed. */
  thumbs?: string;
  /** How much of the stage the card fills, less where buttons lie under it. */
  share?: number;
  /** Ending of the file name. */
  ending: string;
}

export function startCard<S extends CardState>(options: CardOptions<S>) {
  const { paint, colours, update, readout, buttons, fonts, thumbs, share = 0.94, ending } = options;
  const ready = new Set<string>();
  /** Loads the parts of each font file that these words need, such as accents or Arabic letters. */
  const load = async (s: S) => {
    const text = [...new Set(Object.values(s).join('') + 'عيدمبارکأضحىرنكلاٰۂ0123456789')].join('');
    const wanted = [s.font, 'Cormorant Garamond', ...(fonts?.(s) ?? [])].filter((name) => !ready.has(name + text));
    if (!wanted.length) return false;
    await Promise.all(
      wanted.map((name) =>
        document.fonts.load(`${name === 'Cormorant Garamond' ? '500 ' : ''}40px "${name}"`, text).catch(() => []),
      ),
    );
    wanted.forEach((name) => ready.add(name + text));
    return true;
  };
  const make = (s: S, scale?: number) => makeCard(s, paint, scale, colours?.(s));
  const wired = start<S>({
    readout: readout as never,
    update,
    draw(s) {
      showPicture(make(s, 1), share);
      if (thumbs) thumbnails(thumbs, s, make);
      byId('cv').setAttribute('aria-label', `Card preview: ${s.text}`);
      load(s).then((fresh) => fresh && wired.paint());
    },
    buttons: {
      async save(s) {
        await load(s);
        await download(make(s), s.text, ending, 'Card saved');
      },
      ...buttons,
    },
  });
  // The ideas further down the page put a line on the card.
  addEventListener('card-line', (event) => {
    if (!('msg' in wired.settings)) return;
    wired.set({ msg: (event as CustomEvent<string>).detail } as unknown as Partial<S>);
    byId('studio').scrollIntoView({ block: 'start' });
    toast('Added to your card');
  });
  return { ...wired, make, load };
}

function thumbnails<S extends CardState>(key: string, s: S, make: (s: S, scale: number) => HTMLCanvasElement) {
  for (const button of findAll(`[data-chips="${key}"] button`)) {
    const picture = make({ ...s, [key]: button.dataset.v! }, 0.14);
    button.querySelector('canvas')?.remove();
    button.append(picture);
  }
}

const table = Array.from({ length: 256 }, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n >>> 0;
});
const crc = (bytes: Uint8Array) => {
  let c = 0xffffffff;
  for (const byte of bytes) c = table[(c ^ byte) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
/** Packs several cards into one ZIP file. PNG files are compressed already, so they are only stored. */
export async function zip(cards: { name: string; canvas: HTMLCanvasElement }[]) {
  const parts: BlobPart[] = [];
  const list: Uint8Array<ArrayBuffer>[] = [];
  let offset = 0;
  const used = new Set<string>();
  for (const { name, canvas } of cards) {
    const data = new Uint8Array(await (await toBlob(canvas)).arrayBuffer());
    let unique = fileName(name, 'card');
    for (let n = 2; used.has(unique); n++) unique = fileName(name, `card-${n}`);
    used.add(unique);
    const label = new TextEncoder().encode(unique);
    const head = new DataView(new ArrayBuffer(46));
    const sum = crc(data);
    // The fields that the local header and the directory entry have in common, from the version on.
    const common = (at: number) => {
      head.setUint16(at, 20, true);
      head.setUint16(at + 2, 0x800, true);
      head.setUint16(at + 8, 0x21, true);
      head.setUint32(at + 10, sum, true);
      head.setUint32(at + 14, data.length, true);
      head.setUint32(at + 18, data.length, true);
      head.setUint16(at + 22, label.length, true);
    };
    head.setUint32(0, 0x04034b50, true);
    common(4);
    parts.push(head.buffer.slice(0, 30), label, data);
    head.setUint32(0, 0x02014b50, true);
    new Uint8Array(head.buffer).fill(0, 4);
    head.setUint16(4, 20, true);
    common(6);
    head.setUint32(42, offset, true);
    const entry = new Uint8Array(46 + label.length);
    entry.set(new Uint8Array(head.buffer));
    entry.set(label, 46);
    list.push(entry);
    offset += 30 + label.length + data.length;
  }
  const size = list.reduce((sum, { length }) => sum + length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, list.length, true);
  end.setUint16(10, list.length, true);
  end.setUint32(12, size, true);
  end.setUint32(16, offset, true);
  return new Blob([...parts, ...list, end.buffer], { type: 'application/zip' });
}

export function saveFile(blob: Blob, name: string, message: string) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 9000);
  toast(message);
}

/** Dates are kept as typed, year-month-day, and read as the visitor's own calendar day. */
export const readDate = (value: string) => {
  const [date, time = '00:00'] = value.split('T');
  const [y, m, d] = date.split('-').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  return y && m && d ? new Date(y, m - 1, d, hour || 0, minute || 0) : undefined;
};
export const longDate = (date: Date, weekday = true) =>
  date.toLocaleDateString('en-GB', {
    weekday: weekday ? 'long' : undefined,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
export const today = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};
export const daysTo = (date: Date) =>
  Math.round((new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime() - today().getTime()) / 864e5);
export const ordinal = (n: number) => {
  const tens = n % 100;
  return `${n}${tens > 10 && tens < 14 ? 'th' : (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th')}`;
};
export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;
