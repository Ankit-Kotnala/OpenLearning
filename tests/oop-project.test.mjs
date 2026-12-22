import test from 'node:test';
import assert from 'node:assert/strict';
import { copyFile, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

test('lending model runs the published example and preserves its state rules', async () => {
  const temp = await mkdtemp(join(tmpdir(), 'ol-oop-'));
  try {
    const source = await readFile(join(root, 'src/data/learning.ts'), 'utf8');
    const sample = source.match(/label: "Try the lending model", source: "((?:[^"\\]|\\.)*)", output: "((?:[^"\\]|\\.)*)"/);
    assert.ok(sample, 'project includes an executable sample and expected output');
    await copyFile(join(root, 'public/examples/oop/lending.py'), join(temp, 'lending.py'));
    await writeFile(join(temp, 'example.py'), JSON.parse(`"${sample[1]}"`));
    const example = spawnSync('python3', [join(temp, 'example.py')], { encoding: 'utf8' });
    assert.equal(example.status, 0, example.stderr);
    assert.equal(example.stdout.trim(), JSON.parse(`"${sample[2]}"`));
    const cases = spawnSync('python3', ['tests/oop_lending_test.py'], { cwd: root, encoding: 'utf8' });
    assert.equal(cases.status, 0, cases.stderr);
  } finally { await rm(temp, { recursive: true, force: true }); }
});
