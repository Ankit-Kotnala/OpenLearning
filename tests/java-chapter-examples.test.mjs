import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadLibrary } from '../scripts/library-data.mjs';

const javaAvailable = spawnSync('javac', ['-version'], { encoding: 'utf8' }).status === 0
  && spawnSync('java', ['-version'], { encoding: 'utf8' }).status === 0;

test('Java chapter examples compile and produce their documented output', { skip: !javaAvailable && 'JDK is not installed' }, async () => {
  const { drafts } = await loadLibrary();
  const examples = drafts.filter(item => item.courseId === 'java')
    .flatMap(chapter => chapter.sections
      .filter(section => section.code?.label?.endsWith('.java') && typeof section.code.output === 'string')
      .map(section => ({ id: chapter.id, example: section.code })));
  assert.ok(examples.length >= 2, 'Expected executable Java chapter examples');
  for (const { id, example } of examples) {
    const directory = mkdtempSync(join(tmpdir(), 'openlearning-java-'));
    try {
      writeFileSync(join(directory, example.label), example.source);
      const compiled = spawnSync('javac', [example.label], { cwd: directory, encoding: 'utf8' });
      assert.equal(compiled.status, 0, `${id}: ${compiled.stderr}`);
      const result = spawnSync('java', [example.label.slice(0, -5)], { cwd: directory, encoding: 'utf8' });
      assert.equal(result.status, 0, `${id}: ${result.stderr}`);
      assert.equal(result.stdout.replace(/\r\n/g, '\n').trimEnd(), example.output.trimEnd(), id);
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  }
});
