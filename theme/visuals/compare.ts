/** Compare: two versions of the same words under one divider that the visitor drags. */
import { esc, one, say, type Look, type VisualModule } from './shared';

interface Side extends Look {
  label: string;
  ground?: string;
  ink?: string;
}
interface Config {
  a: Side;
  b: Side;
  note: string;
}

const layer = (side: Side, name: string) =>
  `<div class="layer ${name}" style="${side.ground ? `background:${side.ground};` : ''}${side.ink ? `color:${side.ink}` : ''}">${say(side)}<small>${esc(side.label)}</small></div>`;

export default {
  html: ({ a, b, note }) =>
    `<div class="scene split" style="--at:50%">${layer(a, 'a')}${layer(b, 'b')}<i class="bar-line" aria-hidden="true"></i><input type="range" min="0" max="100" value="50" aria-label="${esc(a.label)} or ${esc(b.label)}"></div><p class="told plain">${esc(note)}</p>`,
  wire(root) {
    const input = one<HTMLInputElement>(root, 'input');
    input.oninput = () => one(root, '.split').style.setProperty('--at', `${input.value}%`);
  },
} satisfies VisualModule<Config>;
