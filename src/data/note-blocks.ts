export type NoteBlock =
  | { type: 'bullets'; items: string[] }
  | { type: 'steps'; items: string[] }
  | { type: 'note' | 'tip' | 'mistake' | 'interview'; title: string; text: string };

// Only paired backticks mark code. Everything else stays literal, including HTML.
export function listItemParts(item: string) {
  return item.split(/(`[^`\n]+`)/g).map((part, index) => {
    const code = index % 2 === 1;
    return { code, text: code ? part.slice(1, -1) : part };
  });
}

export function listItemText(blocks: NoteBlock[] = []) {
  return blocks.flatMap(block => 'items' in block
    ? block.items.map(item => listItemParts(item).map(part => part.text).join(''))
    : []);
}
