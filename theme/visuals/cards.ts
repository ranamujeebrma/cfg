/** Cards: finished cards drawn by the card maker itself; choosing a name draws another one. */
import { all, choose, esc, one, type VisualModule } from './shared';

interface Card {
  label: string;
  top: string;
  main: string;
  msg: string;
  sign: string;
  font: string;
  design: string;
  hue: string;
  shape?: 'tall' | 'square' | 'wide';
  title: string;
  note: string;
}
interface Config {
  items: Card[];
}

const told = ({ title, note }: Card) => `<strong>${esc(title)}</strong> ${esc(note)}`;
const spoken = ({ top, main, msg, sign }: Card) => esc([top, main, msg, sign].join('. ').replace(/\n/g, ' '));

export default {
  html: ({ items }) =>
    `<div class="options" role="group">${items
      .map(({ label }, i) => `<button type="button" aria-pressed="${i === 0}">${esc(label)}</button>`)
      .join(
        '',
      )}</div><div class="scene card-scene"><canvas role="img" aria-label="${spoken(items[0])}" width="700" height="980"></canvas></div><p class="told plain" aria-live="polite">${told(items[0])}</p>`,
  wire(root, { items }) {
    const buttons = all(root, '.options button');
    const canvas = one<HTMLCanvasElement>(root, 'canvas');
    let turn = 0;
    const show = async (index: number) => {
      const mine = ++turn;
      const item = items[index];
      choose(buttons, index);
      one(root, '.told').innerHTML = told(item);
      canvas.setAttribute('aria-label', [item.top, item.main, item.msg, item.sign].join('. '));
      const { paintCard } = await import('theme/scripts/card-art.js');
      await paintCard(canvas, { shape: 'tall', ...item }, 0.7, () => mine === turn);
    };
    buttons.forEach((button, i) => (button.onclick = () => show(i)));
    show(0);
  },
} satisfies VisualModule<Config>;
