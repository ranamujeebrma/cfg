/** Wires a generator's controls to its settings, remembers them on this device and redraws when they change. */
import { $, fontsReady, toast } from 'theme/scripts/dom.js';
import { fileName, toBlob } from './ink';
import type { Value } from './spec';

export type State = Record<string, Value>;
export const byId = <T extends HTMLElement = HTMLElement>(id: string) => $(id) as T;
export const app = byId('studio');
export const find = <T extends HTMLElement = HTMLElement>(selector: string) =>
  app.querySelector<T>(selector)!;
export const findAll = <T extends HTMLElement = HTMLElement>(selector: string) => [
  ...app.querySelectorAll<T>(selector),
];
export const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

interface Options<S extends State> {
  /** Draws the result. Runs after every change, once the chosen font has loaded. */
  draw: (settings: S) => void;
  /** Sets labels and visibility that depend on the settings. */
  update?: (settings: S) => void;
  /** Text shown beside a slider. */
  readout?: Partial<Record<keyof S, (value: number, settings: S) => string>>;
  buttons?: Record<string, (settings: S) => void | Promise<void>>;
  /** Other fonts the drawing uses. */
  alsoLoad?: string[];
}

export function start<S extends State>({ draw, update, readout, buttons, alsoLoad = [] }: Options<S>) {
  const { id, start: defaults } = JSON.parse(byId('tool-start').textContent!) as { id: string; start: S };
  const key = `cursive-${id}-v2`;
  const settings: S = { ...defaults };
  try {
    const kept = JSON.parse(localStorage.getItem(key) ?? '{}');
    for (const name in settings) if (typeof kept[name] === typeof settings[name]) settings[name] = kept[name];
  } catch {
    // Private browsing or an old value: begin with the defaults.
  }
  const typed = byId<HTMLTextAreaElement>('text');
  const fontButtons = findAll('#fonts button');
  if (fontButtons.length && !fontButtons.some((button) => button.dataset.f === settings.font))
    (settings as State).font = defaults.font;

  const loaded = new Set<string>();
  const load = async (font: string) => {
    await fontsReady;
    try {
      await document.fonts.load(`200px "${font}"`, `${settings.text}aA1`);
    } catch {
      // Drawn in a fallback script instead.
    }
    loaded.add(font);
  };
  let frame = 0;
  const paint = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => draw(settings));
  };
  const grow = () => {
    if (typed.classList.contains('long')) return;
    typed.style.height = 'auto';
    typed.style.height = `${typed.scrollHeight}px`;
  };

  function render() {
    if (typed.value !== settings.text) typed.value = String(settings.text);
    byId('count').textContent = `${String(settings.text).length} of ${typed.maxLength}`;
    const sample = (String(settings.text).trim().split('\n')[0] || 'Your words').slice(0, 20);
    for (const button of fontButtons) {
      button.firstElementChild!.textContent = sample;
      button.hidden = Boolean(settings.kind) && settings.kind !== 'All' && button.dataset.k !== settings.kind;
      button.setAttribute('aria-pressed', String(button.dataset.f === settings.font));
    }
    for (const group of findAll('[data-chips]'))
      for (const button of group.querySelectorAll('button'))
        button.setAttribute(
          'aria-pressed',
          String(button.dataset.v === String(settings[group.dataset.chips!])),
        );
    for (const input of findAll<HTMLInputElement>('[data-range]')) {
      const name = input.dataset.range!;
      input.value = String(settings[name]);
      const box = app.querySelector(`[data-out="${name}"]`);
      if (box) box.textContent = readout?.[name]?.(Number(settings[name]), settings) ?? '';
    }
    for (const input of findAll<HTMLInputElement>('[data-text]'))
      if (input.value !== settings[input.dataset.text!]) input.value = String(settings[input.dataset.text!]);
    for (const button of findAll('[data-switch]'))
      button.setAttribute('aria-pressed', String(settings[button.dataset.switch!]));
    for (const input of findAll<HTMLInputElement>('[data-pick]'))
      input.value = String(settings[input.dataset.pick!] || '#ffffff');
    for (const box of findAll('[data-when]')) {
      const [name, values] = box.dataset.when!.split(':');
      box.hidden = !values.split(',').includes(String(settings[name]));
    }
    update?.(settings);
    grow();
    paint();
    try {
      localStorage.setItem(key, JSON.stringify(settings));
    } catch {
      // Nothing is remembered then, but the tool still works.
    }
    for (const font of [settings.font as string, ...alsoLoad])
      if (font && !loaded.has(font)) load(font).then(paint);
  }
  const set = (change: Partial<S>) => {
    Object.assign(settings, change);
    if ('text' in change) loaded.clear();
    render();
  };
  const change = (name: string, value: Value) => set({ [name]: value } as Partial<S>);

  typed.oninput = () => change('text', typed.value);
  find('.field').onclick = (event) => event.target === event.currentTarget && typed.focus();
  fontButtons.forEach((button) => (button.onclick = () => change('font', button.dataset.f!)));
  findAll('[data-chips]').forEach(
    (group) =>
      (group.onclick = ({ target }) => {
        const button = (target as Element).closest('button');
        const name = group.dataset.chips!;
        if (button)
          change(name, typeof settings[name] === 'number' ? Number(button.dataset.v) : button.dataset.v!);
      }),
  );
  findAll<HTMLInputElement>('[data-range]').forEach(
    (input) => (input.oninput = () => change(input.dataset.range!, Number(input.value))),
  );
  findAll<HTMLInputElement>('[data-text]').forEach(
    (input) => (input.oninput = () => change(input.dataset.text!, input.value)),
  );
  findAll<HTMLInputElement>('[data-pick]').forEach(
    (input) => (input.oninput = () => change(input.dataset.pick!, input.value)),
  );
  findAll('[data-switch]').forEach(
    (button) => (button.onclick = () => change(button.dataset.switch!, !settings[button.dataset.switch!])),
  );
  findAll('[data-act]').forEach((button) => {
    button.onclick = async () => {
      if (button.dataset.act === 'reset') {
        const { text, font } = settings;
        set({ ...defaults, text, font });
        return toast('Settings reset. Your words are kept.');
      }
      await load(settings.font as string);
      await buttons?.[button.dataset.act!]?.(settings);
    };
  });
  const stage = document.getElementById('stage');
  if (stage) new ResizeObserver(() => paint()).observe(stage);
  addEventListener('resize', grow);
  document.fonts.ready.then(grow);
  render();
  return { settings, set, paint };
}

