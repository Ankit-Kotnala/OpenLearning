export type NoteBlock =
  | { type: 'bullets'; items: string[] }
  | { type: 'steps'; items: string[] }
  | { type: 'note' | 'tip' | 'mistake' | 'interview'; title: string; text: string };
