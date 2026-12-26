/** Draws the occasion cards on a canvas. */
import { fontsReady } from './dom.js';

// background, main words, small text, accent, leaf, second accent
export const hues = {
  Blush: ['#fbeae6', '#7d1230', '#54202c', '#cf5a70', '#7f9470', '#eeb0ab'],
  White: ['#ffffff', '#24343f', '#44525c', '#c2574f', '#7d9580', '#e6b7a0'],
  Wine: ['#3d0618', '#f7d9d5', '#f0cfca', '#dba765', '#8d3c52', '#f2b8b8'],
  Navy: ['#10203f', '#f5e1b2', '#dbe3f2', '#e2b857', '#41639b', '#93b2de'],
  Sage: ['#e3ebdf', '#2c4a36', '#3d5344', '#c96f5a', '#6d8b6f', '#f0c3a8'],
  Sky: ['#dcebf6', '#1c3f68', '#33506f', '#e4735a', '#6a9abd', '#f3c353'],
  Sunny: ['#ffd766', '#7a1a3b', '#5f2033', '#e0463c', '#1f7a8c', '#ffffff'],
  Emerald: ['#0c3b32', '#f2d993', '#dcebe3', '#e2b350', '#2f7362', '#a9d3c0'],
  Red: ['#ab1c2a', '#ffffff', '#ffe9e2', '#ffd79a', '#7c0f1b', '#f7aaa2'],
  Lilac: ['#ece3f7', '#4b2a73', '#574370', '#c4609c', '#829d88', '#b79be2'],
};
export const shapes = {
  tall: ['Portrait', 1000, 1400],
  square: ['Square', 1200, 1200],
  wide: ['Landscape', 1400, 1000],
};
const P2 = Math.PI * 2;
const seeded = (s) => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const at = (x, X, Y, r, k, f) => {
  x.save();
  x.translate(X, Y);
  x.rotate(r);
  x.scale(k, k);
  f();
  x.restore();
};
const dot = (x, X, Y, r, c) => {
  x.fillStyle = c;
  x.beginPath();
  x.arc(X, Y, r, 0, P2);
  x.fill();
};
const leaf = (x, X, Y, r, l, c) =>
  at(x, X, Y, r, l, () => {
    x.fillStyle = c;
    x.beginPath();
    x.moveTo(0, 0);
    x.quadraticCurveTo(0.45, -0.36, 1, 0);
    x.quadraticCurveTo(0.45, 0.36, 0, 0);
    x.fill();
  });
const flower = (x, X, Y, r, c, mid, shade) =>
  at(x, X, Y, X + Y, r, () => {
    for (const [n, s, a, col] of [
      [6, 1, 0, c],
      [6, 0.68, 0.5, shade],
    ])
      for (let i = 0; i < n; i++)
        at(x, 0, 0, ((i + a) / n) * P2, s, () => {
          x.fillStyle = col;
          x.beginPath();
          x.ellipse(0.56, 0, 0.46, 0.36, 0, 0, P2);
          x.fill();
        });
    dot(x, 0, 0, 0.2, mid);
    for (let i = 0; i < 8; i++)
      dot(x, Math.cos((i / 8) * P2) * 0.29, Math.sin((i / 8) * P2) * 0.29, 0.035, mid);
  });
// A bent stem with paired leaves
const branch = (x, X, Y, r, len, bend, n, c) =>
  at(x, X, Y, r, 1, () => {
    const p = (t) => [len * t, bend * t * t];
    x.strokeStyle = c;
    x.lineWidth = len * 0.011 + 1;
    x.lineCap = 'round';
    x.beginPath();
    x.moveTo(0, 0);
    x.quadraticCurveTo(len * 0.5, 0, len, bend);
    x.stroke();
    for (let i = 1; i <= n; i++) {
      const t = i / n,
        [a, b] = p(t),
        d = Math.atan2(2 * bend * t, len),
        l = len * 0.25 * (1.15 - t * 0.55);
      if (i === n) leaf(x, a, b, d, l, c);
      else {
        leaf(x, a, b, d - 0.8, l, c);
        leaf(x, a, b, d + 0.8, l, c);
      }
    }
  });
