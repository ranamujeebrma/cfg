/** Slider: one setting changes a sample, and the note under it changes with the value. */
import { esc, face, one, type VisualModule } from './shared';

type Param = 'size' | 'slant' | 'weight' | 'space' | 'age' | 'line' | 'width' | 'letter';
interface Config {
  text: string;
  font: string;
  param: Param;
  label: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  unit?: string;
  /** Base font size when the slider changes something else. */
  size?: number;
  ground?: string;
  ink?: string;
  /** Shown while the value is at or below the first number. */
  notes: [number, string, string][];
}

const paint = ({ param, size = 84 }: Config, value: number): string => {
  const base = `font-size:min(${size}px,15cqi);`;
  return {
    size: `font-size:${value}px;`,
    slant: `${base}transform:skewX(${-value}deg);`,
    weight: `${base}-webkit-text-stroke:${value}px currentColor;`,
    space: `${base}letter-spacing:${value / 100}em;`,
    age: `${base}-webkit-text-stroke:${(value * 0.13).toFixed(2)}px currentColor;filter:blur(${(value * 0.055).toFixed(2)}px);`,
    // The ink spreads by the same amount at every size, so small letters fill in first.
    letter: `font-size:${value * 19}px;line-height:1.2;-webkit-text-stroke:3.4px currentColor;filter:blur(0.7px);`,
    line: `${base}line-height:${value / 100};white-space:pre-line;`,
    width: `font-size:min(${size}px,8cqi);width:${value}%;white-space:normal;text-align:center;line-height:1.3;`,
  }[param];
};
const note = ({ notes }: Config, value: number) =>
  notes.find(([upTo]) => value <= upTo) ?? notes[notes.length - 1];

export default {
  html(config) {
    const { text, font, label, min, max, step = 1, value, unit = '', ground, ink } = config;
    const [, title, told] = note(config, value);
    return `<div class="scene" style="${ground ? `background:${ground};` : ''}${ink ? `color:${ink}` : ''}"><span class="say" style="${face(font)}${paint(config, value)}">${esc(text)}</span></div><label class="slide"><span>${esc(label)}</span><output>${value}${esc(unit)}</output><input type="range" min="${min}" max="${max}" step="${step}" value="${value}"></label><p class="told plain" aria-live="polite"><strong>${esc(title)}</strong> ${esc(told)}</p>`;
  },
  wire(root, config) {
    const input = one<HTMLInputElement>(root, 'input');
    input.oninput = () => {
      const value = Number(input.value);
      const [, title, told] = note(config, value);
      one(root, '.say').style.cssText = face(config.font) + paint(config, value);
      one(root, 'output').textContent = `${value}${config.unit ?? ''}`;
      const box = one(root, '.told');
      const next = `<strong>${esc(title)}</strong> ${esc(told)}`;
      if (box.innerHTML !== next) box.innerHTML = next;
    };
  },
} satisfies VisualModule<Config>;
