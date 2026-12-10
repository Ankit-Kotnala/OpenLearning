import { pythonGlossary } from '../data/python-glossary';

export type GlossaryPart = { text: string; term?: string; definition?: string };

/** Mark each selected term once per lesson, and at most two terms per paragraph. */
export function annotatePythonParagraphs(paragraphs: string[]): GlossaryPart[][] {
  const seen = new Set<string>();
  return paragraphs.map(text => {
    const candidates = pythonGlossary.flatMap(entry => {
      entry.pattern.lastIndex = 0;
      return [...text.matchAll(entry.pattern)].map(match => ({ start: match.index!, end: match.index! + match[0].length, entry }));
    }).sort ( (a, b) => a.start - b.start || b.end - a.end );
    const parts: GlossaryPart[] = [];
    let cursor = 0;
    let marked = 0;
    for (const candidate of candidates) {
      if (marked >= 2) break;
      if (candidate.start < cursor || seen.has(candidate.entry.term)) continue;
      if (candidate.start > cursor) parts.push({ text: text.slice(cursor, candidate.start) });
      parts.push({ text: text.slice(candidate.start, candidate.end), term: candidate.entry.term, definition: candidate.entry.definition });
      seen.add(candidate.entry.term);
      marked++;
      cursor = candidate.end;
    }
    if (cursor < text.length) parts.push({ text: text.slice(cursor) });
    return parts;
  });
}
