/** PUBG Mobile and BGMI generator: clan tag, symbols and a short name, kept inside 14 characters. */
import { copy, toast } from 'theme/scripts/dom.js';
import { byId, escape, find, start, words } from './kit';
import { convert, glyphs, meter, size } from './social';

type Settings = { text: string; tag: string; join: string; frame: string; style: string; tagstyle: string };
const MAX = 14;

const build = (s: Settings, style = s.style, frame = s.frame) => {
  const [left, right] = frame.split('|');
  const tag = convert(s.tagstyle, s.tag.trim());
  const name = convert(style, words(s.text, 'Reaper').replace(/\s+/g, ''));
  return `${left}${tag}${tag ? s.join : ''}${name}${right}`;
};
/** Other looks for the same name, from the plainest to the most dressed up. */
const mixes: [style: string, frame: string][] = [
  ['bold', '|'],
  ['cursive', '|'],
  ['bold', '|ツ'],
  ['bold', '乡|'],
  ['bold', '么|'],
  ['mix', '〆|'],
  ['bold', '乂|乂'],
  ['bf', '|'],
  ['sc', '|ツ'],
  ['cursive', '亗|'],
  ['bold', '彡|'],
  ['bold', '꧁|꧂'],
];

const tool = start<Settings>({
  draw(s) {
    const name = build(s);
    const used = size(name);
    byId('meter').innerHTML = meter(
      'In-game name',
      used,
      MAX,
      used < 4 ? 'The game asks for at least 4.' : 'Every symbol counts as one.',
    );
    byId('pg-parts').innerHTML = glyphs(name)
      .map((char, i) => `<span class="uni-text ${i >= MAX ? 'is-risky' : ''}">${escape(char)}</span>`)
      .join('');
    byId('pg-lobby').textContent = name;
    byId('pg-feed').textContent = name;
    byId('pg-tag').textContent = name;
    const fits = mixes.map(([style, frame]) => build(s, style, frame)).filter((made) => size(made) <= MAX);
    byId('pg-list').innerHTML = [...new Set(fits)]
      .map(
        (made) =>
          `<button type="button" class="uni-text" data-name="${escape(made)}">${escape(made)}<small>${size(made)}</small></button>`,
      )
      .join('');
    byId('pg-none').hidden = fits.length > 0;
    find('[data-act="shorten"]').hidden = used <= MAX;
  },
  buttons: {
    copy: (s) => copy(build(s), 'Name'),
    shorten(s) {
      // Drop vowels from the end first, because a name still reads without them.
      let name = words(s.text, 'Reaper').replace(/\s+/g, '');
      const over = () => size(build({ ...s, text: name })) > MAX;
      while (over()) {
        const shorter = name.replace(/(.+)[aeiou](?=[^aeiou]*$)/i, '$1');
        name = shorter === name || shorter.length < 3 ? name.slice(0, -1) : shorter;
        if (name.length < 2) return toast('The tag and symbols leave no room. Remove one of them');
      }
      tool.set({ text: name });
      toast('Shortened to fit');
    },
  },
});
byId('pg-list').onclick = ({ target }) => {
  const button = (target as Element).closest<HTMLElement>('[data-name]');
  if (button) copy(button.dataset.name!, 'Name');
};
