/** Lines: ready-made wording by theme. Each line can go straight on the card at the top of the page, or be copied. */
import { all, choose, esc, one, type VisualModule } from './shared';

interface Config {
  sets: { label: string; lines: string[] }[];
}

const list = (lines: string[]) =>
  lines
    .map(
      (line) =>
        `<li><p>${esc(line)}</p><span><button type="button" class="line" data-do="use">Use on card</button><button type="button" data-do="copy">Copy</button></span></li>`,
    )
    .join('');

export default {
  html: ({ sets }) =>
    `<div class="options" role="group">${sets
      .map(({ label }, i) => `<button type="button" aria-pressed="${i === 0}">${esc(label)}</button>`)
      .join('')}</div><ul class="wishes">${list(sets[0].lines)}</ul>`,
  wire(root, { sets }) {
    const buttons = all(root, '.options button');
    const box = one(root, '.wishes');
    buttons.forEach(
      (button, i) =>
        (button.onclick = () => {
          choose(buttons, i);
          box.innerHTML = list(sets[i].lines);
        }),
    );
    box.onclick = async ({ target }) => {
      const button = (target as Element).closest('button');
      if (!button) return;
      const text = button.closest('li')!.querySelector('p')!.textContent!;
      if (button.dataset.do === 'use') dispatchEvent(new CustomEvent('card-line', { detail: text }));
      else (await import('theme/scripts/dom.js')).copy(text, 'Text');
    };
  },
} satisfies VisualModule<Config>;
