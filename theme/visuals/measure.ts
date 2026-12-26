/** Measure: bars for several fonts, measured in the browser from the letters themselves. */
import { drawLetters, measure as anatomy } from 'theme/generators/ink';
import { all, choose, esc, face, loadFont, makeCanvas, one, type VisualModule } from './shared';

type Metric = 'xheight' | 'thin' | 'contrast' | 'width';
interface Config {
  word: string;
  fonts: string[];
  metrics: Metric[];
}

const about: Record<Metric, { label: string; unit: (value: number) => string; note: string }> = {
  xheight: {
    label: 'Small letters',
    unit: (v) => `${Math.round(v * 100)}%`,
    note: 'Height of a lowercase x against a capital A. A higher figure stays readable at smaller sizes.',
  },
  thin: {
    label: 'Thinnest lines',
    unit: (v) => `${v.toFixed(2)} mm`,
    note: 'The thin strokes when the word is 60 mm wide. Finer lines need a larger size.',
  },
  contrast: {
    label: 'Thick against thin',
    unit: (v) => `${v.toFixed(1)} to 1`,
    note: 'How much wider the thick strokes are than the thin ones. A pointed pen gives a high figure, a ballpoint a low one.',
  },
  width: {
    label: 'Space needed',
    unit: (v) => `${v.toFixed(1)} em`,
    note: 'Length of the word at the same font size. A lower figure fits more words on a line.',
  },
};

function read(font: string, word: string): Record<Metric, number> {
  const context = makeCanvas(1, 1).getContext('2d')!;
  context.font = `200px "${font}", cursive`;
  const drawn = drawLetters({ text: word, font, target: 900 });
  const { thin, thick } = anatomy(drawn.canvas);
  return {
    xheight:
      context.measureText('x').actualBoundingBoxAscent / context.measureText('A').actualBoundingBoxAscent,
    thin: (thin / drawn.width) * 60,
    contrast: thick / thin,
    width: context.measureText(word).width / 200,
  };
}

export default {
  html: ({ word, fonts, metrics }) =>
    `${metrics.length > 1 ? `<div class="options" role="group">${metrics.map((metric, i) => `<button type="button" aria-pressed="${i === 0}">${about[metric].label}</button>`).join('')}</div>` : ''}<ul class="meters fonts">${fonts
      .map(
        (font) =>
          `<li data-font="${esc(font)}"><span style="${face(font)}">${esc(word)}</span><small>${esc(font)}</small><i></i><b></b></li>`,
      )
      .join('')}</ul><p class="told plain">${about[metrics[0]].note}</p>`,
  wire(root, { word, fonts, metrics }) {
    const buttons = all(root, '.options button');
    const list = one(root, '.meters');
    const values = new Map<string, Record<Metric, number>>();
    const show = (index: number) => {
      const metric = metrics[index];
      choose(buttons, index);
      const most = Math.max(...[...values.values()].map((value) => value[metric]));
      all(list, 'li')
        .sort((a, b) => values.get(b.dataset.font!)![metric] - values.get(a.dataset.font!)![metric])
        .forEach((row) => {
          const value = values.get(row.dataset.font!)![metric];
          one(row, 'i').style.setProperty('--fill', `${(value / most) * 100}%`);
          one(row, 'b').textContent = about[metric].unit(value);
          list.append(row);
        });
      one(root, '.told').textContent = about[metric].note;
    };
    Promise.all(fonts.map((font) => loadFont(font, word))).then(() => {
      fonts.forEach((font) => values.set(font, read(font, word)));
      show(0);
      buttons.forEach((button, i) => (button.onclick = () => show(i)));
    });
  },
} satisfies VisualModule<Config>;
