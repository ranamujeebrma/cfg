import type { Generator } from 'theme/generators/spec';
import type { VisualConfig } from 'theme/visuals/index';

/** Paragraphs may hold links written as [words](/address/). */
export interface Section {
  heading: string;
  text: string[];
  visual: VisualConfig;
}
export interface Question {
  question: string;
  answer: string;
}
/** The four lists that the menu, the footer and the tool grid show. */
export type Group = 'style' | 'card' | 'social' | 'game';
export interface Tool {
  /** Address without the slashes at either end. */
  path: string;
  h1: string;
  group: Group;
  /** Short name for menus and the footer; without it, they show the h1. */
  menu?: string;
  title: string;
  description: string;
  intro: string;
  /** One line for the tool list. */
  short: string;
  generator: Generator;
  sections: Section[];
  questionsTitle: string;
  questions: Question[];
  /** Paths of the most closely related tools. */
  related: string[];
  parent?: string;
}
