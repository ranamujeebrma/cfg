/** What a generator page declares: its fields, controls and buttons. Generator.astro draws them, kit.ts wires them. */
export type Value = string | number | boolean;
/** `when` shows a control only while another setting has one of the listed values, e.g. "view:arm,photo". */
interface Shown {
  when?: string;
}
export type Control = Shown &
  (
    | { type: 'range'; key: string; label: string; min: number; max: number; step?: number }
    | { type: 'chips'; key: string; label: string; options: [label: string, value: string][] }
    | {
        type: 'colours';
        key: string;
        label: string;
        /** The swatch is needed only where the value is a name and not a colour. */
        options: [label: string, value: string, swatch?: string][];
        any?: boolean;
      }
    | { type: 'switch'; key: string; label: string }
    | { type: 'text'; key: string; label: string; max: number; rows?: number; input?: 'date' | 'datetime-local' }
    | { type: 'report'; name: string }
  );
export interface Generator {
  /** Also the name of the script in theme/generators. */
  id: string;
  label: string;
  placeholder: string;
  max: number;
  /** A tall box for letters and notes. */
  long?: boolean;
  views?: { key: string; options: [label: string, value: string][] };
  extraViews?: { key: string; options: [label: string, value: string][] };
  /** Script fonts and the group each belongs to. */
  fonts?: [name: string, group: string][];
  controls: Control[];
  buttons: { act: string; label: string; main?: boolean }[];
  /** Custom generators draw their own workspace instead of the font list, stage and settings. */
  custom?: boolean;
  start: Record<string, Value>;
}
