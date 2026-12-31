// A snapshot after one operation, with its explanation. Indexes start at zero.
type Value = string | string[];
type Selection = { selected?: number[]; probe?: number; insertBefore?: number };
export type LessonTrace = {
  heading: string;
  title: string;
  labels: [string, string, string];
} & (
  | { layout: 'flow' | 'state' | 'stack' | 'sequence'; steps: [Value, Value, Value, string, Selection?][] }
  | { layout: 'references'; steps: [first: 'A' | 'B' | null, second: 'A' | 'B' | null, objects: [string, string?], explanation: string][] }
  | { layout: 'bars'; unit: string; steps: [label: string, before: number, after: number, explanation: string][] }
);
