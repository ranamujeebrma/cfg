/** The visual kit: every kind of visual and the settings it takes. */
import type { VisualModule } from './shared';

import type analyse from './analyse';
import type body from './body';
import type builder from './builder';
import type cards from './cards';
import type compare from './compare';
import type hotspots from './hotspots';
import type layers from './layers';
import type lines from './lines';
import type measure from './measure';
import type pick from './pick';
import type quiz from './quiz';
import type slider from './slider';
import type spot from './spot';
import type steps from './steps';
import type stroke from './stroke';
import type swap from './swap';

interface Kinds {
  analyse: typeof analyse;
  body: typeof body;
  builder: typeof builder;
  cards: typeof cards;
  compare: typeof compare;
  hotspots: typeof hotspots;
  layers: typeof layers;
  lines: typeof lines;
  measure: typeof measure;
  pick: typeof pick;
  quiz: typeof quiz;
  slider: typeof slider;
  spot: typeof spot;
  steps: typeof steps;
  stroke: typeof stroke;
  swap: typeof swap;
}
export type VisualKind = keyof Kinds;
export type VisualConfig = {
  [K in VisualKind]: { kind: K; cue: string } & Parameters<Kinds[K]['html']>[0];
}[VisualKind];
export type AnyVisual = VisualModule<unknown>;

/** Every script font named anywhere in a page's settings, so the page can ask Google Fonts for exactly those. */
export function fontsIn(value: unknown, found = new Set<string>()): Set<string> {
  if (Array.isArray(value)) value.forEach((item) => fontsIn(item, found));
  else if (typeof value === 'object' && value !== null)
    for (const [key, item] of Object.entries(value)) {
      if (key === 'font' && typeof item === 'string') found.add(item);
      else if (key === 'fonts' && Array.isArray(item))
        item.forEach((font) => found.add(Array.isArray(font) ? font[0] : font));
      else fontsIn(item, found);
    }
  return found;
}
