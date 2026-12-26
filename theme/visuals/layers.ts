/** Layers: shaded lettering taken apart, so each layer can be switched on and off. */
import { shadeLetters, type Shading } from 'theme/generators/shading';
import { all, esc, fitCanvas, loadFont, one, type VisualModule } from './shared';

type Key = 'shadow' | 'outline' | 'fade' | 'highlight';
interface Config {
  text: string;
  font: string;
  layers: { key: Key; name: string; text: string }[];
}

export default {
  html: ({ text, layers }) =>
    `<div class="scene paper"><canvas class="pen" role="img" aria-label="${esc(text)}"></canvas></div><ul class="switches">${layers
      .map(
        ({ key, name, text: about }) =>
          `<li><button type="button" class="sw2" data-k="${key}" aria-pressed="true">${esc(name)}</button><p>${esc(about)}</p></li>`,
      )
      .join('')}</ul>`,
  wire(root, { text, font }) {
    const canvas = one<HTMLCanvasElement>(root, 'canvas');
    const buttons = all(root, '.sw2');
    const draw = () => {
      const { context, width, height } = fitCanvas(canvas);
      const on = Object.fromEntries(
        buttons.map((b) => [b.dataset.k!, b.getAttribute('aria-pressed') === 'true']),
      ) as Record<Key, boolean>;
      const look: Shading = {
        ...on,
        depth: 0.42,
        angle: 40,
        dark: '#17131a',
        light: on.fade || on.outline || on.shadow ? '#cfcbd1' : '#17131a',
        edge: '#ffffff',
      };
      const made = shadeLetters({ text, font, target: 900 }, look);
      const scale = Math.min((width * 0.88) / made.width, (height * 0.86) / made.height);
      context.imageSmoothingQuality = 'high';
      context.drawImage(
        made.canvas,
        (width - made.width * scale) / 2,
        (height - made.height * scale) / 2,
        made.width * scale,
        made.height * scale,
      );
    };
    buttons.forEach(
      (button) =>
        (button.onclick = () => {
          button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
          draw();
        }),
    );
    loadFont(font, text).then(() => new ResizeObserver(draw).observe(canvas));
  },
} satisfies VisualModule<Config>;
