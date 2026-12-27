/** The occasion card maker. An address such as #mothers-day opens it at that card. */
import { $, T, copyImage, press, saveImage, toast } from './dom.js';
import { designs, hues, paintCard, shapes } from './card-art.js';
import { cards, kindsOf } from './card-data.js';
import { fonts } from './fonts.js';

const CK = 'cursive-cards-v1',
  fresh = (i) => {
    const [, , top, main, msg, sign, font, design, hue] = cards[i];
    return { top, main, msg, sign, font, design, hue, shape: 'tall' };
  };
const K = { now: 0, kind: 'All', edits: {} };
try {
  const o = JSON.parse(localStorage.getItem(CK));
  if (cards[o.now]) K.now = o.now;
  for (const i in o.edits)
    if (cards[i]) {
      const e = { ...fresh(i), ...o.edits[i] };
      if (designs[e.design] && hues[e.hue] && shapes[e.shape]) K.edits[i] = e;
    }
} catch {}
const slug = (name) =>
  name
    .toLowerCase()
    .replace(/’/g, '')
    .replace(/[^a-z]+/g, '-');
const asked = () => {
  const i = cards.findIndex(([, name]) => `#${slug(name)}` === location.hash);
  if (i >= 0) {
    K.now = i;
    K.kind = 'All';
  }
  return i >= 0;
};
asked();
const card = () => K.edits[K.now] || fresh(K.now),
  fields = ['top', 'main', 'msg', 'sign'];
$('ctypes').innerHTML = cards
  .map(
    ([g, n], i) =>
      `<button data-i="${i}" data-g="${g}"><canvas width="250" height="350" aria-hidden="true"></canvas><small>${n}</small></button>`,
  )
  .join('');
$('cgroups').innerHTML = kindsOf
  .map((g) => `<button data-v="${g}">${g === 'All' ? T.tool.all : T.cards[g.toLowerCase()]}</button>`)
  .join('');
$('clooks').innerHTML = Object.entries(designs)
  .map(
    ([k, [n]]) =>
      `<button data-v="${k}" aria-label="${n}" title="${n}"><canvas aria-hidden="true"></canvas></button>`,
  )
  .join('');
$('chues').innerHTML = Object.entries(hues)
  .map(
    ([n, h]) =>
      `<button data-v="${n}" aria-label="${n}" title="${n}" style="--c:linear-gradient(135deg,${h[0]} 50%,${h[3]} 50%)"></button>`,
  )
  .join('');
$('cfont').innerHTML = fonts
  .map(([n]) => `<option style="font-family:'${n}',cursive">${n}</option>`)
  .join('');
$('cshape').innerHTML = Object.entries(shapes)
  .map(([k, [n]]) => `<button data-v="${k}">${T.cards[n.toLowerCase()]}</button>`)
  .join('');
let cjob = 0,
  spots = [],
  lookKey = '';
async function drawCard() {
  const me = ++cjob,
    c = card(),
    r = await paintCard($('ccv'), c, 1.5, () => me === cjob);
  if (r) spots = r;
}
function showCard() {
  const c = card();
  for (const f of fields) if ($('c' + f).value !== c[f]) $('c' + f).value = c[f];
  $('cfont').value = c.font;
  $('cfont').style.fontFamily = `"${c.font}",cursive`;
  press('chues', c.hue);
  press('clooks', c.design);
  press('cshape', c.shape);
  press('cgroups', K.kind);
  for (const b of $('ctypes').children) {
    b.hidden = K.kind !== 'All' && b.dataset.g !== K.kind;
    b.setAttribute('aria-pressed', +b.dataset.i === K.now);
  }
  $('creset').disabled = !K.edits[K.now];
  $('ccv').setAttribute('aria-label', `${cards[K.now][1]} card: ${fields.map((f) => c[f]).join('. ')}`);
  if (lookKey !== c.hue) {
    lookKey = c.hue;
    [...$('clooks').children].forEach((b) => {
      const v = b.firstChild,
        x = v.getContext('2d');
      v.width = 150;
      v.height = 210;
      x.scale(0.15, 0.15);
      x.fillStyle = hues[c.hue][0];
      x.fillRect(0, 0, 1000, 1400);
      designs[b.dataset.v][1](x, 1000, 1400, hues[c.hue]);
    });
  }
  drawCard();
  try {
    localStorage.setItem(CK, JSON.stringify(K));
  } catch {}
}
const edit = (o) => {
  K.edits[K.now] = { ...card(), ...o };
  showCard();
};
const pick = (el, f) =>
  ($(el).onclick = (e) => {
    const b = e.target.closest('button');
    if (b) f(b.dataset);
  });
pick('ctypes', (d) => {
  K.now = +d.i;
  showCard();
});
pick('cgroups', (d) => {
  K.kind = d.v;
  showCard();
  $('ctypes').scrollTo(0, 0);
});
pick('clooks', (d) => edit({ design: d.v }));
pick('chues', (d) => edit({ hue: d.v }));
pick('cshape', (d) => edit({ shape: d.v }));
for (const f of fields) $('c' + f).oninput = (e) => edit({ [f]: e.target.value });
$('cfont').onchange = (e) => edit({ font: e.target.value });
$('creset').onclick = () => {
  delete K.edits[K.now];
  showCard();
};
$('cnew').onclick = () => {
  const c = card(),
    any = (l, not) => {
      const o = l.filter((v) => v !== not);
      return o[(Math.random() * o.length) | 0];
    };
  edit({
    design: any(Object.keys(designs), c.design),
    hue: any(Object.keys(hues), c.hue),
    font: any(
      [
        'Great Vibes',
        'Allura',
        'Alex Brush',
        'Parisienne',
        'Pinyon Script',
        'Italianno',
        'Dancing Script',
        'Style Script',
        'Rouge Script',
        'Kaushan Script',
        'Lobster',
        'Satisfy',
      ],
      c.font,
    ),
  });
};
$('ccv').onclick = (e) => {
  const y = e.offsetY / $('ccv').clientHeight,
    s = spots.find((s) => y >= s[1] - 0.015 && y <= s[2] + 0.015);
  if (s) $('c' + s[0]).focus();
};
const cardName = () =>
  cards[K.now][1]
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-') + '-card.png';
$('cdl').onclick = async () => {
  await drawCard();
  saveImage($('ccv'), cardName());
};
addEventListener('hashchange', () => {
  if (!asked()) return;
  showCard();
  $('studio').scrollIntoView({ block: 'start' });
});
// The ideas further down the page put a line on the card.
addEventListener('card-line', (event) => {
  edit({ msg: event.detail });
  $('studio').scrollIntoView({ block: 'start' });
  toast('Added to your card');
});
$('cci').onclick = () => copyImage($('ccv'));
showCard();
for (const b of $('ctypes').children) await paintCard(b.firstChild, fresh(b.dataset.i), 0.25);
