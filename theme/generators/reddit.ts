/** Reddit generator: a comment with cursive letters and Reddit's Markdown, plus title, profile and flair. */
import { copy, toast } from 'theme/scripts/dom.js';
import { byId, escape, find, findAll, start } from './kit';
import { convert, insert, meter, oneBox, part, size } from './social';

type Settings = {
  text: string;
  comment: string;
  title: string;
  about: string;
  flair: string;
  name: string;
  handle: string;
  view: string;
  style: string;
  ends: string;
  breaks: boolean;
};

const fancy = /[\u{1d400}-\u{1d7ff}\u2100-\u214f\uff21-\uff5a]/gu;
const plain = (text: string) => text.replace(fancy, (letter) => letter.normalize('NFKC'));

/** Marks that change words inside a line. Code is taken out first, so nothing in it is read as a mark. */
function inline(text: string) {
  const code: string[] = [];
  return escape(text)
    .replace(/`([^`]+)`/g, (_, inner) => `\uE000${code.push(inner) - 1}\uE000`)
    .replace(/>!(\S|\S.*?\S)!&lt;/g, '<button type="button" class="rd-spoiler">$1</button>')
    .replace(/\*\*(\S|\S.*?\S)\*\*/g, '<b>$1</b>')
    .replace(/\*(\S|\S.*?\S)\*/g, '<i>$1</i>')
    .replace(/~~(\S|\S.*?\S)~~/g, '<s>$1</s>')
    .replace(/\^\(([^)]+)\)|\^(\S+)/g, (_, many, one) => `<sup>${many ?? one}</sup>`)
    .replace(/\uE000(\d+)\uE000/g, (_, i) => `<code>${code[Number(i)]}</code>`);
}
/** Blank lines part the paragraphs. A single new line only counts when breaks are kept. */
const render = ({ comment, breaks }: Settings) =>
  comment
    .split(/\n\s*\n/)
    .filter((block) => block.trim())
    .map((block) => {
      const quote = /^>(?!!)/.test(block);
      const lines = block
        .split('\n')
        .map((line) => inline(quote ? line.replace(/^>(?!!)\s?/, '') : line.trimEnd()));
      return `<${quote ? 'blockquote' : 'p'}>${lines.join(breaks ? '<br>' : ' ')}</${quote ? 'blockquote' : 'p'}>`;
    })
    .join('');
/** Two spaces at the end of a line are how Reddit is told to keep a break. */
const ready = ({ comment, breaks }: Settings) =>
  breaks ? comment.replace(/([^\s])[ \t]*\n(?=[^\n])/g, '$1  \n') : comment;

const flair = (s: Settings) => {
  const [left, right] = s.ends.split('|');
  return s.flair.trim() && `${left}${convert(s.style, s.flair.trim())}${right}`;
};
const about = (s: Settings) => part(s.style, 'line', s.about);
const outputs: Record<string, { name: string; make: (s: Settings) => string }> = {
  comment: { name: 'comment', make: ready },
  title: { name: 'title', make: (s) => s.title },
  about: { name: 'About text', make: about },
  flair: { name: 'flair', make: flair },
};

const tool = start<Settings>({
  update: oneBox<Settings>({
    comment: { key: 'comment', label: 'Write your comment', max: 10000 },
    title: { key: 'title', label: 'Write your post title', max: 400 },
    about: { key: 'about', label: 'Write your About text', max: 300 },
    flair: { key: 'flair', label: 'Write your user flair', max: 90 },
  }),
  draw(s) {
    const { view } = s;
    for (const panel of findAll('[data-view]')) panel.hidden = panel.dataset.view !== view;
    const user = s.handle.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 20) || 'username';
    findAll('.rd-user').forEach((spot) => (spot.textContent = `u/${user}`));
    byId('rd-comment').innerHTML = render(s) || '<p>Your comment</p>';
    byId('rd-title').textContent = s.title || 'Your title';
    byId('rd-name').textContent = convert(s.style, s.name) || 'Display name';
    byId('rd-about').textContent = about(s) || 'About you';
    byId('rd-flair').textContent = flair(s) || 'Flair';

    const letters = s.comment.match(/\p{L}/gu)?.length ?? 0;
    const share = letters ? Math.round(((s.comment.match(fancy)?.length ?? 0) / letters) * 100) : 0;
    const styled = plain(s.title) !== s.title;
    byId('meter').innerHTML = {
      comment: () =>
        `<b class="${share > 30 ? 'bad' : ''}">${share}% of the letters are cursive</b><i style="--fill:${share}%"></i><span>${share > 30 ? 'That is a lot for one comment. Try only the first few words.' : share ? 'A light touch. The comment stays easy to read.' : 'All plain so far. Select a few words above.'}</span>`,
      title: () => meter('Title', size(s.title), 300, 'Put the subject in the first few words.'),
      about: () =>
        meter('About', size(about(s)), 200) + meter('Display name', size(convert(s.style, s.name)), 30),
      flair: () =>
        meter('Flair', size(flair(s)), 64, 'Shorter is better. It sits beside your name on a phone.'),
    }[view]!();
    byId('verdict').innerHTML = styled
      ? '<b class="bad">This title has special letters.</b> Some subreddits remove titles like this automatically, and search may not find it.'
      : '<b>A plain title.</b> Search can read it, and so can everyone else.';
    byId('rd-plain').hidden = !styled;
    find('[data-act="copy"]').textContent = `Copy ${outputs[view].name}`;
  },
  buttons: {
    copy: (s) => copy(outputs[s.view].make(s), 'Text'),
    name: (s) => copy(convert(s.style, s.name), 'Display name'),
    plain(s) {
      tool.set({ text: plain(s.title) });
      toast('Title is plain now');
    },
  },
});

const marks: Record<string, [string, string]> = {
  spoiler: ['>!', '!<'],
  bold: ['**', '**'],
  italic: ['*', '*'],
  strike: ['~~', '~~'],
  raised: ['^(', ')'],
  code: ['`', '`'],
};
const bar = byId('rd-bar');
// Pressing a button must not take the selection away from the writing box.
bar.onpointerdown = (event) => event.preventDefault();
bar.onclick = ({ target }) => {
  const how = (target as Element).closest<HTMLElement>('[data-how]')?.dataset.how;
  if (!how) return;
  const box = byId<HTMLTextAreaElement>('text');
  const from = box.selectionStart;
  if (!box.value.slice(from, box.selectionEnd).trim()) return toast('Select some words first');
  const done = insert((text) => {
    const [, before, words, after] = text.match(/^(\s*)([\s\S]*?)(\s*)$/)!;
    if (how === 'plain')
      return (
        before +
        plain(words)
          .replace(/\^\(([^)]*)\)/g, '$1')
          .replace(/\*\*|~~|>!|!<|`|\*/g, '') +
        after
      );
    if (how === 'cursive' || how === 'light')
      return before + convert(how === 'light' ? 'cursive' : 'bold', plain(words)) + after;
    const [left, right] = marks[how];
    return before + left + words + right + after;
  });
  if (!done) return toast('There is no room for that');
  box.setSelectionRange(from, box.selectionEnd);
};
// A spoiler in the preview opens and closes, as it does on the site.
byId('rd-comment').onclick = ({ target }) =>
  (target as Element).closest('.rd-spoiler')?.classList.toggle('open');
