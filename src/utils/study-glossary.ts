import { pythonGlossary } from '../data/python-glossary';
import { javaGlossary } from '../data/java-glossary';
import { listItemParts, type NoteBlock } from '../data/note-blocks';

export type GlossaryPart = { text: string; code?: boolean; term?: string; definition?: string };

/** Read in display order, marking each term once and up to two per paragraph or list item. */
export function annotateSections(sections: { paragraphs: string[]; notes?: NoteBlock[] }[], language: string) {
  if (language !== 'python' && language !== 'java') return [];
  const glossary = language === 'python' ? pythonGlossary : javaGlossary;
  const seen = new Set<string>();
  function annotate(line: GlossaryPart[]) {
    let marked = 0;
    return line.flatMap((part) => {
      if (part.code || marked >= 2) return [part];
      const { text } = part;
      const candidates = glossary
        .flatMap((entry) => {
          entry.pattern.lastIndex = 0;
          return [...text.matchAll(entry.pattern)].map((match) => ({
            start: match.index!,
            end: match.index! + match[0].length,
            entry,
          }));
        })
        .sort((a, b) => a.start - b.start || b.end - a.end);
      const parts: GlossaryPart[] = [];
      let cursor = 0;
      for (const candidate of candidates) {
        if (marked >= 2) break;
        if (candidate.start < cursor || seen.has(candidate.entry.term)) continue;
        if (candidate.start > cursor) parts.push({ text: text.slice(cursor, candidate.start) });
        parts.push({
          text: text.slice(candidate.start, candidate.end),
          term: candidate.entry.term,
          definition: candidate.entry.definition,
        });
        seen.add(candidate.entry.term);
        marked++;
        cursor = candidate.end;
      }
      if (cursor < text.length) parts.push({ text: text.slice(cursor) });
      return parts;
    });
  }

  return sections.map((section) => ({
    paragraphs: section.paragraphs.map((text) => annotate([{ text }])),
    lists: section.notes?.map((note) =>
      'items' in note ? note.items.map((item) => annotate(listItemParts(item))) : [],
    ),
  }));
}
