/** Facebook generator: a post whose first line is cursive, a short bio, and a check for profile names. */
import { copy, toast } from 'theme/scripts/dom.js';
import { byId, escape, find, findAll, start } from './kit';
import { convert, meter, oneBox, part, size } from './social';

type Settings = {
  text: string;
  post: string;
  bio: string;
  person: string;
  view: string;
  style: string;
  fold: string;
};

/** What Facebook's name rules turn down, as far as a page can tell. */
function nameProblems(name: string) {
  const problems: string[] = [];
  if (/[\u{1d400}-\u{1d7ff}\u2100-\u214f\uff01-\uff5e]/u.test(name))
    problems.push('It holds cursive or styled characters, which count as symbols.');
  if (/\p{N}/u.test(name.normalize('NFKC'))) problems.push('It holds a number.');
  if (/\p{Extended_Pictographic}|[^\p{L}\p{M}\p{N}\s.'’-]/u.test(name.normalize('NFKC')))
    problems.push('It holds a symbol, an emoji or unusual punctuation.');
  if (/\p{Ll}\p{Lu}.*\p{Lu}|\p{Lu}{4,}/u.test(name)) problems.push('The capitals are unusual.');
  if (/(.)\1\1/u.test(name)) problems.push('One letter repeats three times.');
  if (name.trim().split(/\s+/).length < 2)
    problems.push('It has only one word. A first and a last name are expected.');
  return problems;
}
const post = (s: Settings) => part(s.style, 'line', s.post);

const tool = start<Settings>({
  update: oneBox<Settings>({
    post: { key: 'post', label: 'Write your post', max: 2000 },
    bio: { key: 'bio', label: 'Write your bio', max: 200 },
    person: { key: 'person', label: 'Write your profile name', max: 80 },
  }),
  draw(s) {
    for (const panel of findAll('[data-view]')) panel.hidden = panel.dataset.view !== s.view;
    const [first, ...rest] = post(s).split('\n');
    const after = rest.join('\n');
    const room = s.fold === 'phone' ? 150 : 477;
    const cut = size(first) + size(after) > room || after.split('\n').length > 5;
    const shown = [...after]
      .slice(0, Math.max(0, room - size(first)))
      .join('')
      .split('\n')
      .slice(0, 5)
      .join('\n');
    byId('fb-post').innerHTML =
      `<b class="fb-hook uni-text">${escape(first) || 'Your first line'}</b>${escape(cut ? shown.trimEnd() : after)}${cut ? '… <em>See more</em>' : ''}`;
    byId('fb-bio').textContent = part(s.style, 'line', s.bio) || 'Your bio';
    const problems = nameProblems(s.person);
    byId('fb-check').innerHTML = !s.person.trim()
      ? '<b>Write a name to check it.</b>'
      : problems.length
        ? `<b class="bad">Facebook is likely to refuse this.</b>${problems.map((problem) => `<p>${problem}</p>`).join('')}`
        : '<b>Nothing here breaks the rules we know of.</b><p>Facebook makes the final decision when you save.</p>';
    byId('fb-person').textContent = s.person || 'Your name';
    byId('meter').innerHTML =
      s.view === 'post'
        ? `<b>First line: ${size(first)} characters</b><span>${size(first) > 60 ? 'Long for a hook. It will wrap on a phone.' : 'Short enough to read at a glance.'}</span>`
        : s.view === 'bio'
          ? meter('Bio', size(part(s.style, 'line', s.bio)), 101)
          : '';
    const button = find('[data-act="copy"]');
    button.textContent = s.view === 'post' ? 'Copy post' : s.view === 'bio' ? 'Copy bio' : 'Copy plain name';
  },
  buttons: {
    copy(s) {
      if (s.view === 'person') return copy(s.person.normalize('NFKC'), 'Plain name');
      return copy(s.view === 'post' ? post(s) : part(s.style, 'line', s.bio), 'Text');
    },
    first: (s) => copy(convert(s.style, s.post.split('\n')[0]), 'First line'),
  },
});
byId('fb-hooks').onclick = ({ target }) => {
  const button = (target as Element).closest<HTMLElement>('[data-hook]');
  if (!button) return;
  const lines = tool.settings.post.split('\n');
  tool.set({ text: [button.dataset.hook!, ...lines.slice(1)].join('\n') });
  toast('First line replaced');
};