const heartAt = (x, X, Y, r, k, c) =>
  at(x, X, Y, r, k, () => {
    x.fillStyle = c;
    x.beginPath();
    x.moveTo(0, 0.9);
    x.bezierCurveTo(-1.5, -0.15, -0.85, -1.15, 0, -0.45);
    x.bezierCurveTo(0.85, -1.15, 1.5, -0.15, 0, 0.9);
    x.fill();
  });
const star = (x, X, Y, k, c, n = 4, q = 0.3) =>
  at(x, X, Y, -Math.PI / 2, k, () => {
    x.fillStyle = c;
    x.beginPath();
    for (let i = 0; i < n * 2; i++) {
      const a = (i / n / 2) * P2,
        r = i % 2 ? q : 1;
      x.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    x.closePath();
    x.fill();
  });
const frameOf = (x, W, H, m, w, c) => {
  x.strokeStyle = c;
  x.lineWidth = w;
  x.strokeRect(m, m, W - 2 * m, H - 2 * m);
};
const cluster = (x, X, Y, r, k, h) =>
  at(x, X, Y, r, k, () => {
    branch(x, 60, 20, -0.12, 400, 50, 7, h[4]);
    branch(x, 20, 60, Math.PI / 2 + 0.12, 380, -50, 7, h[4]);
    branch(x, 60, 60, 0.72, 270, 18, 5, h[4]);
    branch(x, 90, 10, 0.3, 300, -40, 6, h[5]);
    flower(x, 50, 60, 120, h[3], h[0], h[5]);
    flower(x, 225, 45, 78, h[5], h[3], h[0]);
    flower(x, 55, 235, 70, h[5], h[3], h[0]);
    dot(x, 165, 170, 15, h[3]);
    dot(x, 200, 150, 10, h[3]);
    dot(x, 150, 205, 9, h[3]);
  });
// Each design paints its artwork and returns the clear area for the words: x, y, width, height.
export const designs = {
  blooms: [
    'Blooms',
    (x, W, H, h) => {
      const k = Math.min(W, H) / 1000;
      cluster(x, 0, 0, 0, k, h);
      cluster(x, W, H, Math.PI, k, h);
      return W > H ? [W * 0.2, H * 0.13, W * 0.6, H * 0.74] : [W * 0.12, H * 0.24, W * 0.76, H * 0.52];
    },
  ],
  arch: [
    'Arch',
    (x, W, H, h) => {
      const m = W * 0.1,
        r = Math.min(W * 0.4, H * 0.42),
        t = H * 0.07,
        b = H * 0.93;
      for (const [g, w] of [
        [0, 7],
        [20, 2],
      ]) {
        x.beginPath();
        x.moveTo(m + g, b - g);
        x.lineTo(m + g, t + r);
        x.ellipse(W / 2, t + r, W / 2 - m - g, r - g, 0, Math.PI, P2);
        x.lineTo(W - m - g, b - g);
        x.closePath();
        if (!g) {
          x.fillStyle = '#ffffffb0';
          x.fill();
        }
        x.strokeStyle = h[3];
        x.lineWidth = w;
        x.stroke();
      }
      const k = Math.min(W, H) / 1450;
      cluster(x, m * 0.35, H - m * 0.3, -Math.PI / 2, k, h);
      cluster(x, W - m * 0.35, H - m * 0.3, Math.PI, k, h);
      return [W * 0.19, H * 0.2, W * 0.62, H * 0.53];
    },
  ],
  vines: [
    'Vines',
    (x, W, H, h) => {
      const n = Math.round(W / 125);
      for (const f of [0, 1])
        for (let i = 0; i <= n; i++) {
          const l = (130 + 90 * Math.abs(Math.sin(i * 2.1 + f))) * Math.min(1, H / 1200);
          at(x, (i * W) / n, f ? H : 0, f ? Math.PI : 0, 1, () => {
            branch(x, 0, -10, Math.PI / 2 + Math.sin(i * 1.7) * 0.16, l, 18, 5, i % 3 === 1 ? h[5] : h[4]);
            if (i % 2) dot(x, W / n / 2.2, l * 0.35, 9, h[3]);
          });
        }
      return [W * 0.13, H * 0.22, W * 0.74, H * 0.56];
    },
  ],
  deco: [
    'Gold corners',
    (x, W, H, h) => {
      frameOf(x, W, H, 38, 3, h[3]);
      frameOf(x, W, H, 58, 8, h[3]);
      for (const [a, b, r] of [
        [0, 0, 0],
        [W, 0, 1],
        [W, H, 2],
        [0, H, 3],
      ])
        at(x, a, b, (r * Math.PI) / 2, 1, () => {
          x.fillStyle = h[0];
          x.fillRect(0, 0, 150, 150);
          x.strokeStyle = h[3];
          x.lineWidth = 3;
          for (const q of [70, 92, 114]) (x.beginPath(), x.arc(38, 38, q, 0, Math.PI / 2), x.stroke());
          for (let i = 0; i <= 6; i++) {
            const g = ((i / 6) * Math.PI) / 2;
            x.beginPath();
            x.moveTo(38 + Math.cos(g) * 26, 38 + Math.sin(g) * 26);
            x.lineTo(38 + Math.cos(g) * 70, 38 + Math.sin(g) * 70);
            x.stroke();
          }
          x.beginPath();
          x.moveTo(150, 38);
          x.lineTo(38, 38);
          x.lineTo(38, 150);
          x.stroke();
        });
      for (const y of [H * 0.15, H * 0.85]) {
        star(x, W / 2, y, 24, h[3]);
        x.fillStyle = h[3];
        x.fillRect(W / 2 - 190, y - 1.5, 140, 3);
        x.fillRect(W / 2 + 50, y - 1.5, 140, 3);
      }
      return [W * 0.14, H * 0.2, W * 0.72, H * 0.6];
    },
  ],
  frame: [
    'Fine line',
    (x, W, H, h) => {
      frameOf(x, W, H, 64, 3, h[3]);
      const k = Math.min(W, H) / 1000;
      for (const f of [0, 1])
        at(x, W / 2, f ? H - 64 : 64, f ? Math.PI : 0, k, () => {
          x.fillStyle = h[0];
          x.fillRect(-170, -20, 340, 40);
          branch(x, 22, 0, 0.06, 135, -8, 6, h[4]);
          x.scale(-1, 1);
          branch(x, 22, 0, 0.06, 135, -8, 6, h[4]);
          dot(x, 0, 0, 11, h[3]);
        });
      return [W * 0.14, H * 0.17, W * 0.72, H * 0.66];
    },
  ],
  hearts: [
    'Hearts',
    (x, W, H, h) => {
      const r = seeded(7);
      for (let i = 0; i < 120; i++) {
        const a = r() * W,
          e = Math.pow(r(), 1.7) * H * 0.24,
          y = i % 2 ? H - e : e;
        heartAt(
          x,
          a,
          y,
          (r() - 0.5) * 0.8,
          (14 + r() * 36) * (1.15 - (e / (H * 0.24)) * 0.75),
          h[[3, 4, 5][i % 3]],
        );
      }
      return [W * 0.12, H * 0.27, W * 0.76, H * 0.46];
    },
  ],
  balloons: [
    'Balloons',
    (x, W, H, h) => {
      const k = Math.min(W, H) / (W === H ? 1150 : 1000),
        b = (X, Y, s, c) =>
          at(x, X, Y, ((X - W / 2) / W) * 0.5, k * s, () => {
            x.strokeStyle = h[2] + '88';
            x.lineWidth = 2.5;
            x.beginPath();
            x.moveTo(0, 128);
            x.bezierCurveTo(-34, 190, 34, 240, 0, 310);
            x.stroke();
            x.fillStyle = c;
            x.beginPath();
            x.moveTo(0, 118);
            x.bezierCurveTo(-130, 30, -104, -118, 0, -118);
            x.bezierCurveTo(104, -118, 130, 30, 0, 118);
            x.fill();
            x.beginPath();
            x.moveTo(0, 112);
            x.lineTo(-13, 134);
            x.lineTo(13, 134);
            x.fill();
            x.fillStyle = '#ffffff66';
            x.beginPath();
            x.ellipse(-40, -52, 13, 30, 0.5, 0, P2);
            x.fill();
          });
      if (W > H) {
        b(W * 0.06, H * 0.2, 1, h[4]);
        b(W * 0.15, H * 0.38, 1.05, h[3]);
        b(W * 0.05, H * 0.6, 0.9, h[5]);
        b(W * 0.94, H * 0.2, 1, h[3]);
        b(W * 0.85, H * 0.38, 1.05, h[5]);
        b(W * 0.95, H * 0.6, 0.9, h[4]);
        return [W * 0.27, H * 0.12, W * 0.46, H * 0.76];
      }
      b(W * 0.1, H * 0.13, 1, h[4]);
      b(W * 0.9, H * 0.12, 1.05, h[5]);
      b(W * 0.72, H * 0.09, 0.9, h[3]);
      b(W * 0.27, H * 0.12, 1.15, h[3]);
      b(W * 0.5, H * 0.1, 1, h[5]);
      b(W * 0.4, H * 0.17, 0.9, h[4]);
      b(W * 0.62, H * 0.18, 0.95, h[4]);
      b(W * 0.83, H * 0.2, 0.85, h[3]);
      b(W * 0.15, H * 0.22, 0.8, h[5]);
      return [W * 0.12, H * (W < H ? 0.4 : 0.46), W * 0.76, H * (W < H ? 0.52 : 0.46)];
    },
  ],
  confetti: [
    'Confetti',
    (x, W, H, h) => {
      const r = seeded(21);
      for (let i = 0; i < 210; i++) {
        const e = Math.pow(r(), 1.5) * H * 0.27,
          y = i % 3 ? e : H - e * 0.8,
          a = r() * W,
          c = h[3 + ((r() * 3) | 0)];
        i % 4 === 0
          ? dot(x, a, y, 5 + r() * 9, c)
          : at(x, a, y, r() * P2, 1, () => {
              if (i % 4 === 1) {
                x.strokeStyle = c;
                x.lineWidth = 6;
                x.lineCap = 'round';
                x.beginPath();
                x.moveTo(-22, 0);
                x.bezierCurveTo(-8, -22, 8, 22, 22, 0);
                x.stroke();
              } else {
                x.fillStyle = c;
                x.fillRect(-13, -6, 26, 12);
              }
            });
      }
      return [W * 0.12, H * 0.27, W * 0.76, H * 0.5];
    },
  ],
  lanterns: [
    'Lanterns',
    (x, W, H, h) => {
      const r = seeded(5),
        k = Math.min(W, H) / 1000;
      for (let i = 0; i < 46; i++) {
        const a = r() * W,
          b = r() * H * (i < 34 ? 0.36 : 1),
          z = 4 + r() * 10;
        if (clearOf(a, b, W, H, W > H ? 0.24 : 0.36)) star(x, a, b, z, h[i % 4 ? 5 : 3]);
      }
      const cx = W * (W > H ? 0.13 : 0.5),
        cy = H * (W > H ? 0.62 : 0.17),
        R = 112 * k;
      x.fillStyle = h[3];
      x.beginPath();
      x.arc(cx, cy, R, 0.35, P2 - 0.75);
      const q = [cx + R * Math.cos(0.35), cy + R * Math.sin(0.35)];
      x.bezierCurveTo(cx - R * 0.35, cy - R * 0.62, cx - R * 0.45, cy + R * 0.62, q[0], q[1]);
      x.fill();
      star(x, cx + R * 0.62, cy - R * 0.12, 30 * k, h[3], 5, 0.42);
      const l = (X, len, s) => {
        x.strokeStyle = h[3];
        x.lineWidth = 3;
        x.beginPath();
        x.moveTo(X, 0);
        x.lineTo(X, len);
        x.stroke();
        at(x, X, len, 0, k * s, () => {
          x.fillStyle = h[3];
          x.beginPath();
          x.moveTo(0, -8);
          x.quadraticCurveTo(10, 28, 46, 44);
          x.lineTo(-46, 44);
          x.quadraticCurveTo(-10, 28, 0, -8);
          x.fill();
          x.fillRect(-52, 44, 104, 11);
          x.fillStyle = h[4];
          x.beginPath();
          x.moveTo(-44, 55);
          x.quadraticCurveTo(-74, 112, -34, 172);
          x.lineTo(34, 172);
          x.quadraticCurveTo(74, 112, 44, 55);
          x.fill();
          x.fillStyle = '#ffe9a8';
          x.beginPath();
          x.moveTo(0, 74);
          x.quadraticCurveTo(34, 104, 22, 154);
          x.lineTo(-22, 154);
          x.quadraticCurveTo(-34, 104, 0, 74);
          x.fill();
          x.fillStyle = h[3];
          x.fillRect(-42, 172, 84, 11);
          x.beginPath();
          x.moveTo(-28, 183);
          x.lineTo(28, 183);
          x.lineTo(0, 212);
          x.fill();
          dot(x, 0, 220, 8, h[3]);
        });
      };
      l(W * 0.1, H * 0.17, 1.05);
      l(W * 0.25, H * 0.07, 0.8);
      l(W * 0.75, H * 0.07, 0.8);
      l(W * 0.9, H * 0.17, 1.05);
      x.strokeStyle = h[3];
      x.lineWidth = 3;
      x.strokeRect(36, -20, W - 72, H - 16);
      return W > H ? [W * 0.24, H * 0.26, W * 0.52, H * 0.64] : [W * 0.13, H * 0.38, W * 0.74, H * 0.52];
    },
  ],
  winter: [
    'Winter',
    (x, W, H, h) => {
      const r = seeded(11),
        fl = (X, Y, s, c) => {
          x.strokeStyle = c;
          x.lineCap = 'round';
          for (let i = 0; i < 6; i++)
            at(x, X, Y, (i / 6) * P2, s, () => {
              x.lineWidth = 0.09;
              x.beginPath();
              x.moveTo(0, 0);
              x.lineTo(1, 0);
              x.moveTo(0.55, 0);
              x.lineTo(0.8, 0.24);
              x.moveTo(0.55, 0);
              x.lineTo(0.8, -0.24);
              x.stroke();
            });
        };
      for (let i = 0; i < 60; i++) {
        const a = r() * W,
          b = r() * H * (i < 40 ? 0.24 : 0.8),
          z = 3 + r() * 5;
        if (clearOf(a, b, W, H, 0.24)) dot(x, a, b, z, h[5]);
      }
      for (const [a, b, s] of [
        [0.1, 0.09, 54],
        [0.3, 0.15, 34],
        [0.5, 0.07, 46],
        [0.7, 0.14, 38],
        [0.9, 0.08, 58],
        [0.06, 0.24, 28],
        [0.94, 0.23, 30],
      ])
        fl(W * a, H * b, s, h[5]);
      const tree = (X, s, c) =>
        at(x, X, H * 0.955, 0, s, () => {
          x.fillStyle = c;
          for (const [y, w] of [
            [-190, 62],
            [-130, 86],
            [-66, 110],
          ]) {
            x.beginPath();
            x.moveTo(0, y - 78);
            x.quadraticCurveTo(w * 0.35, y + 10, w, y + 44);
            x.quadraticCurveTo(0, y + 66, -w, y + 44);
            x.quadraticCurveTo(-w * 0.35, y + 10, 0, y - 78);
            x.fill();
          }
          x.fillRect(-9, -20, 18, 30);
        });
      const k = Math.min(W, H) / 1000;
      for (let i = 0; i < 9; i++)
        tree((W * (i + 0.1)) / 8.2, k * (0.62 + 0.3 * Math.abs(Math.sin(i * 2.3))), h[4]);
      x.fillStyle = '#ffffff';
      x.beginPath();
      x.moveTo(0, H * 0.95);
      x.quadraticCurveTo(W * 0.28, H * 0.9, W * 0.55, H * 0.955);
      x.quadraticCurveTo(W * 0.8, H * 0.955, W, H * 0.93);
      x.lineTo(W, H);
      x.lineTo(0, H);
      x.fill();
      return [W * 0.12, H * 0.25, W * 0.76, H * 0.48];
    },
  ],
  fireworks: [
    'Fireworks',
    (x, W, H, h) => {
      const r = seeded(3),
        b = (X, Y, R, c, n) => {
          x.strokeStyle = x.fillStyle = c;
          x.lineCap = 'round';
          for (let i = 0; i < n; i++)
            at(x, X, Y, (i / n) * P2, R, () => {
              const o = i % 2 ? 1 : 0.72;
              x.lineWidth = 0.022;
              x.beginPath();
              x.moveTo(0.22, 0);
              x.lineTo(o * 0.86, 0);
              x.stroke();
              x.beginPath();
              x.arc(o, 0, 0.03, 0, P2);
              x.fill();
            });
        };
      const k = Math.min(W, H) / 1000;
      b(W * 0.24, H * 0.16, 190 * k, h[3], 28);
      b(W * 0.76, H * 0.13, 160 * k, h[5], 24);
      b(W * 0.53, H * 0.2, 90 * k, h[4], 18);
      b(W * 0.05, H * 0.36, 100 * k, h[5], 18);
      b(W * 0.97, H * 0.34, 110 * k, h[3], 18);
      b(W * 0.1, H * 0.93, 110 * k, h[5], 20);
      b(W * 0.9, H * 0.92, 130 * k, h[3], 22);
      for (let i = 0; i < 50; i++) {
        const a = r() * W,
          b = r() * H * (i < 34 ? 0.34 : 1),
          z = 3 + r() * 7;
        if (clearOf(a, b, W, H, 0.3)) star(x, a, b, z, h[i % 2 ? 3 : 5]);
      }
      return [W * 0.14, H * (W > H ? 0.32 : 0.33), W * 0.72, H * (W > H ? 0.52 : 0.5)];
    },
  ],
  mandala: [
    'Mandala',
    (x, W, H, h) => {
      const k = Math.min(W, H) / 1000,
        m = (X, Y, s) =>
          at(x, X, Y, 0, k * s, () => {
            for (const [n, R, w, c] of [
              [24, 330, 0.34, h[4]],
              [24, 270, 0.36, h[3]],
              [16, 205, 0.42, h[5]],
              [16, 150, 0.44, h[4]],
              [12, 96, 0.5, h[3]],
            ])
              for (let i = 0; i < n; i++)
                at(x, 0, 0, ((i + 0.5) / n) * P2, 1, () => {
                  x.fillStyle = c;
                  x.beginPath();
                  x.moveTo(R * 0.5, 0);
                  x.quadraticCurveTo(R * 0.8, -R * w * 0.42, R, 0);
                  x.quadraticCurveTo(R * 0.8, R * w * 0.42, R * 0.5, 0);
                  x.fill();
                });
            dot(x, 0, 0, 44, h[5]);
            dot(x, 0, 0, 26, h[3]);
            for (let i = 0; i < 48; i++)
              dot(x, Math.cos((i / 48) * P2) * 352, Math.sin((i / 48) * P2) * 352, 5, h[3]);
          });
      m(W / 2, 0, W < H ? 1 : 0.75);
      m(W / 2, H, W < H ? 0.7 : 0.5);
      for (const s of [-1, 1])
        at(x, W / 2 + s * W * 0.38, H * 0.9, 0, k, () => {
          x.fillStyle = h[3];
          x.beginPath();
          x.moveTo(-66, 0);
          x.quadraticCurveTo(0, 82, 66, 0);
          x.fill();
          x.fillStyle = '#ffe08a';
          x.beginPath();
          x.moveTo(0, -84);
          x.quadraticCurveTo(34, -24, 0, -4);
          x.quadraticCurveTo(-34, -24, 0, -84);
          x.fill();
        });
      return W > H ? [W * 0.14, H * 0.33, W * 0.72, H * 0.45] : [W * 0.13, H * 0.3, W * 0.74, H * 0.49];
    },
  ],
};
const clearOf = (a, b, W, H, t) => b < H * t || b > H * 0.9 || a < W * 0.1 || a > W * 0.9;
const SERIF = '"Cormorant Garamond",Georgia,serif';
const fold = (x, t, w) =>
  t.split('\n').flatMap((p) => {
    const out = [];
    let l = '';
    for (const s of p.split(/\s+/)) {
      const n = l ? l + ' ' + s : s;
      if (l && x.measureText(n).width > w) {
        out.push(l);
        l = s;
      } else l = n;
    }
    out.push(l);
    return out;
  });
// Paints one card and returns where each piece of text landed, so a tap can find its field.
export async function paintCard(cv, c, scale, live = () => true) {
  const [, W, H] = shapes[c.shape],
    h = hues[c.hue],
    script = `"${c.font}",cursive`,
    all = c.top + c.main + c.msg + c.sign;
  await fontsReady;
  try {
    await Promise.all([
      document.fonts.load(`40px "${c.font}"`, all),
      document.fonts.load(`500 40px ${SERIF}`, all),
    ]);
  } catch {}
  if (!live()) return;
  cv.width = Math.round(W * scale);
  cv.height = Math.round(H * scale);
  const x = cv.getContext('2d');
  x.scale(scale, scale);
  x.fillStyle = h[0];
  x.fillRect(0, 0, W, H);
  x.save();
  const [bx, by, bw, bh] = designs[c.design][1](x, W, H, h);
  x.restore();
  x.textAlign = 'center';
  x.textBaseline = 'alphabetic';
  x.font = `100px ${script}`;
  const cap = x.measureText('H').actualBoundingBoxAscent || 70,
    box = x.measureText('Hbdfgpy'),
    tall = (box.actualBoundingBoxAscent + box.actualBoundingBoxDescent) / 100;
  let parts, total;
  for (let s = 1; s > 0.3; s *= 0.94) {
    parts = [];
    total = 0;
    const add = (k, text, font, size, lead, gap, col, max) => {
      if (!text.trim()) return;
      x.font = font(size);
      let lines = fold(x, text.trim(), bw);
      while (
        size > 16 &&
        (lines.length > Math.max(max, text.trim().split('\n').length) ||
          lines.some((l) => x.measureText(l).width > bw))
      ) {
        size *= 0.95;
        x.font = font(size);
        lines = fold(x, text.trim(), bw);
      }
      for (let w = bw * 0.96; w > bw * 0.5; w *= 0.96) {
        const l = fold(x, text.trim(), w);
        if (l.length > lines.length || l.some((q) => x.measureText(q).width > w)) break;
        lines = l;
      } // even line lengths
      const m = lines.map((l) => x.measureText(l)),
        up = Math.max(m[0].actualBoundingBoxAscent, size * 0.3),
        down = Math.max(m.at(-1).actualBoundingBoxDescent, 0),
        step = lead * size;
      if (parts.length) total += gap * s;
      parts.push({ k, lines, font: font(size), col, y: total + up, step, from: total });
      total += up + step * (lines.length - 1) + down;
      parts.at(-1).to = total;
    };
    const serif = (z) => `500 ${z}px ${SERIF}`,
      pen = (z) => `${z}px ${script}`;
    add('top', c.top, serif, 44 * s, 1.2, 0, h[2], 2);
    add('main', c.main, pen, Math.min((132 / cap) * 100, 250) * s, tall * 0.88, 56, h[1], 3);
    add('msg', c.msg, serif, 46 * s, 1.28, 62, h[2], 8);
    add('sign', c.sign, pen, Math.min((40 / cap) * 100, 84) * s, tall * 0.95, 58, h[1], 2);
    if (total <= bh) break;
  }
  const y0 = by + (bh - total) / 2;
  for (const p of parts) {
    x.font = p.font;
    x.fillStyle = p.col;
    p.lines.forEach((l, i) => x.fillText(l, bx + bw / 2, y0 + p.y + i * p.step));
  }
  return parts.map((p) => [p.k, (y0 + p.from) / H, (y0 + p.to) / H]);
}
