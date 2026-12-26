/** Discord generator: a channel list with dividers and icons, a nickname in chat, and an About me. */
import { copy } from 'theme/scripts/dom.js';
import { byId, escape, find, findAll, start } from './kit';
import { convert, meter, oneBox, part, size } from './social';

type Settings = {
  text: string;
  channels: string;
  nick: string;
  about: string;
  view: string;
  style: string;
  divider: string;
  icons: string;
  theme: string;
};

const iconSets: Record<string, string[]> = {
  none: [],
  cosy: ['🌸', '☕', '📖', '🎧', '🧸', '🌙'],
  gaming: ['🎮', '🏆', '⚔️', '🎯', '🔊', '🐉'],
  plain: ['✧', '♡', '☾', '✿', '♪', '✦'],
};

/** Lines that end with a colon are categories. The divider is chosen by a channel's place in its group. */
function build(s: Settings) {
  const lines = s.channels
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  const isGroup = (line?: string) => !line || line.endsWith(':');
  let count = 0;
  return lines.map((line, i) => {
    if (isGroup(line)) return { group: true, text: convert(s.style, line.slice(0, -1).trim()) };
    const icon = iconSets[s.icons].length ? iconSets[s.icons][count++ % iconSets[s.icons].length] : '';
    // Discord turns spaces into hyphens and capitals into small letters in text channels.
    const name = convert(s.style, line.toLowerCase().replace(/\s+/g, '-'));
    const first = isGroup(lines[i - 1]);
    const last = isGroup(lines[i + 1]);
    const start = {
      pipe: `${icon}│`,
      dot: `${icon}・`,
      tree: `${first && last ? '─' : first ? '╭' : last ? '╰' : '├'}・${icon}`,
      none: icon,
    }[s.divider]!;
    return { group: false, text: `${start}${name}` };
  });
}
const about = (s: Settings) => part(s.style, 'line', s.about);
const made = (s: Settings) =>
  s.view === 'channels'
    ? build(s)
        .map(({ text }) => text)
        .join('\n')
    : s.view === 'nick'
      ? convert(s.style, s.nick)
      : about(s);

start<Settings>({
  update: oneBox<Settings>({
    channels: { key: 'channels', label: 'Write your channels, one on each line', max: 600 },
    nick: { key: 'nick', label: 'Write your nickname', max: 60 },
    about: { key: 'about', label: 'Write your About me', max: 300 },
  }),
  draw(s) {
    const nick = convert(s.style, s.nick) || 'Nickname';
    findAll('.dc-nick').forEach((spot) => (spot.textContent = nick));
    byId('dc').className = `dc ${s.theme}`;
    for (const panel of findAll('[data-view]')) panel.hidden = panel.dataset.view !== s.view;
    const list = build(s);
    byId('dc-list').innerHTML = list
      .map(({ group, text }) =>
        group
          ? `<li class="group uni-text">⌄ ${escape(text)}</li>`
          : `<li><button type="button" class="uni-text" data-copy="${escape(text)}"><i>#</i><span>${escape(text)}</span></button></li>`,
      )
      .join('');
    byId('dc-about').textContent = about(s) || 'About me';
    const longest = Math.max(0, ...list.map(({ text }) => size(text)));
    byId('meter').innerHTML =
      s.view === 'channels'
        ? meter(
            'Longest name',
            longest,
            100,
            'The sidebar cuts names off long before that, so keep them short.',
          )
        : s.view === 'nick'
          ? meter('Nickname', size(convert(s.style, s.nick)), 32, 'Your @username stays in plain letters.')
          : meter('About me', size(about(s)), 190, 'The first line turns cursive.');
    find('[data-act="copy"]').textContent =
      s.view === 'channels' ? 'Copy the whole list' : s.view === 'nick' ? 'Copy nickname' : 'Copy About me';
  },
  buttons: { copy: (s) => copy(made(s), 'Discord text') },
});
byId('dc-list').onclick = ({ target }) => {
  const button = (target as Element).closest<HTMLElement>('[data-copy]');
  if (button) copy(button.dataset.copy!, 'Channel name');
};
