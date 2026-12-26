/** The alphabets behind the copyable text: each style is [id, name, group, convert]. */
const cp = String.fromCodePoint;
// Each alphabet: first code point of A, a, 0. Holes are letters Unicode keeps elsewhere.
const map =
  (A, a, d, holes = {}) =>
  (c) => {
    if (holes[c]) return holes[c];
    const n = c.charCodeAt(0);
    if (c.length > 1) return c;
    if (n > 64 && n < 91 && A) return cp(A + n - 65);
    if (n > 96 && n < 123 && a) return cp(a + n - 97);
    if (n > 47 && n < 58 && d) return cp(d + n - 48);
    return c;
  };
export const script = map(0x1d49c, 0x1d4b6, 0, {
  B: 'ℬ',
  E: 'ℰ',
  F: 'ℱ',
  H: 'ℋ',
  I: 'ℐ',
  L: 'ℒ',
  M: 'ℳ',
  R: 'ℛ',
  e: 'ℯ',
  g: 'ℊ',
  o: 'ℴ',
});
export const bold = map(0x1d4d0, 0x1d4ea, 0x1d7ce);
const caps = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ';
const wide = map(0xff21, 0xff41, 0xff10);
// Split accents off so é becomes a script e plus its accent.
const conv = (t, f) => [...t.normalize('NFD')].map(f).join('').normalize('NFC');
const mark = (t, m) =>
  [...new Intl.Segmenter().segment(t)]
    .map((s) => (/\s/.test(s.segment) ? s.segment : s.segment + m))
    .join('');
const wrap = (l, r, f) => (t) => l + conv(t, f) + r;
const C = 'Cursive',
  D = 'Decorated',
  F = 'Other fancy';
export const styles = [
  ['cursive', 'Cursive', C, (t) => conv(t, script)],
  ['bold', 'Bold cursive', C, (t) => conv(t, bold)],
  ['mix', 'Cursive with bold capitals', C, (t) => conv(t, (c) => (/[A-Z]/.test(c) ? bold(c) : script(c)))],
  [
    'spaced',
    'Spaced cursive',
    C,
    (t) => [...new Intl.Segmenter().segment(conv(t, script))].map((s) => s.segment).join(' '),
  ],
  ['under', 'Underlined cursive', C, (t) => mark(conv(t, script), '\u0332')],
  ['strike', 'Crossed-out cursive', C, (t) => mark(conv(t, script), '\u0336')],
  ['hearts', 'Heart ends', D, wrap('♡ ', ' ♡', bold)],
  ['heartw', 'Hearts between words', D, (t) => conv(t, bold).replace(/ +/g, ' ♡ ')],
  ['stars', 'Star ends', D, wrap('✧ ', ' ✧', script)],
  ['swirl', 'Swirl frame', D, wrap('꧁ ', ' ꧂', bold)],
  ['leaf', 'Leaf ends', D, wrap('❧ ', ' ☙', script)],
  ['quote', 'Corner quotes', D, wrap('『 ', ' 』', script)],
  ['bi', 'Bold italic', F, (t) => conv(t, map(0x1d468, 0x1d482, 0x1d7ce))],
  ['it', 'Italic', F, (t) => conv(t, map(0x1d434, 0x1d44e, 0, { h: 'ℎ' }))],
  ['si', 'Clean italic', F, (t) => conv(t, map(0x1d608, 0x1d622, 0))],
  ['sb', 'Clean bold', F, (t) => conv(t, map(0x1d5d4, 0x1d5ee, 0x1d7ec))],
  ['fr', 'Gothic', F, (t) => conv(t, map(0x1d504, 0x1d51e, 0, { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' }))],
  ['bf', 'Bold gothic', F, (t) => conv(t, map(0x1d56c, 0x1d586, 0x1d7ce))],
  [
    'ds',
    'Outline',
    F,
    (t) =>
      conv(t, map(0x1d538, 0x1d552, 0x1d7d8, { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' })),
  ],
  [
    'sc',
    'Small capitals',
    F,
    (t) => conv(t, (c) => (/^[a-z]$/.test(c) ? [...caps][c.charCodeAt(0) - 97] : c)),
  ],
  [
    'ci',
    'Bubbles',
    F,
    (t) =>
      conv(t, (c) => (c === '0' ? '⓪' : /^[1-9]$/.test(c) ? cp(0x245f + +c) : map(0x24b6, 0x24d0, 0)(c))),
  ],
  ['wi', 'Wide', F, (t) => conv(t, wide)],
];
