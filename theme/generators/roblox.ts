/** Roblox generator: a display name check, a cursive community icon, and cursive text for descriptions. */
import { copy } from 'theme/scripts/dom.js';
import { drawLetters, newCanvas, tint } from './ink';
import { byId, download, escape, find, findAll, start, words } from './kit';
import { convert, glyphs, meter, oneBox, size } from './social';

type Settings = {
  text: string;
  name: string;
  icon: string;
  group: string;
  view: string;
  font: string;
  colours: string;
  shape: string;
  style: string;
};
const palettes: Record<string, [from: string, to: string, ink: string, edge: string]> = {
  cherry: ['#ff5c7a', '#8c1033', '#ffffff', '#3d0618'],
  lagoon: ['#4fd1c5', '#1b4f8f', '#ffffff', '#0b2545'],
  candy: ['#ffc6e0', '#b388eb', '#5a1a6e', '#ffffff'],
  gold: ['#2b2118', '#0f0b08', '#ffd27a', '#6b4a14'],
  slime: ['#c8f26a', '#3c9a3c', '#12330f', '#f3ffe0'],
};

const isPlain = (char: string) => /^[A-Za-z0-9_]$/.test(char);
const plain = (text: string) =>
  text
    .normalize('NFKC')
    .replace(/\s+/g, '_')
    .replace(/[^A-Za-z0-9_]/g, '')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 20);

/** Ways to give a plain name some style without a single special character. */
function ideas(text: string) {
  const base = plain(text) || 'Amelia';
  const joined = base.replace(/_/g, '');
  return [
    ...new Set([
      joined,
      `Its${joined}`,
      `${joined}Rose`,
      `Lady${joined}`,
      `${joined}_x`,
      `x${joined}x`,
      `${joined}Script`,
      `Oh${joined}`,
    ]),
  ]
    .filter((name) => name.length >= 3 && name.length <= 20)
    .slice(0, 6);
}

function icon(s: Settings, px = 512) {
  const canvas = newCanvas(px, px);
  const x = canvas.getContext('2d')!;
  const [from, to, ink, edge] = palettes[s.colours];
  const ramp = x.createLinearGradient(0, 0, px, px);
  ramp.addColorStop(0, from);
  ramp.addColorStop(1, to);
  x.fillStyle = ramp;
  x.fillRect(0, 0, px, px);
  x.save();
  x.translate(px / 2, px / 2);
  x.globalAlpha = 0.2;
  x.fillStyle = ink;
  if (s.shape === 'rays')
    for (let i = 0; i < 12; i++) {
      x.rotate(Math.PI / 6);
      x.beginPath();
      x.moveTo(0, 0);
      x.lineTo(px, -px * 0.13);
      x.lineTo(px, px * 0.13);
      x.fill();
    }
  if (s.shape === 'blocks')
    for (const [a, b, w] of [
      [-0.5, 0.12, 0.38],
      [0.12, 0.22, 0.38],
      [-0.2, 0.3, 0.34],
      [0.18, -0.5, 0.3],
    ])
      x.fillRect(a * px, b * px, w * px, w * px);
  if (s.shape === 'ring') {
    x.beginPath();
    x.arc(0, 0, px * 0.43, 0, Math.PI * 2);
    x.lineWidth = px * 0.035;
    x.strokeStyle = ink;
    x.stroke();
  }
  x.restore();
  const drawn = drawLetters({
    text: words(s.icon, 'A'),
    font: s.font,
    target: 700,
    weight: 7,
    lineGap: 0.95,
  });
  const scale = Math.min((px * 0.76) / drawn.width, (px * 0.62) / drawn.height);
  const w = drawn.width * scale;
  const h = drawn.height * scale;
  const outline = tint(drawn.canvas, edge);
  const reach = px * 0.014;
  for (let i = 0; i < 20; i++)
    x.drawImage(
      outline,
      (px - w) / 2 + Math.cos((i * Math.PI) / 10) * reach,
      (px - h) / 2 + Math.sin((i * Math.PI) / 10) * reach + reach * 0.5,
      w,
      h,
    );
  x.drawImage(tint(drawn.canvas, ink), (px - w) / 2, (px - h) / 2, w, h);
  return canvas;
}

const tool = start<Settings>({
  update: oneBox<Settings>({
    name: { key: 'name', label: 'Write the display name you want', max: 40 },
    icon: { key: 'icon', label: 'Write up to three letters or a short word', max: 14 },
    group: { key: 'group', label: 'Write a line for a community description', max: 200 },
  }),
  draw(s) {
    for (const panel of findAll('[data-view]')) panel.hidden = panel.dataset.view !== s.view;
    if (s.view === 'name') {
      const chars = glyphs(s.name.trim());
      byId('rb-chars').innerHTML = chars
        .map(
          (char) =>
            `<span class="uni-text ${isPlain(char) ? '' : char === ' ' ? 'is-watch' : 'is-risky'}">${char === ' ' ? 'space' : escape(char)}</span>`,
        )
        .join('');
      const odd = chars.filter((char) => !isPlain(char) && char !== ' ').length;
      const long = size(s.name.trim());
      byId('verdict').innerHTML = !long
        ? '<b>Write a name to check it.</b>'
        : odd
          ? `<b class="bad">${odd} ${odd === 1 ? 'character is' : 'characters are'} likely to be refused.</b> Try ${escape(plain(s.name)) || 'plain letters'} instead.`
          : long < 3
            ? '<b class="bad">Too short.</b> A display name needs at least 3 characters.'
            : long > 20
              ? '<b class="bad">Too long.</b> A display name holds 20 characters.'
              : '<b>Plain letters and a good length.</b> The filter and the app still have the last word.';
      byId('rb-tag').textContent = odd ? plain(s.name) || 'Name' : s.name.trim() || 'Name';
      byId('rb-ideas').innerHTML = ideas(s.name)
        .map(
          (name) =>
            `<button type="button" data-name="${name}">${name}<small>${name.length} of 20</small></button>`,
        )
        .join('');
    }
    if (s.view === 'icon') {
      const picture = icon(s);
      for (const id of ['rb-icon', 'rb-small']) {
        const canvas = byId<HTMLCanvasElement>(id);
        const x = canvas.getContext('2d')!;
        x.imageSmoothingQuality = 'high';
        x.drawImage(picture, 0, 0, canvas.width, canvas.height);
      }
    }
    byId('rb-group').textContent = convert(s.style, s.group) || 'Your line';
    byId('meter').innerHTML =
      s.view === 'name'
        ? meter('Display name', size(s.name.trim()), 20)
        : s.view === 'group'
          ? `<b>${size(convert(s.style, s.group))} characters</b><span>Use it as a heading and keep the rules in plain text.</span>`
          : '<b>512 × 512 PNG</b><span>Three letters stay readable when the icon is small.</span>';
    find('[data-act="copy"]').textContent = s.view === 'name' ? 'Copy plain name' : 'Copy cursive line';
  },
  buttons: {
    copy: (s) => (s.view === 'name' ? copy(plain(s.name), 'Name') : copy(convert(s.style, s.group), 'Line')),
    save: (s) => download(icon(s), s.icon, 'icon', 'Icon saved at 512 × 512'),
  },
});
byId('rb-ideas').onclick = ({ target }) => {
  const button = (target as Element).closest<HTMLElement>('[data-name]');
  if (button) tool.set({ text: button.dataset.name! });
};