/** Sizes the stage canvas to its box and returns a context measured in CSS pixels. */
export function stage(canvas = byId<HTMLCanvasElement>('cv'), scale = Math.min(devicePixelRatio || 1, 2)) {
  const box = byId('stage');
  const width = box.clientWidth;
  const height = box.clientHeight;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const x = canvas.getContext('2d')!;
  x.scale(scale, scale);
  x.imageSmoothingQuality = 'high';
  return { x, width, height };
}

/** Shows a finished picture on the stage, fitted and centred. */
export function showPicture(picture: HTMLCanvasElement, share = 0.92) {
  const { x, width, height } = stage();
  const scale = Math.min((width * share) / picture.width, (height * share) / picture.height);
  const w = picture.width * scale;
  const h = picture.height * scale;
  x.drawImage(picture, (width - w) / 2, (height - h) / 2, w, h);
  return { x, left: (width - w) / 2, top: (height - h) / 2, scale };
}

export async function download(
  source: HTMLCanvasElement | Blob,
  text: string,
  ending: string,
  message = 'Image saved',
) {
  try {
    const blob = source instanceof Blob ? source : await toBlob(source);
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName(text, ending);
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 9000);
    toast(message);
  } catch {
    toast('That image could not be saved here');
  }
}

export const words = (text: Value, fallback = 'Your words') => String(text).trim() || fallback;
export const report = (name: string, html: string) => {
  find(`[data-report="${name}"]`).innerHTML = html;
};
