/** The text and image studio on the home page. */
import { $, T, copy, copyImage, fontsReady, press, saveImage, toast } from './dom.js';
import { bgs, fonts, inks, sizes } from './fonts.js';
import { bold, script, styles } from './unicode-styles.js';

const KEY = 'cursive-v1';
const S = {
  text: '',
  tab: 'text',
  group: 'All',
  fav: [],
  font: 'Great Vibes',
  kind: 'All',
  ink: '#6d0b28',
  bg: '#ffffff',
  slant: 0,
  weight: 0,
  flourish: true,
  size: 1600,
  abc: 'bold',
};
let undo = null;
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch {}
};
const heart =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5 4.2 12.6a5 5 0 0 1 7.1-7l.7.8.7-.8a5 5 0 0 1 7.1 7z"/></svg>';
$('styles').innerHTML =
  styles
    .map(
      ([id, n]) =>
        `<li data-id="${id}"><div><div class="u" tabindex="0" role="group" aria-label="${n}"></div><small>${n}</small></div><button class="star" aria-label="${T.tool.saved}: ${n}">${heart}</button><button class="line" aria-label="${T.tool.copy}: ${n}">${T.tool.copy}</button></li>`,
    )
    .join('') + `<li id="none" hidden>${T.tool.noneSaved}</li>`;
$('fonts').innerHTML = fonts
  .map(
    ([n, k]) =>
      `<button data-f="${n}" data-k="${k}"><b style="font-family:'${n}',cursive"></b><small>${n}</small></button>`,
  )
  .join('');
const chips = (el, list, key) => {
  $(el).innerHTML = list
    .map(([n, v, c]) => `<button data-v="${v}">${n}${c ? `<i>${c}</i>` : ''}</button>`)
    .join('');
  $(el).onclick = (e) => {
    const b = e.target.closest('button');
    if (b) {
      S[key] = typeof S[key] === 'number' ? +b.dataset.v : b.dataset.v;
      render();
    }
  };
};
const num = (g) => styles.filter((s) => s[2] === g).length;
chips(
  'tabs',
  [
    [T.tool.tabText, 'text'],
    [T.tool.tabImage, 'image'],
    [T.tool.tabAlphabet, 'abc'],
  ],
  'tab',
);
chips(
  'groups',
  [
    [T.tool.all, 'All', styles.length],
    [T.tool.cursive, 'Cursive', num('Cursive')],
    [T.tool.decorated, 'Decorated', num('Decorated')],
    [T.tool.other, 'Other fancy', num('Other fancy')],
    [T.tool.saved, 'Saved', '0'],
  ],
  'group',
);
chips(
  'kinds',
  ['All', 'Formal', 'Signature', 'Brush', 'Casual', 'School'].map((x) => [T.tool[x.toLowerCase()], x]),
  'kind',
);
chips('sizes', sizes, 'size');
chips(
  'abcw',
  [
    [T.tool.bold, 'bold'],
    [T.tool.regular, 'cursive'],
  ],
  'abc',
);
const swatch = (el, list, key) => {
  $(el).innerHTML =
    list
      .map(
        ([n, v]) =>
          `<button data-v="${v}" aria-label="${n}" title="${n}" style="--c:${v || 'repeating-conic-gradient(#b9bfd6 0 25%,#fff 0 50%) 0 0/14px 14px'}"></button>`,
      )
      .join('') +
    `<input type="color" id="${key}pick" aria-label="${T.cards.colours}" title="${T.cards.colours}">`;
  $(el).onclick = (e) => {
    const b = e.target.closest('button');
    if (b) {
      S[key] = b.dataset.v;
      render();
    }
  };
  $(key + 'pick').oninput = (e) => {
    S[key] = e.target.value;
    render();
  };
};
swatch('inks', inks, 'ink');
swatch('bgs', bgs, 'bg');

