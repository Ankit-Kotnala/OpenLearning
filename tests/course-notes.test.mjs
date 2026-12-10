import test from 'node:test';
import assert from 'node:assert/strict';
import { loadLibrary, validateNoteBlocks } from '../scripts/library-data.mjs';

test('note blocks accept meaningful lists and callouts and reject malformed content', () => {
  assert.doesNotThrow(() => validateNoteBlocks([{ type: 'steps', items: ['First', 'Second'] }, { type: 'interview', title: 'Question', text: 'Explain your reasoning.' }]));
  for (const value of [null, {}, [{ type: 'steps', items: [] }], [{ type: 'bullets', items: [' '] }], [{ type: 'interview', title: '', text: 'Answer' }], [{ type: 'unknown', title: 'A', text: 'B' }]]) {
    assert.throws(() => validateNoteBlocks(value));
  }
});

test('Python course notes cover every expanded lesson and the pilot has checked output', async () => {
  const library = await loadLibrary();
  const python = library.drafts.filter(chapter => chapter.courseId === 'python');
  assert.ok(python.length > 0);
  for (const chapter of python) assert.ok(chapter.recap?.length, `${chapter.id} needs revision notes`);
  const pilot = python.find(chapter => chapter.id === 'python-names-values-and-types');
  assert.ok(pilot.sections.some(section => section.notes?.some(note => note.type === 'steps')));
  assert.ok(pilot.sections.some(section => section.notes?.some(note => note.type === 'interview')));
  assert.equal(pilot.sections.find(section => section.code)?.code.output, '15 int\n15 str');
});
