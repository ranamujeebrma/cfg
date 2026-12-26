/** Helpers shared by the interactive visuals. The html() parts also run at build time, so nothing here touches the page on import. */
import { styles } from 'theme/scripts/unicode-styles.js';

/** How a piece of sample text is drawn: a script font, or one of the copyable Unicode styles. */
export interface Look {
  text: string;
  font?: string;
  uni?: string;
  /** Font size in pixels at full width; it shrinks on small screens. */
  size?: number;
  css?: string;
  /** A line drawing on a 100 by 100 grid, shown above the text. */
  art?: string;
}

export interface VisualModule<C = never> {
  html(config: C): string;
  wire(root: HTMLElement, config: C): void;
}

export const esc = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const convert = (text: string, id = 'bold'): string => {
  const style = styles.find(([key]) => key === id);
  return style ? (style[3] as (text: string) => string)(text) : text;
};

export const face = (font?: string) => (font ? `font-family:'${font}',cursive;` : '');

export function say({ text, font, uni, size, css, art }: Look, className = ''): string {
  const drawing = art
    ? `<svg class="art" viewBox="0 0 100 100" aria-hidden="true"><path d="${art}"/></svg>`
    : '';
  const fit = size
    ? `font-size:clamp(${Math.round(size * 0.55)}px,${(size / 9).toFixed(1)}cqi,${size}px);`
    : '';
  const shown = uni ? convert(text, uni) : text;
  return `${drawing}<span class="say ${uni ? 'uni ' : ''}${className}" style="${face(font)}${fit}${css ?? ''}">${esc(shown)}</span>`;
}

export const all = <T extends HTMLElement = HTMLElement>(root: ParentNode, selector: string) => [
  ...root.querySelectorAll<T>(selector),
];
export const one = <T extends HTMLElement = HTMLElement>(root: ParentNode, selector: string) =>
  root.querySelector<T>(selector)!;

/** Marks one button of a group as chosen. */
export const choose = (buttons: HTMLElement[], index: number) =>
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));

export const letters = (text: string) =>
  [...new Intl.Segmenter().segment(text)].map(({ segment }) => segment);

export async function loadFont(font: string, text = 'Amelia'): Promise<void> {
  const { fontsReady } = await import('theme/scripts/dom.js');
  await fontsReady;
  try {
    await document.fonts.load(`200px "${font}"`, text);
  } catch {
    // The fallback face still gives a usable drawing.
  }
}

export const makeCanvas = (width: number, height: number) => {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  return canvas;
};

/** Sizes a canvas to its box on screen and returns a context measured in CSS pixels. */
export function fitCanvas(canvas: HTMLCanvasElement) {
  const { clientWidth: width, clientHeight: height } = canvas;
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.round(width * ratio));
  canvas.height = Math.max(1, Math.round(height * ratio));
  const context = canvas.getContext('2d')!;
  context.scale(ratio, ratio);
  return { context, width, height };
}

export const cssColour = (name: string) => {
  const probe = document.createElement('i');
  probe.style.color = `var(${name})`;
  document.body.append(probe);
  const { color } = getComputedStyle(probe);
  probe.remove();
  return color;
};
