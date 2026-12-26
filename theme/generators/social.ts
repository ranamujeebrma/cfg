/** Text helpers shared by the social media and game generators. */
import { styles } from 'theme/scripts/unicode-styles.js';
import { byId, find } from './kit';

export const convert = (id: string, text: string): string => {
  const style = styles.find(([key]) => key === id);
  return style ? (style[3] as (text: string) => string)(text) : text;
};
export const glyphs = (text: string) => [...new Intl.Segmenter().segment(text)].map(({ segment }) => segment);
/** Characters as most apps count them: one for each code point. */
export const size = (text: string) => [...text].length;
/** Links, handles and hashtags stay plain, because cursive ones stop working. */
export const safe = (id: string, text: string) =>
  text
    .split(/(\s+)/)
    .map((part) => (/^[@#]|https?:|www\.|\.[a-z]{2,}(\/|$)/i.test(part) ? part : convert(id, part)))
    .join('');
/** Turns the first word, the first line or everything cursive. */
export const part = (id: string, which: string, text: string) => {
  if (which === 'all') return safe(id, text);
  if (which === 'line') return text.replace(/^[^\n]*/, (line) => safe(id, line));
  return text.replace(/\S+/, (word) => safe(id, word));
};

/** A count with a bar, red once it is over the limit. */
export const meter = (label: string, used: number, max: number, note = '') =>
  `<b class="${used > max ? 'bad' : ''}">${label}: ${used} of ${max}</b><i style="--fill:${Math.min(100, (used / max) * 100)}%"></i>${used > max ? `<span>${used - max} over the limit.</span>` : note ? `<span>${note}</span>` : ''}`;

/** Lets the one writing box edit a different setting in each view. Use as the generator's `update`. */
export function oneBox<S extends { text: string; view: string }>(
  fields: Record<string, { key: keyof S; label: string; max: number }>,
) {
  let shown = '';
  return (s: S) => {
    const box = byId<HTMLTextAreaElement>('text');
    const { key, label, max } = fields[s.view];
    if (shown && shown !== s.view) s.text = s[key] as string;
    else s[key] = s.text as S[keyof S];
    shown = s.view;
    box.maxLength = max;
    box.value = s.text;
    find('label[for="text"]').textContent = label;
    byId('count').textContent = `${s.text.length} of ${max}`;
  };
}

/** Puts text into the writing box at the cursor, or around the selected words. */
export function insert(change: (selected: string) => string) {
  const box = byId<HTMLTextAreaElement>('text');
  const { selectionStart: from, selectionEnd: to, value } = box;
  const made = change(value.slice(from, to));
  if (value.length - (to - from) + made.length > box.maxLength) return false;
  box.focus();
  box.setRangeText(made, from, to, 'end');
  box.dispatchEvent(new Event('input'));
  return true;
}
