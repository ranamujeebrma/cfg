/** Body: tappable places on a figure, with a sensible size range for each. */
import { all, choose, esc, one, say, type VisualModule } from './shared';

interface Config {
  text: string;
  font: string;
  spots: { x: number; y: number; label: string; size: string; text: string }[];
}

const half = (s: 1 | -1) => {
  const p = (x: number, y: number) => `${100 + s * x},${y}`;
  return `M100,58 L${p(7, 58)} C${p(8, 70)} ${p(14, 73)} ${p(28, 77)} C${p(43, 81)} ${p(47, 92)} ${p(49, 108)} C${p(51, 128)} ${p(55, 142)} ${p(58, 160)} C${p(61, 180)} ${p(64, 200)} ${p(68, 222)} C${p(74, 234)} ${p(73, 250)} ${p(68, 256)} C${p(62, 256)} ${p(60, 240)} ${p(60, 226)} C${p(53, 206)} ${p(47, 186)} ${p(44, 164)} C${p(41, 148)} ${p(38, 130)} ${p(35, 116)} C${p(35, 138)} ${p(29, 152)} ${p(28, 168)} C${p(28, 186)} ${p(37, 198)} ${p(39, 218)} C${p(41, 254)} ${p(31, 288)} ${p(29, 312)} C${p(34, 338)} ${p(25, 372)} ${p(20, 400)} C${p(20, 408)} ${p(29, 414)} ${p(30, 420)} L${p(9, 420)} C${p(8, 408)} ${p(9, 402)} ${p(9, 396)} C${p(6, 366)} ${p(9, 338)} ${p(9, 312)} C${p(7, 282)} ${p(4, 256)} ${p(1, 230)} L100,230 Z`;
};

const told = ({ label, size, text }: Config['spots'][number]) =>
  `<strong>${esc(label)}: ${esc(size)}.</strong> ${esc(text)}`;

export default {
  html: ({ text, font, spots }) =>
    `<div class="figure"><div class="scene"><div class="person"><svg viewBox="0 0 200 430" aria-hidden="true"><ellipse cx="100" cy="35" rx="18" ry="24"/><path d="${half(1)}"/><path d="${half(-1)}"/></svg>${spots
      .map(
        ({ x, y, label }, i) =>
          `<button type="button" class="dot" style="left:${x / 2}%;top:${((y / 430) * 100).toFixed(1)}%" aria-label="${esc(label)}" aria-pressed="${i === 0}">${i + 1}</button>`,
      )
      .join(
        '',
      )}</div></div><div><div class="scene low">${say({ text, font, size: 54 })}</div><ol class="keys stack">${spots
      .map(
        ({ label }, i) =>
          `<li><button type="button" aria-pressed="${i === 0}"><b>${i + 1}</b>${esc(label)}</button></li>`,
      )
      .join('')}</ol><p class="told plain" aria-live="polite">${told(spots[0])}</p></div></div>`,
  wire(root, { spots }) {
    const dots = all(root, '.dot');
    const keys = all(root, '.keys button');
    const show = (index: number) => {
      choose(dots, index);
      choose(keys, index);
      one(root, '.told').innerHTML = told(spots[index]);
    };
    dots.forEach((dot, i) => (dot.onclick = () => show(i)));
    keys.forEach((key, i) => (key.onclick = () => show(i)));
  },
} satisfies VisualModule<Config>;
