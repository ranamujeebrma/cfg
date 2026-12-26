/** Free Fire generator: a nickname and guild name in 12 characters, and a signature painted word by word. */
import { copy, toast } from 'theme/scripts/dom.js';
import { byId, escape, find, findAll, start } from './kit';
import { convert, meter, oneBox, size } from './social';

type Settings = {
  text: string;
  nick: string;
  guild: string;
  sign: string;
  view: string;
  style: string;
  frame: string;
  ink: string;
  /** Colour of each word of the signature, by position. */
  paint: string;
  heavy: boolean;
};
const MAX = 12;
const framed = (s: Settings, text: string) => {
  const [left, right] = s.frame.split('|');
  return `${left}${convert(s.style, text.trim())}${right}`;
};
const colours = (s: Settings) => s.paint.split(',');
const pieces = (s: Settings) => s.sign.split(/\s+/).filter(Boolean);
/** The code to paste: a new colour is written only where it changes. */
function code(s: Settings) {
  const painted = colours(s);
  let last = '';
  return pieces(s)
    .map((word, i) => {
      const hex = painted[i] || 'FFFFFF';
      const change = hex === last ? '' : `[${hex}]`;
      last = hex;
      return change + convert(s.style, word);
    })
    .join(' ')
    .replace(/^/, s.heavy ? '[b]' : '');
}

const tool = start<Settings>({
  update: oneBox<Settings>({
    nick: { key: 'nick', label: 'Write your nickname', max: 24 },
    guild: { key: 'guild', label: 'Write your guild name', max: 24 },
    sign: { key: 'sign', label: 'Write your signature', max: 80 },
  }),
  draw(s) {
    for (const panel of findAll('[data-view]')) panel.hidden = panel.dataset.view !== s.view;
    const nick = framed(s, s.nick) || 'Nickname';
    const guild = framed(s, s.guild) || 'Guild';
    byId('ff-nick').textContent = nick;
    byId('ff-guild').textContent = guild;
    const painted = colours(s);
    const list = pieces(s).map((word, i) => ({ word: convert(s.style, word), hex: painted[i] || 'FFFFFF' }));
    byId('ff-sign').innerHTML =
      list.map(({ word, hex }) => `<span style="color:#${hex}">${escape(word)}</span>`).join(' ') ||
      'Signature';
    byId('ff-sign').style.fontWeight = s.heavy ? '700' : '400';
    byId('ff-words').innerHTML = list
      .map(
        ({ word, hex }, i) =>
          `<button type="button" class="uni-text" data-word="${i}" style="color:#${hex}">${escape(word)}</button>`,
      )
      .join('');
    byId('ff-code').textContent = code(s);
    byId('meter').innerHTML =
      s.view === 'sign'
        ? `<b>${size(code(s))} characters with the codes</b><span>Codes take up room too, so one colour for several words saves space.</span>`
        : meter(
            s.view === 'nick' ? 'Nickname' : 'Guild name',
            size(s.view === 'nick' ? nick : guild),
            MAX,
            'Symbols and frames count.',
          );
    find('[data-act="copy"]').textContent =
      s.view === 'sign' ? 'Copy signature code' : s.view === 'nick' ? 'Copy nickname' : 'Copy guild name';
  },
  buttons: {
    copy: (s) => copy(s.view === 'sign' ? code(s) : framed(s, s.view === 'nick' ? s.nick : s.guild), 'Text'),
    fade(s) {
      // Steps from the first word's colour to the chosen one.
      const count = pieces(s).length;
      const rgb = (hex: string) => [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
      const from = rgb(colours(s)[0] || 'FFFFFF');
      const to = rgb(s.ink);
      tool.set({
        paint: Array.from({ length: count }, (_, i) =>
          from
            .map((value, k) =>
              Math.round(value + ((to[k] - value) * i) / Math.max(1, count - 1))
                .toString(16)
                .padStart(2, '0'),
            )
            .join('')
            .toUpperCase(),
        ).join(','),
      });
      toast('Colours blended across the words');
    },
  },
});
byId('ff-words').onclick = ({ target }) => {
  const button = (target as Element).closest<HTMLElement>('[data-word]');
  if (!button) return;
  const painted = colours(tool.settings);
  painted[Number(button.dataset.word)] = tool.settings.ink;
  tool.set({ paint: Array.from(painted, (hex) => hex || '').join(',') });
};
