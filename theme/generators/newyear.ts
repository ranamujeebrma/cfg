/** New Year card generator: the year in large script and one card for every name on a list. */
import { backdrop, plural, saveFile, setWords, startCard, zip } from './card-kit';
import { byId, report, words } from './kit';
import { toast } from 'theme/scripts/dom.js';

type Settings = {
  text: string;
  font: string;
  kind: string;
  year: string;
  names: string;
  now: number;
  msg: string;
  sign: string;
  design: string;
  hue: string;
  shape: string;
};

const MOST = 30;
/** From February on, a New Year card is for the next year. */
const coming = () => {
  const now = new Date();
  return now.getFullYear() + (now.getMonth() ? 1 : 0);
};
const list = ({ names }: Settings) =>
  names
    .split('\n')
    .map((name) => name.trim())
    .filter(Boolean)
    .slice(0, MOST);

const wired = startCard<Settings>({
  ending: 'new-year-card',
  share: 0.82,
  paint(x, W, H, h, s) {
    const area = backdrop(x, s.design, W, H, h);
    const names = list(s);
    const name = names[Math.min(s.now, names.length - 1)];
    setWords(
      x,
      area,
      [
        { text: name ? `Dear ${name},` : '', as: 'serif', size: 52, colour: h[2], lines: 2 },
        { text: words(s.text, 'Happy new year'), as: 'pen', size: 130, colour: h[1], gap: 40, lines: 2 },
        { text: s.year.trim() || String(coming()), as: 'pen', size: 300, colour: h[3], gap: 44 },
        { text: s.msg, as: 'serif', size: 44, colour: h[2], gap: 50, lines: 5 },
        { text: s.sign, as: 'pen', size: 74, colour: h[1], gap: 44, lines: 2 },
      ],
      s.font,
    );
  },
  update(s) {
    const total = list(s).length;
    if (total && s.now >= total) s.now = total - 1;
    const pages = byId('pages');
    pages.hidden = total < 2;
    pages.children[1].textContent = `${s.now + 1} of ${total}: ${list(s)[s.now] ?? ''}`;
    const first = new Date(new Date().getFullYear() + 1, 0, 1);
    const left = Math.ceil((first.getTime() - Date.now()) / 864e5);
    report(
      'list',
      `<b>${total ? `${plural(total, 'card')} ready` : 'One card, with no name'}</b>${
        total === MOST ? `The list stops at ${MOST} names. ` : ''
      }${plural(left, 'day')} until ${first.getFullYear()}.`,
    );
  },
  buttons: {
    async all(s) {
      const names = list(s);
      if (!names.length) return toast('Add a name on each line first');
      toast(`Drawing ${plural(names.length, 'card')}`);
      await wired.load(s);
      const blob = await zip(
        names.map((name, now) => ({ name: `new year ${name}`, canvas: wired.make({ ...s, now }) })),
      );
      saveFile(blob, 'new-year-cards.zip', `${plural(names.length, 'card')} saved`);
    },
  },
});
const turn = (step: number) => {
  const total = list(wired.settings).length;
  wired.set({ now: (wired.settings.now + step + total) % total });
};
byId('back').onclick = () => turn(-1);
byId('on').onclick = () => turn(1);
