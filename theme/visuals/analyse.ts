/** Analyse: the visitor's own words, checked letter by letter or against the length limits of real places. */
import { convert, esc, letters, one, type VisualModule } from './shared';
import { unicodeName } from './swap';

interface Config {
  mode: 'coverage' | 'reader' | 'limits' | 'clean';
  text: string;
  uni?: string;
  label?: string;
  limits?: { place: string; max: number; double?: boolean }[];
}

/** Letters outside the basic plane take two units in most software. */
const units = (text: string) => text.length;
const points = (text: string) => [...text].length;

const views: Record<Config['mode'], (text: string, config: Config) => string> = {
  coverage(text, { uni = 'bold' }) {
    const chars = letters(text);
    const marked = chars.map((char) => ({ char, twin: convert(char, uni) }));
    const real = marked.filter(({ char }) => char.trim());
    const changed = real.filter(({ char, twin }) => char !== twin).length;
    return `<div class="tiles flat">${marked
      .map(({ char, twin }) =>
        char.trim()
          ? `<span class="${char === twin ? 'same' : ''}"><b>${esc(char)}</b><i class="uni">${esc(twin)}</i></span>`
          : '<span class="gap"></span>',
      )
      .join(
        '',
      )}</div><p class="told plain"><strong>${changed} of ${real.length}</strong> ${real.length === 1 ? 'character changes' : 'characters change'}. ${changed === real.length ? 'Every one has a cursive twin.' : 'The dashed ones have no cursive twin, so they stay as you typed them.'}</p>`;
  },
  reader(text, { uni = 'bold' }) {
    const twins = letters(convert(text, uni));
    return `<div class="twin"><div><small>What people see</small><b class="uni">${esc(twins.join(''))}</b></div><div><small>What a screen reader may say</small><p>${twins
      .map((char) =>
        char.trim()
          ? `<span>${esc(unicodeName([...char.normalize('NFD')][0]).toLowerCase() || char)}</span>`
          : '<span>space</span>',
      )
      .join(' ')}</p></div></div>`;
  },
  limits(text, { uni = 'bold', limits = [] }) {
    const styled = convert(text, uni);
    return `<div class="uni sample">${esc(styled) || '&nbsp;'}</div><ul class="meters">${limits
      .map(({ place, max, double }) => {
        const count = double ? units(styled) : points(styled);
        return `<li class="${count > max ? 'over' : ''}"><span>${esc(place)}</span><i style="--fill:${Math.min(100, (count / max) * 100).toFixed(1)}%"></i><b>${count} / ${max}</b></li>`;
      })
      .join('')}</ul>`;
  },
  clean(text) {
    const plain = text.normalize('NFKC').replace(/[\u0332\u0336]/g, '');
    return `<div class="twin"><div><small>Ordinary text</small><b>${esc(plain) || '&nbsp;'}</b></div><div><small>What changed</small><p>${plain === text ? 'Nothing. This is already plain text.' : `${points(text) - [...text].filter((c) => plain.includes(c)).length} styled characters are back to normal, so search and screen readers can use them.`}</p></div></div>`;
  },
};

export default {
  html: (config) =>
    `<label class="mini-field">${esc(config.label ?? 'Try your own words')}<input value="${esc(config.mode === 'clean' ? convert(config.text, config.uni) : config.text)}" maxlength="${config.mode === 'limits' ? 220 : 24}" spellcheck="false"></label><div class="result" aria-live="polite">${views[config.mode](config.mode === 'clean' ? convert(config.text, config.uni) : config.text, config)}</div>`,
  wire(root, config) {
    const input = one<HTMLInputElement>(root, 'input');
    input.oninput = () => (one(root, '.result').innerHTML = views[config.mode](input.value, config));
  },
} satisfies VisualModule<Config>;
