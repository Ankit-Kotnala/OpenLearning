// Each row is a snapshot after one operation, followed by its explanation.
// Arrays draw separate cells in a sequence or frames in a stack.
type Value = string | string[];
export type LessonTrace = {
  heading: string;
  title: string;
  layout: 'flow' | 'state' | 'stack' | 'sequence';
  labels: [string, string, string];
  steps: [Value, Value, Value, string][];
};
