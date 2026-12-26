/** Picker: a set of named options; choosing one changes the scene and the note. */
import { all, choose, esc, one, say, type Look, type VisualModule } from './shared';

interface Item {
  label: string;
  lines: Look[];
  title: string;
  note: string;
  ground?: string;
  ink?: string;
  verdict?: 'yes' | 'maybe' | 'no';
}
interface Config {
  items: Item[];
  /** `rail` lists the options down the side instead of across the top; `dates` draws a timeline. */
  layout?: 'top' | 'rail' | 'dates';
  tall?: boolean;
}

const marks = { yes: 'Works well', maybe: 'Test it first', no: 'Avoid it' };
const scene = ({ lines, ground, ink }: Item) =>
  `<div class="scene" style="${ground ? `background:${ground};` : ''}${ink ? `color:${ink}` : ''}">${lines.map((line) => say(line)).join('')}</div>`;
const told = ({ title, note, verdict }: Item) =>
  `${verdict ? `<em class="mark ${verdict}">${marks[verdict]}</em>` : ''}<strong>${esc(title)}</strong> ${esc(note)}`;

export default {
  html: ({ items, layout = 'top', tall }) =>
    `<div class="pick ${layout} ${tall ? 'tall' : ''}"><div class="options" role="group">${items
      .map(({ label }, i) => `<button type="button" aria-pressed="${i === 0}">${esc(label)}</button>`)
      .join(
        '',
      )}</div><div class="view">${scene(items[0])}<p class="told plain" aria-live="polite">${told(items[0])}</p></div></div>`,
  wire(root, { items }) {
    const buttons = all(root, '.options button');
    buttons.forEach(
      (button, i) =>
        (button.onclick = () => {
          choose(buttons, i);
          one(root, '.scene').outerHTML = scene(items[i]);
          one(root, '.told').innerHTML = told(items[i]);
        }),
    );
  },
} satisfies VisualModule<Config>;
