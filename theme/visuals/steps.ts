/** Steps: a small screen or sheet that changes as the visitor moves through a process. */
import { all, choose, esc, one, say, type Look, type VisualModule } from './shared';

type Piece = Partial<Look> & {
  kind: 'field' | 'row' | 'bubble' | 'button' | 'sheet' | 'toast' | 'note';
  on?: boolean;
  button?: string;
};
interface Config {
  frame: 'phone' | 'sheet';
  steps: { title: string; text: string; scene: Piece[] }[];
}

const piece = ({ kind, on, button, ...look }: Piece) => {
  const text =
    kind === 'button' || kind === 'toast' || kind === 'note'
      ? esc(look.text ?? '')
      : say({ text: '', ...look });
  return `<div class="p-${kind} ${on ? 'on' : ''}">${text}${button ? `<b>${esc(button)}</b>` : ''}</div>`;
};
const draw = (scene: Piece[]) => scene.map(piece).join('');

export default {
  html: ({ frame, steps }) =>
    `<div class="walk"><div class="scene"><div class="${frame}">${draw(steps[0].scene)}</div></div><div><ol class="keys stack">${steps
      .map(
        ({ title }, i) =>
          `<li><button type="button" aria-pressed="${i === 0}"><b>${i + 1}</b>${esc(title)}</button></li>`,
      )
      .join(
        '',
      )}</ol><p class="told plain" aria-live="polite">${esc(steps[0].text)}</p><button type="button" class="line next">Next step</button></div></div>`,
  wire(root, { frame, steps }) {
    const buttons = all(root, '.keys button');
    let now = 0;
    const show = (index: number) => {
      now = index % steps.length;
      choose(buttons, now);
      one(root, `.${frame}`).innerHTML = draw(steps[now].scene);
      one(root, '.told').textContent = steps[now].text;
      one(root, '.next').textContent = now === steps.length - 1 ? 'Start again' : 'Next step';
    };
    buttons.forEach((button, i) => (button.onclick = () => show(i)));
    one(root, '.next').onclick = () => show(now + 1);
  },
} satisfies VisualModule<Config>;
