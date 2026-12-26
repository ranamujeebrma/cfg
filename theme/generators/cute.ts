/** Cute cursive generator: rounded script on a die-cut sticker with hearts, plus the same words as text with emoji. */
import { copy } from 'theme/scripts/dom.js';
import { styles } from 'theme/scripts/unicode-styles.js';
import { drawLetters, newCanvas, tint, trim } from './ink';
import { byId, download, escape, report, showPicture, start, words } from './kit';

type Settings = {
  text: string;
  font: string;
  kind: string;
  colours: string;
  charm: string;
  many: number;
  curve: number;
  border: number;
  shine: boolean;
  emoji: string;
};

const colours: Record<string, { from: string; to: string; charm: string }> = {
  berry: { from: '#ff5c8a', to: '#c2185b', charm: '#ff8fb0' },
  peach: { from: '#ff9a6b', to: '#e8557a', charm: '#ffc19b' },
  lilac: { from: '#b388eb', to: '#7a4fc9', charm: '#e3b7f2' },
  mint: { from: '#3cbf9e', to: '#1b7f86', charm: '#ff9fb7' },
  sky: { from: '#58a6f2', to: '#3a63cf', charm: '#ffd166' },
  sunny: { from: '#ffb703', to: '#f3722c', charm: '#ef476f' },
};
const charms: Record<string, string> = {
  heart: 'M50 88C8 58 4 34 18 20s28-4 32 10c4-14 18-24 32-10s10 38-32 68z',
  star: 'M50 6l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 38l31-4z',
  flower:
    'M50 38c-8-34 28-34 16-4 30-14 36 22 6 22 22 24-10 40-22 12-12 28-44 12-22-12-30 0-24-36 6-22-12-30 24-30 16 4z',
  bow: 'M50 50C30 14 4 16 8 50s26 34 42 0c16 34 38 34 42 0S70 14 50 50zM42 40h16v20H42z',
};

function sticker(s: Settings, target: number) {
  const drawn = drawLetters({
    text: words(s.text),
    font: s.font,
    target,
    curve: s.curve,
    weight: 1,
    lineGap: 1.05,
  });
  const { from, to, charm } = colours[s.colours];
  const unit = drawn.small;
  const room = unit * 1.7;
  const art = newCanvas(drawn.width + room * 2, drawn.height + room * 2);
  const a = art.getContext('2d')!;
  // Charms sit on a ring around the words, with sizes that vary but repeat for the same words.
  if (s.charm !== 'none')
    for (let i = 0; i < s.many; i++) {
      const turn = (i / s.many) * Math.PI * 2 - Math.PI / 3;
      const size = unit * (0.55 + 0.4 * Math.abs(Math.sin(i * 2.4 + 1)));
      const cx = art.width / 2 + Math.cos(turn) * (drawn.width / 2 + unit * 0.55);
      const cy = art.height / 2 + Math.sin(turn) * (drawn.height / 2 + unit * 0.75);
      a.save();
      a.translate(cx, cy);
      a.rotate(Math.sin(i * 1.7) * 0.45);
      a.scale(size / 100, size / 100);
      a.translate(-50, -50);
      a.fillStyle = i % 2 ? charm : from;
      a.fill(new Path2D(charms[s.charm]));
      a.restore();
    }
  const letters = tint(drawn.canvas, (y, w, h) => {
    const ramp = y.createLinearGradient(0, 0, 0, h);
    ramp.addColorStop(0, from);
    ramp.addColorStop(1, to);
    y.fillStyle = ramp;
    y.fillRect(0, 0, w, h);
  });
  a.drawImage(letters, room, room);
  if (s.shine) {
    const light = tint(drawn.canvas, '#ffffff');
    const l = light.getContext('2d')!;
    l.globalCompositeOperation = 'destination-out';
    l.drawImage(drawn.canvas, unit * 0.05, unit * 0.06);
    a.globalAlpha = 0.75;
    a.drawImage(light, room + unit * 0.04, room + unit * 0.05);
    a.globalAlpha = 1;
  }
  const { canvas: cut } = trim(art);
  if (!s.border) return cut;
  // The white border: the artwork stamped around a circle, with a soft edge under it.
  const width = unit * (s.border / 100) * 1.4;
  const pad = Math.ceil(width * 1.25 + unit * 0.12);
  const canvas = newCanvas(cut.width + pad * 2, cut.height + pad * 2);
  const x = canvas.getContext('2d')!;
  const white = tint(cut, '#ffffff');
  const back = newCanvas(canvas.width, canvas.height);
  const b = back.getContext('2d')!;
  for (const reach of [1, 0.6])
    for (let i = 0; i < 40; i++)
      b.drawImage(
        white,
        pad + Math.cos((i * Math.PI) / 20) * width * reach,
        pad + Math.sin((i * Math.PI) / 20) * width * reach,
      );
  x.shadowColor = '#3d061855';
  x.shadowBlur = unit * 0.1;
  x.shadowOffsetY = unit * 0.04;
  x.drawImage(back, 0, 0);
  x.shadowColor = 'transparent';
  x.drawImage(cut, pad, pad);
  return canvas;
}

const bold = styles.find((style) => style[0] === 'bold')![3] as (text: string) => string;
const asText = (s: Settings) => {
  const [left, right] = s.emoji.split('|');
  return `${left}${bold(words(s.text).replace(/\n/g, ' '))}${right}`;
};

start<Settings>({
  draw(s) {
    showPicture(sticker(s, 900), 0.86);
    report('text', `<b>As text</b><span class="uni-text">${escape(asText(s))}</span>`);
    byId('cv').setAttribute('aria-label', `${words(s.text)} as a sticker in ${s.font}`);
  },
  readout: {
    curve: (v) => (v ? `${v > 0 ? 'Arch' : 'Dip'} ${Math.abs(v)}` : 'Straight'),
    many: (v) => `${v}`,
    border: (v) => (v ? `${v}%` : 'None'),
  },
  buttons: {
    save: (s) => download(sticker(s, 1800), s.text, 'sticker', 'Sticker saved with a clear background'),
    copy: (s) => copy(asText(s), 'Cute text'),
  },
});
