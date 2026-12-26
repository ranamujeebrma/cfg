/** TikTok generator: a nickname and bio on a profile card, with a check for characters that may turn into boxes. */
import { copy, toast } from 'theme/scripts/dom.js';
import { byId, escape, find, start } from './kit';
import { convert, glyphs, insert, meter, part, size } from './social';

type Settings = { text: string; name: string; handle: string; style: string; which: string };
type Level = 'plain' | 'fine' | 'watch' | 'risky';

const levels: Record<Level, string> = {
  plain: 'Ordinary text. Shows everywhere.',
  fine: 'In Unicode for over fifteen years. Most phones have it.',
  watch: 'A mark that sits on another letter. It can slip out of place.',
  risky: 'Newer or rarely supported. Older phones may show a box.',
};
/** Sorts a character by how long and how widely it has been supported. */
function level(char: string): Level {
  const code = char.codePointAt(0)!;
  if (/\p{M}/u.test(char) && !/\p{Extended_Pictographic}|\uFE0F/u.test(char)) return 'watch';
  if (code < 0x250) return 'plain';
  if (
    /\p{Script=Han}|\p{Script=Hiragana}|\p{Script=Katakana}|\p{Script=Arabic}|\p{Script=Cyrillic}/u.test(char)
  )
    return 'plain';
  if ((code >= 0x1d400 && code < 0x1d800) || (code >= 0x2000 && code < 0x2e00)) return 'fine';
  if (code >= 0x3000 && code < 0x3100) return 'fine';
  if (code >= 0x1f300 && code < 0x1f700) return 'fine';
  if (code >= 0x1f900 && code < 0x1fa00) return 'fine';
  return 'risky';
}

const bio = (s: Settings) => part(s.style, s.which, s.text);
const tool = start<Settings>({
  draw(s) {
    const made = bio(s);
    const name = convert(s.style, s.name);
    byId('tt-name').textContent = name || 'Your name';
    byId('tt-handle').textContent = `@${s.handle.toLowerCase().replace(/[^a-z0-9._]/g, '') || 'yourname'}`;
    byId('tt-bio').textContent = made || 'Your bio';
    byId('m-name').innerHTML = meter('Nickname', size(name), 30, 'You can change it once every 7 days.');
    byId('m-bio').innerHTML = meter('Bio', size(made), 80);
    const seen = [...new Set(glyphs(name + made))].filter((char) => char.trim());
    const found = seen.map((char) => ({ char, is: level(char) }));
    const worst = (['risky', 'watch', 'fine', 'plain'] as Level[]).find((is) =>
      found.some((item) => item.is === is),
    );
    byId('boxes').innerHTML = found
      .filter(({ is }) => is !== 'plain')
      .map(({ char, is }) => `<span class="uni-text is-${is}" title="${levels[is]}">${escape(char)}</span>`)
      .join('');
    const risky = found.filter(({ is }) => is === 'risky').length;
    byId('verdict').innerHTML = risky
      ? `<b>${risky} ${risky === 1 ? 'character' : 'characters'} may show as a box.</b> ${levels.risky}`
      : `<b>No risky characters.</b> ${levels[worst ?? 'plain']}`;
    find('[data-act="fix"]').hidden = !risky && worst !== 'watch';
  },
  buttons: {
    copy: (s) => copy(bio(s), 'Bio'),
    name: (s) => copy(convert(s.style, s.name), 'Nickname'),
    fix(s) {
      const clean = (text: string) =>
        glyphs(text)
          .map((char) =>
            level(char) === 'risky' ? '' : level(char) === 'watch' ? char.normalize('NFD')[0] : char,
          )
          .join('')
          .replace(/ {2,}/g, ' ')
          .replace(/ +$/gm, '');
      tool.set({ text: clean(s.text), name: clean(s.name) });
      toast('Risky characters removed');
    },
  },
});
byId('tt-extras').onclick = ({ target }) => {
  const button = (target as Element).closest('button');
  if (button && !insert((text) => text + button.textContent!.trim())) toast('The box is full');
};
