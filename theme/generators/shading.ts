/** Black and grey lettering built in layers: block shadow, outline, faded fill and a highlight. */
import { drawLetters, newCanvas, tint, type Letter } from './ink';

export interface Shading {
  shadow: boolean;
  /** Depth of the block shadow as a share of the letter height, and its direction in degrees. */
  depth: number;
  angle: number;
  outline: boolean;
  fade: boolean;
  highlight: boolean;
  dark: string;
  light: string;
  edge: string;
}

export function shadeLetters(letter: Letter, look: Shading) {
  const drawn = drawLetters(letter);
  const { canvas: shape, width, height, small } = drawn;
  const rim = Math.max(1.5, small * 0.055);
  const reach = look.shadow ? small * look.depth : 0;
  const dx = Math.cos((look.angle * Math.PI) / 180) * reach;
  const dy = Math.sin((look.angle * Math.PI) / 180) * reach;
  const pad = Math.ceil(rim * 2 + reach);
  const canvas = newCanvas(width + pad * 2, height + pad * 2);
  const x = canvas.getContext('2d')!;
  const around = (source: HTMLCanvasElement, radius: number, ox: number, oy: number) => {
    for (let i = 0; i < 16; i++)
      x.drawImage(
        source,
        pad + ox + Math.cos((i * Math.PI) / 8) * radius,
        pad + oy + Math.sin((i * Math.PI) / 8) * radius,
      );
  };
  if (look.shadow) {
    const block = tint(shape, look.dark);
    const steps = Math.ceil(reach / 1.5);
    for (let i = steps; i > 0; i--) x.drawImage(block, pad + (dx * i) / steps, pad + (dy * i) / steps);
    around(block, look.outline ? rim : 0, dx, dy);
  }
  if (look.outline) {
    around(tint(shape, look.edge), rim * 1.9, 0, 0);
    around(tint(shape, look.dark), rim, 0, 0);
  }
  const fill = look.fade
    ? tint(shape, (y, w, h) => {
        const ramp = y.createLinearGradient(0, 0, 0, h);
        ramp.addColorStop(0.1, look.light);
        ramp.addColorStop(0.55, look.light);
        ramp.addColorStop(0.95, look.dark);
        y.fillStyle = ramp;
        y.fillRect(0, 0, w, h);
      })
    : tint(shape, look.outline || look.shadow ? look.light : look.dark);
  x.drawImage(fill, pad, pad);
  if (look.highlight) {
    // The part of each stroke that a slightly shifted copy does not cover: a rim of light.
    const glow = tint(shape, '#ffffff');
    const y = glow.getContext('2d')!;
    y.globalCompositeOperation = 'destination-out';
    y.drawImage(shape, rim * 0.8, rim * 0.9);
    x.globalAlpha = 0.95;
    x.drawImage(glow, pad + rim * 0.5, pad + rim * 0.5);
    x.globalAlpha = 1;
  }
  return { canvas, width: canvas.width, height: canvas.height, small };
}
