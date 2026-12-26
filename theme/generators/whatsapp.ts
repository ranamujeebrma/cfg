/** WhatsApp generator: messages that mix cursive letters with WhatsApp's own formatting, plus About and group names. */
import { copy, toast } from 'theme/scripts/dom.js';
import { app, byId, escape, find, findAll, start } from './kit';
import { convert, insert, meter, oneBox, size } from './social';

type Settings = { text: string; message: string; about: string; group: string; view: string };

/** Draws a message the way WhatsApp reads its formatting symbols. */
export function render(text: string) {
  const code: string[] = [];
  let html = escape(text).replace(/```([\s\S]+?)```/g, (_, inner) => `\uE000${code.push(inner) - 1}\uE000`);
  const rules: [string, string][] = [
    ['\\*', 'b'],
    ['_', 'i'],
    ['~', 's'],
  ];
  for (const [mark, tag] of rules)
    html = html.replace(
      new RegExp(`(^|[^\\p{L}\\p{N}])${mark}(\\S|\\S[^\\n]*?\\S)${mark}(?![\\p{L}\\p{N}])`, 'gu'),
      `$1<${tag}>$2</${tag}>`,
    );
  html = html
    .split('\n')
    .map((line) => (line.startsWith('> ') ? `<q>${line.slice(2)}</q>` : line.replace(/^[-*] /, '• ')))
    .join('\n');
  return html.replace(/\uE000(\d+)\uE000/g, (_, i) => `<code>${code[Number(i)]}</code>`);
}

const marks: Record<string, string> = { bold: '*', italic: '_', strike: '~', mono: '```' };
const plain = (text: string) => text.normalize('NFKC').replace(/```|[*_~]/g, '');

const tool = start<Settings>({
  update: oneBox<Settings>({
    message: { key: 'message', label: 'Write your message', max: 1200 },
    about: { key: 'about', label: 'Write your About line', max: 200 },
    group: { key: 'group', label: 'Write the group name', max: 140 },
  }),
  draw(s) {
    const { view } = s;
    for (const panel of findAll('[data-view]')) panel.hidden = panel.dataset.view !== view;
    byId('wa-bubble').innerHTML = `${render(s.message) || 'Your message'}<small>18:42 ✓✓</small>`;
    byId('wa-about').textContent = s.about || 'About';
    byId('wa-group').textContent = s.group || 'Group name';
    byId('meter').innerHTML =
      view === 'about'
        ? meter('About', size(s.about), 139)
        : view === 'group'
          ? meter('Group name', size(s.group), 100, 'The chat list shows roughly the first 25 characters.')
          : `<b>${size(s.message)} characters</b><span>The stars and underscores disappear once the message is sent.</span>`;
    find('[data-act="copy"]').textContent =
      view === 'about' ? 'Copy About line' : view === 'group' ? 'Copy group name' : 'Copy message';
  },
  buttons: { copy: (s) => copy(s.text, 'Text') },
});

// Pressing a button must not take the selection away from the writing box.
const bar = byId('wa-bar');
bar.onpointerdown = (event) => event.preventDefault();
bar.onclick = ({ target }) => {
  const how = (target as Element).closest<HTMLElement>('[data-how]')?.dataset.how;
  if (!how) return;
  const box = byId<HTMLTextAreaElement>('text');
  if (box.selectionStart === box.selectionEnd) {
    // Nothing selected: take the word at the cursor.
    const { value, selectionStart: at } = box;
    const from = value.slice(0, at).search(/\S+$/);
    const to = at + (value.slice(at).match(/^\S+/)?.[0].length ?? 0);
    box.setSelectionRange(from < 0 ? at : from, to);
  }
  if (box.selectionStart === box.selectionEnd) return toast('Select some words first');
  const from = box.selectionStart;
  const done = insert((text) => {
    const [, before, words, after] = text.match(/^(\s*)([\s\S]*?)(\s*)$/)!;
    if (how === 'plain') return before + plain(words) + after;
    if (how === 'cursive' || how === 'light')
      return before + convert(how === 'light' ? 'cursive' : 'bold', words.normalize('NFKC')) + after;
    return before + marks[how] + words + marks[how] + after;
  });
  if (!done) return toast('There is no room for that');
  box.setSelectionRange(from, box.selectionEnd);
};
byId('wa-ready').onclick = ({ target }) => {
  const button = (target as Element).closest<HTMLElement>('[data-line]');
  if (button) tool.set({ text: button.dataset.line! });
  if (button) app.scrollIntoView({ block: 'nearest' });
};
