import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const javaAvailable = spawnSync('javac', ['-version'], { encoding: 'utf8' }).status === 0
  && spawnSync('java', ['-version'], { encoding: 'utf8' }).status === 0;

test('Java library project runs its published sample and handles invalid state transitions', { skip: !javaAvailable && 'JDK is not installed' }, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'ol-java-project-'));
  try {
    const source = join(root, 'public/examples/java/LibraryTracker.java');
    const compiled = spawnSync('javac', ['-d', dir, source], { encoding: 'utf8' });
    assert.equal(compiled.status, 0, compiled.stderr);
    const run = input => spawnSync('java', ['-cp', dir, 'LibraryTracker'], { input, encoding: 'utf8', timeout: 5000 });
    const learning = await readFile(join(root, 'src/data/learning.ts'), 'utf8');
    const sample = learning.match(/label: "Commands to try", source: "((?:[^"\\]|\\.)*)", output: "((?:[^"\\]|\\.)*)"/);
    assert.ok(sample, 'project has a published sample and output');
    const sampleResult = run(JSON.parse(`"${sample[1]}"`) + '\n');
    assert.equal(sampleResult.status, 0, sampleResult.stderr);
    assert.equal(sampleResult.stdout.trim(), JSON.parse(`"${sample[2]}"`));
    const result = run('list\nadd\n\nUntitled\nadd\nB1\nClean Code\nadd\nb1\nDuplicate\nborrow\nunknown\nborrow\nb1\nborrow\nB1\nfind\nCODE\nreturn\nb1\nreturn\nB1\nfind\n\ninvalid\nquit\n');
    assert.equal(result.status, 0, result.stderr);
    for (const text of ['No items found.', 'ID and title are required.', 'That ID already exists.', 'Item not found.', 'Item is already borrowed.', 'B1 - Clean Code [borrowed]', 'Item is already available.', 'Enter a search term.', 'Choose add, list, find, borrow, return, or quit.', 'Goodbye.']) {
      assert.ok(result.stdout.includes(text), text);
    }
    assert.equal(run('add\nB1\n').status, 0, 'end-of-input inside a command exits cleanly');
    assert.equal(run('').status, 0, 'end-of-input at the menu exits cleanly');
  } finally { await rm(dir, { recursive: true, force: true }); }
});
