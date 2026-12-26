/** Parts shared by the three tattoo tools: real sizes, the skin view and the printable stencil. */
import { isDark, newCanvas, shade, sizedPng, skin, tint, type Drawn } from './ink';

export const length = (mm: number, unit: string) =>
  unit === 'in' ? `${(mm / 25.4).toFixed(1)} in` : `${(mm / 10).toFixed(1)} cm`;
export const fine = (mm: number, unit: string) =>
  unit === 'in' ? `${(mm / 25.4).toFixed(3)} in` : `${mm.toFixed(2)} mm`;

/** The width of the design, marked under it. */
export function ruler(
  x: CanvasRenderingContext2D,
  cx: number,
  y: number,
  width: number,
  label: string,
  colour: string,
) {
  x.strokeStyle = x.fillStyle = colour;
  x.lineWidth = 1.5;
  x.beginPath();
  for (const end of [-1, 1]) {
    x.moveTo(cx + (end * width) / 2, y - 6);
    x.lineTo(cx + (end * width) / 2, y + 6);
  }
  x.moveTo(cx - width / 2, y);
  x.lineTo(cx + width / 2, y);
  x.stroke();
  x.font = '600 14px "Instrument Sans", sans-serif';
  x.textAlign = 'center';
  x.fillText(label, cx, y + 21);
}

/** Draws a finished design on lit skin, as large as fits, with its real width marked. */
export function onSkin(
  x: CanvasRenderingContext2D,
  w: number,
  h: number,
  picture: HTMLCanvasElement,
  tone: string,
  label: string,
) {
  skin(x, w, h, tone);
  const scale = Math.min((w * 0.78) / picture.width, (h * 0.62) / picture.height);
  const dw = picture.width * scale;
  const dh = picture.height * scale;
  x.save();
  x.globalCompositeOperation = 'multiply';
  x.globalAlpha = 0.9;
  x.drawImage(picture, (w - dw) / 2, (h - dh) / 2, dw, dh);
  x.restore();
  ruler(
    x,
    w / 2,
    Math.min(h / 2 + dh / 2 + 34, h - 40),
    dw,
    label,
    isDark(tone) ? '#fff' : shade(tone, -0.72),
  );
  return { scale, left: (w - dw) / 2, top: (h - dh) / 2 };
}

/** The design at its real size with a 4 mm margin, ready to print at 100%. */
export function stencil(
  drawn: Pick<Drawn, 'canvas' | 'width' | 'height'>,
  mm: number,
  ink: string,
  white: boolean,
  mirror: boolean,
) {
  const perMm = drawn.width / mm;
  const pad = Math.round(perMm * 4);
  const canvas = newCanvas(drawn.width + 2 * pad, drawn.height + 2 * pad);
  const x = canvas.getContext('2d')!;
  if (white) {
    x.fillStyle = '#fff';
    x.fillRect(0, 0, canvas.width, canvas.height);
  }
  if (mirror) {
    x.translate(canvas.width, 0);
    x.scale(-1, 1);
  }
  x.drawImage(tint(drawn.canvas, ink), pad, pad);
  return sizedPng(canvas, perMm);
}
/** Pixels to draw for a given width: 600 to the inch, within what phones can handle. */
export const stencilPixels = (mm: number) => Math.min((mm / 25.4) * 600, 3600);
