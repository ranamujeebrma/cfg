/** Fancy cursive generator: letters, a frame, a divider and repeated symbols, built up into text to copy. */
import { copy, toast } from 'theme/scripts/dom.js';
import { styles } from 'theme/scripts/unicode-styles.js';
import { byId, escape, find, findAll, start } from './kit';

type Settings = {
  text: string;
  letters: string;
  frame: string;
  divider: string;
  shower: string;
  line: string;
};

const convert = (id: string, text: string) =>
  (styles.find((style) => style[0] === id)![3] as (text: string) => string)(text);
export const frames: Record<string, [string, string]> = {
  none: ['', ''],
  swirl: ['꧁ ', ' ꧂'],
  hearts: ['♡ ', ' ♡'],
  leaves: ['❧ ', ' ☙'],
  stars: ['✧･ﾟ ', ' ･ﾟ✧'],
  corner: ['『 ', ' 』'],
  wings: ['ʚ ', ' ɞ'],
  waves: ['〜 ', ' 〜'],
  petals: ['✿ ', ' ✿'],
  arrows: ['➳ ', ' ➳'],
};
const marks: Record<string, string> = { underline: '\u0332', dots: '\u0324', strike: '\u0336' };
const split = (text: string) => [...new Intl.Segmenter().segment(text)].map(({ segment }) => segment);

export function decorate(s: Settings) {
  const lines = s.text.trim().split('\n');
  return lines
    .map((line) => {
      let body = line
        .trim()
        .split(/ +/)
        .map((word) => convert(s.letters, word))
        .join(s.divider === 'space' ? ' ' : ` ${s.divider} `);
      if (marks[s.line])
        body = split(body)
          .map((char) => (/\s/.test(char) || s.divider === char ? char : char + marks[s.line]))
          .join('');
      const [left, right] = frames[s.frame] ?? frames.none;
      const rain =
        s.shower === 'none' ? '' : Array.from({ length: 5 }, (_, i) => (i % 2 ? '·' : s.shower)).join(' ');
      return `${rain ? `${rain}\n` : ''}${left}${body}${right}${rain ? `\n${rain}` : ''}`;
    })
    .join('\n');
}

const options = (name: string) => findAll(`[data-chips="${name}"] button`).map((button) => button.dataset.v!);
const random = (list: string[]) => list[Math.floor(Math.random() * list.length)];

const tool = start<Settings>({
  draw(s) {
    const made = decorate({ ...s, text: s.text || 'Your words' });
    byId('made').textContent = made;
    find('[data-out="size"]').textContent = `${split(made).length} characters`;
    // The same words in other ready combinations, to compare at a glance.
    const ideas = Object.keys(frames)
      .filter((frame) => frame !== 'none' && frame !== s.frame)
      .slice(0, 6)
      .map((frame, i) =>
        decorate({
          ...s,
          frame,
          shower: 'none',
          line: 'none',
          letters: i % 2 ? 'bold' : 'cursive',
          text: (s.text || 'Your words').split('\n')[0],
        }),
      );
    byId('ideas').innerHTML = ideas
      .map((idea) => `<li><button type="button" class="uni-text">${escape(idea)}</button></li>`)
      .join('');
  },
  buttons: {
    copy: (s) => copy(s.text.trim() && decorate(s), 'Fancy text'),
    shuffle() {
      tool.set({
        letters: random(options('letters')),
        frame: random(options('frame').slice(1)),
        divider: random(options('divider')),
        shower: Math.random() < 0.3 ? random(options('shower').slice(1)) : 'none',
        line: Math.random() < 0.2 ? 'underline' : 'none',
      });
      toast('New mix');
    },
  },
});
byId('ideas').onclick = ({ target }) => {
  const button = (target as Element).closest('button');
  if (button) copy(button.textContent, 'Fancy text');
};
