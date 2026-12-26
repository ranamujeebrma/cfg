/** Copy and paste generator: tap the words that should turn cursive, choose where they go, copy, then check the paste. */
import { copy } from 'theme/scripts/dom.js';
import { styles } from 'theme/scripts/unicode-styles.js';
import { byId, escape, find, start } from './kit';

type Settings = { text: string; style: string; place: string; plain: string };

const convert = (id: string, text: string) =>
  (styles.find((style) => style[0] === id)![3] as (text: string) => string)(text);
/** Limits as published by each app. `heavy` marks places that count one cursive letter as two. */
const places: Record<string, { name: string; max: number; heavy?: boolean; tip: string }> = {
  igbio: {
    name: 'Instagram bio',
    max: 150,
    tip: 'Keep your job, place or offer in ordinary letters so search can find it.',
  },
  igcaption: {
    name: 'Instagram caption',
    max: 2200,
    tip: 'Use cursive for the first line and leave hashtags alone.',
  },
  tiktok: {
    name: 'TikTok bio',
    max: 80,
    tip: 'Very short. One cursive word goes further than a full sentence.',
  },
  x: {
    name: 'X post',
    max: 280,
    heavy: true,
    tip: 'X counts characters like these as two, so a cursive post holds about half as much.',
  },
  whatsapp: {
    name: 'WhatsApp about',
    max: 139,
    tip: 'Older phones may show boxes. Bold cursive is the safest choice.',
  },
  facebook: {
    name: 'Facebook bio',
    max: 101,
    tip: 'Good for one short line. Page names have their own rules, so keep those plain.',
  },
};

const parts = (text: string) => text.split(/(\s+)/);
const skip = (s: Settings) => new Set(s.plain.split(',').filter(Boolean).map(Number));
const result = (s: Settings) => {
  const plain = skip(s);
  return parts(s.text)
    .map((part, i) => (plain.has(i) || !part.trim() ? part : convert(s.style, part)))
    .join('');
};

const tool = start<Settings>({
  draw(s) {
    const plain = skip(s);
    byId('words').innerHTML = parts(s.text)
      .map((part, i) =>
        part.trim()
          ? `<button type="button" data-i="${i}" aria-pressed="${!plain.has(i)}" class="uni-text">${escape(plain.has(i) ? part : convert(s.style, part))}</button>`
          : '',
      )
      .join('');
    const made = result(s);
    const { name, max, heavy, tip } = places[s.place];
    const used = [...made].reduce((sum, char) => sum + (heavy && char.codePointAt(0)! > 0x10ff ? 2 : 1), 0);
    byId('made').textContent = made || ' ';
    byId('room').innerHTML =
      `<b class="${used > max ? 'bad' : ''}">${used} of ${max} for ${name}</b><i style="--fill:${Math.min(100, (used / max) * 100)}%"></i><span>${used > max ? `${used - max} over. Shorten it or keep more words plain.` : tip}</span>`;
    test();
  },
  buttons: {
    copy: (s) => copy(result(s), 'Text'),
    every() {
      tool.set({ plain: '' });
    },
    first(s) {
      tool.set({
        plain: parts(s.text)
          .map((part, i) => (part.trim() && i > 0 ? i : ''))
          .filter(String)
          .join(','),
      });
    },
    links(s) {
      tool.set({
        plain: parts(s.text)
          .map((part, i) => (/^[@#]|https?:|www\.|\.\w{2,}$/i.test(part) ? i : ''))
          .filter(String)
          .join(','),
      });
    },
  },
});
byId('words').onclick = ({ target }) => {
  const button = (target as Element).closest<HTMLElement>('button');
  if (!button) return;
  const plain = skip(tool.settings);
  const index = Number(button.dataset.i);
  if (!plain.delete(index)) plain.add(index);
  tool.set({ plain: [...plain].join(',') });
};
/** Compares what was pasted with what was copied. */
function test() {
  const pasted = byId<HTMLTextAreaElement>('paste').value;
  const made = byId('made').textContent!;
  const box = find('#verdict');
  if (!pasted) box.textContent = 'Paste here to check that the letters survived.';
  else if (pasted === made) box.textContent = 'It matches. Every letter arrived.';
  else if (pasted === made.normalize('NFKC'))
    box.textContent = 'The app changed it back to plain letters. Save an image instead.';
  else if (/[?\uFFFD]{2,}/.test(pasted))
    box.textContent = 'The letters were lost and replaced. Try bold cursive or another app.';
  else box.textContent = 'This is different from the text above. Copy again, then paste.';
}
byId('paste').oninput = test;
