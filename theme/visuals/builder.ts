/** Builder: parts that switch on and off around a phrase, ending in text to copy. */
import { all, choose, convert, esc, letters, one, type VisualModule } from './shared';

interface Part {
  label: string;
  left?: string;
  right?: string;
  /** Goes between the words. */
  join?: string;
  uni?: string;
}
interface Config {
  text: string;
  uni: string;
  groups: { label: string; options: Part[] }[];
  start: number[];
}

const build = ({ text, uni, groups }: Config, picked: number[]) => {
  const parts = groups.map(({ options }, i) => options[picked[i]]);
  const style = parts.find((part) => part.uni)?.uni ?? uni;
  const join = parts.map((part) => part.join).find(Boolean);
  const body = text
    .split(' ')
    .map((word) => convert(word, style))
    .join(join ? ` ${join} ` : ' ');
  return parts.reduce((inner, { left = '', right = '' }) => left + inner + right, body);
};

export default {
  html: (config) =>
    `<div class="scene"><span class="say uni" style="font-size:min(40px,7cqi)">${esc(build(config, config.start))}</span></div><div class="ask">${config.groups
      .map(
        ({ label, options }, g) =>
          `<div role="group" aria-label="${esc(label)}"><strong>${esc(label)}</strong><div class="options">${options.map((option, i) => `<button type="button" aria-pressed="${i === config.start[g]}">${esc(option.label)}</button>`).join('')}</div></div>`,
      )
      .join(
        '',
      )}</div><div class="foot"><span class="tally"></span><button type="button" class="main">Copy this</button></div>`,
  wire(root, config) {
    const picked = [...config.start];
    const render = () => {
      const text = build(config, picked);
      one(root, '.say').textContent = text;
      one(root, '.tally').textContent = `${letters(text).length} characters`;
    };
    all(root, '.ask [role=group]').forEach((group, g) => {
      const buttons = all(group, 'button');
      buttons.forEach(
        (button, i) =>
          (button.onclick = () => {
            picked[g] = i;
            choose(buttons, i);
            render();
          }),
      );
    });
    one(root, '.main').onclick = async () =>
      (await import('theme/scripts/dom.js')).copy(one(root, '.say').textContent, 'Text');
    render();
  },
} satisfies VisualModule<Config>;
