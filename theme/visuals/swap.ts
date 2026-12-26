/** Letter swap: each typed letter beside its Unicode twin, with the code behind the chosen one. */
import { all, convert, esc, letters, one, type VisualModule } from './shared';

interface Config {
  text: string;
  uni: 'cursive' | 'bold';
}

const hex = (letter: string) => `U+${letter.codePointAt(0)!.toString(16).toUpperCase().padStart(4, '0')}`;

/** The official Unicode name, worked out from the code point. */
export function unicodeName(letter: string): string {
  const code = letter.codePointAt(0)!;
  const range = (start: number, name: string, from: number) =>
    code >= start && code < start + 26 ? `${name} ${String.fromCharCode(from + code - start)}` : '';
  const plain = letter.normalize('NFKC');
  return (
    range(0x1d49c, 'Mathematical script capital', 65) ||
    range(0x1d4b6, 'Mathematical script small', 65) ||
    range(0x1d4d0, 'Mathematical bold script capital', 65) ||
    range(0x1d4ea, 'Mathematical bold script small', 65) ||
    (code >= 0x1d7ce && code < 0x1d7d8 ? `Mathematical bold digit ${plain}` : '') ||
    (code >= 0x210a && code <= 0x2134
      ? `Script ${/[A-Z]/.test(plain) ? 'capital' : 'small'} ${plain.toUpperCase()}`
      : '')
  );
}

const tiles = (text: string, uni: string) =>
  letters(text)
    .map((letter, index) => {
      const twin = convert(letter, uni);
      return letter.trim()
        ? `<button type="button" data-i="${index}" class="${twin === letter ? 'same' : ''}" aria-label="${esc(letter)}"><b>${esc(letter)}</b><i class="uni">${esc(twin)}</i></button>`
        : '<span class="gap"></span>';
    })
    .join('');

const detail = (letter: string, uni: string) => {
  const twin = convert(letter, uni);
  const base = twin.normalize('NFD');
  return twin === letter
    ? `<b class="big">${esc(letter)}</b><p><strong>${esc(letter)} stays as it is.</strong> Unicode has no cursive version of this character.</p>`
    : `<b class="big uni">${esc(twin)}</b><p><strong>${esc(letter)} is ${hex(letter)}.</strong> Its twin is ${hex(base)}, named “${unicodeName([...base][0])}”.</p>`;
};

export default {
  html: ({ text, uni }) =>
    `<label class="mini-field">Your word<input value="${esc(text)}" maxlength="14" spellcheck="false"></label><div class="tiles">${tiles(text, uni)}</div><div class="told" aria-live="polite">${detail(letters(text)[0], uni)}</div>`,
  wire(root, { uni }) {
    const input = one<HTMLInputElement>(root, 'input');
    const show = (index: number) => {
      const letter = letters(input.value)[index];
      if (!letter) return;
      all(root, '.tiles button').forEach((button) =>
        button.setAttribute('aria-pressed', String(button.dataset.i === String(index))),
      );
      one(root, '.told').innerHTML = detail(letter, uni);
    };
    input.oninput = () => {
      one(root, '.tiles').innerHTML = tiles(input.value, uni);
      show(letters(input.value).findIndex((letter) => letter.trim()));
    };
    one(root, '.tiles').onclick = ({ target }) => {
      const button = (target as Element).closest('button');
      if (button) show(Number(button.dataset.i));
    };
    show(0);
  },
} satisfies VisualModule<Config>;