let job = 0;
async function draw() {
  const me = ++job,
    cv = $('cv'),
    text = S.text.trim() || T.tool.yourText,
    lines = text.split('\n'),
    Z = 200,
    face = `${Z}px "${S.font}"`;
  await fontsReady;
  try {
    await document.fonts.load(face, text);
  } catch {}
  if (me !== job) return;
  const x = cv.getContext('2d'),
    fam = face + ', cursive';
  x.font = fam;
  const m = lines.map((l) => x.measureText(l)),
    st = S.weight * 1.2,
    k = Math.tan((S.slant * Math.PI) / 180),
    gap = Z * 1.25;
  const up = Math.max(m[0].actualBoundingBoxAscent, Z * 0.35),
    last = m.at(-1),
    down = Math.max(last.actualBoundingBoxDescent, Z * 0.1);
  const tw = Math.max(...m.map((a) => a.width), 1),
    base = (lines.length - 1) * gap;
  const L = Math.max(...m.map((a) => a.actualBoundingBoxLeft + (tw - a.width) / -2)),
    R = Math.max(...m.map((a) => a.actualBoundingBoxRight + (tw - a.width) / 2));
  const fl = S.flourish ? Z * 0.42 : 0,
    pad = Z * 0.3 + st,
    lean = Math.abs(k) * Z * 1.2;
  const left = Math.max(L, 0) + pad + lean,
    W = left + Math.max(R, tw) + pad + lean,
    H = pad + up + base + down + fl + pad;
  const s = Math.min(S.size / W, (S.size * 1.25) / H);
  cv.width = Math.round(W * s);
  cv.height = Math.round(H * s);
  x.scale(s, s);
  if (S.bg) {
    x.fillStyle = S.bg;
    x.fillRect(0, 0, W, H);
  }
  x.font = fam;
  x.fillStyle = x.strokeStyle = S.ink;
  x.lineJoin = x.lineCap = 'round';
  x.lineWidth = st;
  lines.forEach((l, i) => {
    x.save();
    x.translate(left + (tw - m[i].width) / 2, pad + up + i * gap);
    x.transform(1, 0, -k, 1, 0, 0);
    x.fillText(l, 0, 0);
    if (st) x.strokeText(l, 0, 0);
    x.restore();
  });
  if (fl) {
    // one pen stroke, thick in the middle, thin at the ends
    const y = pad + up + base + down + Z * 0.2,
      a = left + tw * 0.06,
      b = left + tw * 0.97,
      w = b - a,
      h = Z * 0.05 + st / 3;
    x.beginPath();
    x.moveTo(a, y + Z * 0.06);
    x.bezierCurveTo(a + w * 0.3, y - Z * 0.13, a + w * 0.62, y - Z * 0.05, b, y - Z * 0.08);
    x.bezierCurveTo(a + w * 0.66, y - Z * 0.05 + h, a + w * 0.32, y - Z * 0.13 + h * 1.4, a, y + Z * 0.06);
    x.fill();
  }
  cv.setAttribute('aria-label', `${text} (${S.font})`);
}
$('dl').onclick = async () => {
  if (!S.text.trim()) return toast(T.tool.empty);
  await draw();
  saveImage(
    $('cv'),
    (S.text
      .normalize('NFKD')
      .replace(/\p{M}/gu, '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 40) || 'cursive') + '.png',
  );
};
$('ci').onclick = () => (S.text.trim() ? copyImage($('cv')) : toast(T.tool.empty));

document.querySelector('.field').onclick = (e) => {
  if (e.target === e.currentTarget) $('text').focus();
};
const grow = () => {
  const t = $('text');
  t.style.height = 'auto';
  t.style.height = t.scrollHeight + 'px';
};
function render() {
  const t = $('text');
  if (t.value !== S.text) t.value = S.text;
  grow();
  $('count').textContent = `${S.text.length} / 500`;
  $('clear').textContent = undo !== null ? T.tool.undo : T.tool.clear;
  $('ptext').hidden = S.tab !== 'text';
  $('pimage').hidden = S.tab !== 'image';
  $('pabc').hidden = S.tab !== 'abc';
  press('tabs', S.tab);
  const shown = S.text || T.tool.yourText;
  let n = 0;
  styles.forEach(([id, , g, f], i) => {
    const li = $('styles').children[i],
      fav = S.fav.includes(id);
    li.querySelector('.u').textContent = f(shown);
    li.querySelector('.star').setAttribute('aria-pressed', fav);
    li.hidden = !(S.group === 'All' || S.group === g || (S.group === 'Saved' && fav));
    n += !li.hidden;
  });
  $('none').hidden = n > 0;
  $('groups').lastChild.lastChild.textContent = S.fav.length;
  const one = shown.trim().split('\n')[0].slice(0, 22);
  for (const b of $('fonts').children) {
    b.firstChild.textContent = one;
    b.hidden = S.kind !== 'All' && b.dataset.k !== S.kind;
    b.setAttribute('aria-pressed', b.dataset.f === S.font);
  }
  press('groups', S.group);
  press('kinds', S.kind);
  press('sizes', S.size);
  press('abcw', S.abc);
  press('inks', S.ink);
  press('bgs', S.bg);
  $('inkpick').value = S.ink;
  $('bgpick').value = S.bg || '#ffffff';
  $('slant').value = S.slant;
  $('weight').value = S.weight;
  $('flourish').setAttribute('aria-pressed', S.flourish);
  $('stage').classList.toggle('clear', !S.bg);
  $('stage').style.setProperty('--stage', S.bg || '#fff');
  const f = S.abc === 'bold' ? bold : script;
  if ($('abc').dataset.w !== S.abc) {
    $('abc').dataset.w = S.abc;
    $('abc').innerHTML = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz']
      .map(
        (c) =>
          `<button data-c="${f(c)}" aria-label="${T.tool.copy}: ${c}">${f(c)}<small>${c}</small></button>`,
      )
      .join('');
  }
  draw();
  save();
}

const set = (v, u = null) => {
  undo = u;
  S.text = v;
  render();
};
$('text').oninput = (e) => set(e.target.value);
$('clear').onclick = () => {
  undo !== null ? set(undo) : S.text && set('', S.text);
  $('text').focus();
};
$('plain').onclick = () => {
  const p = S.text.normalize('NFKC').replace(/[\u0332\u0336]/g, '');
  p === S.text ? toast(T.tool.alreadyPlain) : set(p.slice(0, 500), S.text);
};
$('quick').onclick = () => copy(S.text && styles[1][3](S.text), styles[1][1]);
$('styles').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const id = b.closest('li').dataset.id,
    s = styles.find((s) => s[0] === id);
  if (b.classList.contains('star')) {
    S.fav = S.fav.includes(id) ? S.fav.filter((x) => x !== id) : [...S.fav, id];
    render();
  } else copy(S.text && s[3](S.text), s[1]);
};
$('fonts').onclick = (e) => {
  const b = e.target.closest('button');
  if (b) {
    S.font = b.dataset.f;
    render();
  }
};
$('abc').onclick = (e) => {
  const b = e.target.closest('button');
  if (b) copy(b.dataset.c, b.dataset.c);
};
for (const k of ['slant', 'weight'])
  $(k).oninput = (e) => {
    S[k] = +e.target.value;
    draw();
    save();
  };
$('flourish').onclick = () => {
  S.flourish = !S.flourish;
  render();
};

addEventListener('resize', grow);
document.fonts.ready.then(grow);

// Bring back what this visitor had last time, keeping only values of the expected type.
try {
  const old = JSON.parse(localStorage.getItem(KEY));
  for (const k in S) if (old && typeof old[k] === typeof S[k]) S[k] = old[k];
  // The box used to open with these words; visitors who never changed them get the empty box too.
  if (S.text === 'With love, Amelia') S.text = '';
} catch {}
render();
