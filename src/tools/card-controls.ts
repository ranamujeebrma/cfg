import type { Control } from 'theme/generators/spec';
import { hues } from 'theme/scripts/card-colours.js';

/** Settings that several card generators share. */
export const colours: Control = {
  type: 'colours',
  key: 'hue',
  label: 'Colours',
  options: Object.entries(hues as Record<string, string[]>).map(([name, [ground, , , accent]]) => [
    name,
    name,
    `linear-gradient(135deg,${ground} 50%,${accent} 50%)`,
  ]),
};
export const shape: Control = {
  type: 'chips',
  key: 'shape',
  label: 'Shape',
  options: [
    ['Portrait', 'tall'],
    ['Square', 'square'],
    ['Landscape', 'wide'],
  ],
};
export const design = (...options: [label: string, value: string][]): Control => ({
  type: 'chips',
  key: 'design',
  label: 'Design',
  options,
});
export const message = (label = 'Message', rows = 3): Control => ({
  type: 'text',
  key: 'msg',
  label,
  max: 260,
  rows,
});
export const sign = (label = 'Signed'): Control => ({ type: 'text', key: 'sign', label, max: 60 });
