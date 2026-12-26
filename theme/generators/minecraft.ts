/** Minecraft generator: signs, books and server messages, measured in the game's own pixels. */
import { copy, toast } from 'theme/scripts/dom.js';
import { byId, escape, find, findAll, start } from './kit';
import { convert, insert, meter, oneBox, size } from './social';

type Settings = {
  text: string;
  sign: string;
  book: string;
  motd: string;
  view: string;
  edition: string;
  look: string;
};

const colours: Record<string, string> = {
  '0': '#000000',
  '1': '#0000AA',
  '2': '#00AA00',
  '3': '#00AAAA',
  '4': '#AA0000',
  '5': '#AA00AA',
  '6': '#FFAA00',
  '7': '#AAAAAA',
  '8': '#555555',
  '9': '#5555FF',
  a: '#55FF55',
  b: '#55FFFF',
  c: '#FF5555',
  d: '#FF55FF',
  e: '#FFFF55',
  f: '#FFFFFF',
};
/** Script letters old enough to sit in the part of Unicode that Bedrock can draw. */
const early: Record<string, string> = {
  B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', l: 'ℓ', o: 'ℴ',
}; // prettier-ignore
/** Changes the letters but leaves § codes alone. */
const dress = (s: Settings, text: string) =>
  text
    .split(/(§.)/)
    .map((piece) =>
      piece.startsWith('§')
        ? piece
        : s.look === 'early'
          ? [...piece].map((char) => early[char] ?? char).join('')
          : s.look === 'caps'
            ? convert('sc', piece.toLowerCase())
            : s.look === 'cursive'
              ? convert('cursive', piece)
              : piece,
    )
    .join('');

const widths: Record<string, number> = {};
for (const [chars, width] of [
  ["!',.:;i|", 2],
  ['`l', 3],
  [' It[]', 4],
  ['"()*<>fk{}', 5],
  ['@~', 7],
] as [string, number][])
  for (const char of chars) widths[char] = width;
/** Width in game pixels: the known default font, and an estimate for everything else. */
const wide = (text: string) =>
  [...text.replace(/§./g, '')].reduce(
    (sum, char) => sum + (widths[char] ?? (char.codePointAt(0)! > 0xffff ? 9 : 6)),
    0,
  );

/** Splits a line at spaces so it fits the page, as a book does. */
function wrapLine(line: string, max: number) {
  const lines: string[] = [];
  let now = '';
  for (const word of line.split(' ')) {
    const next = now ? `${now} ${word}` : word;
    if (now && wide(next) > max) {
      lines.push(now);
      now = word;
    } else now = next;
  }
  return [...lines, now];
}

/** Turns § codes into coloured, bold or italic pieces. */
function paint(s: Settings, text: string) {
  let colour = '';
  let marks = new Set<string>();
  return text
    .split(/(§.)/)
    .map((piece) => {
      if (piece.startsWith('§')) {
        const key = piece[1]?.toLowerCase() ?? '';
        if (colours[key]) {
          colour = colours[key];
          marks = new Set();
        } else if (key === 'r') {
          colour = '';
          marks = new Set();
        } else marks.add(key);
        return '';
      }
      const shown = s.edition === 'bedrock' ? piece.replace(/[\u{10000}-\u{10ffff}]/gu, '\u25A1') : piece;
      const css = `${colour ? `color:${colour};` : ''}${marks.has('l') ? 'font-weight:700;' : ''}${marks.has('o') ? 'font-style:italic;' : ''}${marks.has('n') || marks.has('m') ? `text-decoration:${marks.has('n') ? 'underline ' : ''}${marks.has('m') ? 'line-through' : ''};` : ''}`;
      return piece && `<span style="${css}">${escape(shown)}</span>`;
    })
    .join('');
}

const body = (s: Settings) => dress(s, s[s.view as 'sign' | 'book' | 'motd']);
/** server.properties is read as plain ASCII, so everything else is written as \uXXXX. */
const properties = (text: string) =>
  `motd=${text
    .split('\n')
    .slice(0, 2)
    .join('\\n')
    .replace(
      /[^\x20-\x7e]/g,
      (char) => `\\u${char.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')}`,
    )}`;

start<Settings>({
  update: oneBox<Settings>({
    sign: { key: 'sign', label: 'Write your sign, up to four lines', max: 120 },
    book: { key: 'book', label: 'Write a page of your book', max: 600 },
    motd: { key: 'motd', label: 'Write your server message, up to two lines', max: 200 },
  }),
  draw(s) {
    for (const panel of findAll('[data-view]')) panel.hidden = panel.dataset.view !== s.view;
    const text = body(s);
    const lines = text.split('\n');
    const bedrock = s.edition === 'bedrock';
    // Java signs and books have no colour codes; server messages have them in both.
    byId('mc-codes').hidden = s.view !== 'motd' && !bedrock;
    const lost = [...text].filter((char) => char.codePointAt(0)! > 0xffff).length;
    byId('verdict').innerHTML =
      bedrock && lost
        ? `<b class="bad">${lost} ${lost === 1 ? 'character' : 'characters'} will be blank on Bedrock.</b> Choose Small capitals or Early script letters instead.`
        : lost
          ? '<b>Works on Java, in small pixel letters.</b> Friends on Bedrock would see blanks.'
          : '<b>Safe on Java and Bedrock.</b>';
    if (s.view === 'sign') {
      byId('mc-sign').innerHTML = [0, 1, 2, 3].map((i) => `<p>${paint(s, lines[i] ?? '')}</p>`).join('');
      byId('meter').innerHTML = lines
        .slice(0, 4)
        .map((line, i) => meter(`Line ${i + 1} width`, wide(line), 90))
        .join('');
      if (lines.length > 4)
        byId('meter').innerHTML += '<b class="bad">A sign has four lines. The rest is left off.</b>';
    } else if (s.view === 'book') {
      const pages = lines.flatMap((line) => wrapLine(line, 114));
      byId('mc-book').innerHTML = pages
        .slice(0, 14)
        .map((line) => `<p>${paint(s, line)}</p>`)
        .join('');
      byId('meter').innerHTML =
        meter('Lines on the page', pages.length, 14) + meter('Characters', size(text), bedrock ? 256 : 1023);
    } else {
      byId('mc-motd').innerHTML = [0, 1].map((i) => `<p>${paint(s, lines[i] ?? '')}</p>`).join('');
      byId('meter').innerHTML = lines
        .slice(0, 2)
        .map((line, i) =>
          meter(
            `Line ${i + 1}`,
            size(line.replace(/§./g, '')),
            45,
            i ? '' : 'About 45 characters show. Bold takes more room.',
          ),
        )
        .join('');
      byId('mc-props').textContent = properties(text);
    }
    find('[data-act="copy"]').textContent =
      s.view === 'sign' ? 'Copy sign text' : s.view === 'book' ? 'Copy page' : 'Copy server message';
  },
  buttons: {
    copy: (s) => copy(body(s), 'Text'),
    props: (s) => copy(properties(body(s)), 'server.properties line'),
  },
});
const codes = byId('mc-codes');
codes.onpointerdown = (event) => event.preventDefault();
codes.onclick = ({ target }) => {
  const code = (target as Element).closest<HTMLElement>('[data-code]')?.dataset.code;
  if (code && !insert((text) => `§${code}${text}`)) toast('There is no room for that');
};
