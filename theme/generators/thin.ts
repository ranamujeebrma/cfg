/** Thin cursive tattoo generator: measures the finest lines and smallest loops at real size, then shows what ink spread would do. */
import { toast } from 'theme/scripts/dom.js';
import { drawLetters, measure, newCanvas, spreadInk, tint, type Anatomy, type Drawn } from './ink';
import { byId, download, report, stage, start, words } from './kit';
import { fine, length, onSkin, ruler, stencil, stencilPixels } from './skin-stage';

type Settings = {
  text: string;
  font: string;
  kind: string;
  view: string;
  unit: string;
  width: number;
  weight: number;
  slant: number;
  spread: number;
  tone: string;
  ink: string;
  white: boolean;
  mirror: boolean;
};

const kept: { key: string; drawn?: Drawn; facts?: Anatomy } = { key: '' };
function lettering(s: Settings) {
  const key = JSON.stringify([s.text, s.font, s.weight, s.slant, document.fonts.check(`20px "${s.font}"`)]);
  if (key !== kept.key) {
    kept.drawn = drawLetters({
      text: words(s.text),
      font: s.font,
      target: 1000,
      weight: s.weight,
      slant: s.slant,
    });
    kept.facts = measure(kept.drawn.canvas);
    kept.key = key;
  }
  return { drawn: kept.drawn!, facts: kept.facts! };
}

/** Marks each loop: open ones ringed, ones that would close filled in red. */
function mark(
  x: CanvasRenderingContext2D,
  facts: Anatomy,
  scale: number,
  left: number,
  top: number,
  limit: number,
) {
  for (const loop of facts.loops) {
    const closes = loop.size <= limit;
    x.beginPath();
    x.arc(left + loop.x * scale, top + loop.y * scale, Math.max(5, (loop.size * scale) / 2 + 3), 0, 7);
    x.lineWidth = 2;
    x.strokeStyle = closes ? '#c2182f' : '#1d7a43';
    x.fillStyle = closes ? '#c2182f55' : '#1d7a4322';
    x.fill();
    x.stroke();
  }
}

const tool = start<Settings>({
  draw(s) {
    const { x, width: w, height: h } = stage();
    if (!w) return;
    const { drawn, facts } = lettering(s);
    const perMm = drawn.width / s.width;
    const reach = (s.spread / 100) * perMm;
    const closing = facts.loops.filter((loop) => loop.size <= reach * 2).length;
    if (s.view === 'check') {
      const scale = Math.min((w * 0.8) / drawn.width, (h * 0.62) / drawn.height);
      const left = (w - drawn.width * scale) / 2;
      const top = (h - drawn.height * scale) / 2;
      x.fillStyle = '#fffdfb';
      x.fillRect(0, 0, w, h);
      x.drawImage(tint(drawn.canvas, '#22080f'), left, top, drawn.width * scale, drawn.height * scale);
      mark(x, facts, scale, left, top, reach * 2);
      ruler(
        x,
        w / 2,
        Math.min(top + drawn.height * scale + 34, h - 40),
        drawn.width * scale,
        length(s.width, s.unit),
        '#6d3344',
      );
    } else {
      const shape = s.view === 'later' ? spreadInk(drawn.canvas, facts, reach).canvas : drawn.canvas;
      onSkin(x, w, h, tint(shape, s.ink), s.tone, length(s.width, s.unit));
    }
    const smallest = facts.loops[0]?.size;
    // The width at which even the smallest loop would stay open, with a little to spare.
    const need = smallest ? Math.ceil(((s.spread / 100) * 2.2 * drawn.width) / smallest / 5) * 5 : 0;
    report(
      'lines',
      `<dl><dt>Thinnest lines</dt><dd>${fine(facts.thin / perMm, s.unit)}</dd><dt>Smallest loop</dt><dd>${smallest ? fine(smallest / perMm, s.unit) : 'none'}</dd><dt>Loops that would close</dt><dd class="${closing ? 'bad' : ''}">${closing} of ${facts.loops.length}</dd></dl>${
        closing
          ? 'Go wider, pick a more open script or use fewer letters.'
          : 'Every loop stays open with this much spread.'
      }${closing && need > s.width && need <= 300 ? `<br><button type="button" class="line" id="widen">Widen to ${length(need, s.unit)}</button>` : ''}`,
    );
    const widen = document.getElementById('widen');
    if (widen) widen.onclick = () => tool.set({ width: need });
    byId('cv').setAttribute(
      'aria-label',
      `${words(s.text)} in ${s.font}, ${length(s.width, s.unit)} wide. ${closing} of ${facts.loops.length} loops would close.`,
    );
  },
  readout: {
    width: (v, s) => length(v, s.unit),
    spread: (v, s) => `${fine(v / 100, s.unit)} each side`,
  },
  buttons: {
    async stencil(s) {
      if (!s.text.trim()) return toast('Write your words first');
      const drawn = drawLetters({
        text: words(s.text),
        font: s.font,
        target: stencilPixels(s.width),
        weight: s.weight,
        slant: s.slant,
      });
      await download(
        await stencil(drawn, s.width, s.ink, s.white, s.mirror),
        s.text,
        'thin-tattoo',
        'Stencil saved. Print it at 100%.',
      );
    },
    /** A one-page sheet: the fresh lines above the spread ones. */
    async sheet(s) {
      const { drawn, facts } = lettering(s);
      const later = spreadInk(drawn.canvas, facts, (s.spread / 100) * (drawn.width / s.width)).canvas;
      const canvas = newCanvas(1200, drawn.height * 2 + 260);
      const x = canvas.getContext('2d')!;
      x.fillStyle = '#fff';
      x.fillRect(0, 0, canvas.width, canvas.height);
      x.fillStyle = '#735a61';
      x.font = '600 26px "Instrument Sans", sans-serif';
      x.fillText(`Fresh, ${length(s.width, s.unit)} wide`, 60, 60);
      x.drawImage(tint(drawn.canvas, s.ink), 100, 90);
      x.fillText(`With ${fine(s.spread / 100, s.unit)} of spread on each side`, 60, drawn.height + 170);
      x.drawImage(tint(later, s.ink), 100, drawn.height + 200);
      await download(canvas, s.text, 'fresh-and-later');
    },
  },
});
