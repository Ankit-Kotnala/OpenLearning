import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const program = join(root, 'public/examples/aws/estimate-cost.py');
const run = path => spawnSync('python3', [program, path], { encoding: 'utf8' });
const header = 'item,quantity,unit_price\n';

test('offline AWS worksheet runs the published sample and rejects invalid assumptions', async () => {
  const temp = await mkdtemp(join(tmpdir(), 'ol-aws-estimate-'));
  try {
    const learning = await readFile(join(root, 'src/data/learning.ts'), 'utf8');
    const sample = learning.match(/label: "assumptions\.csv", source: "((?:[^"\\]|\\.)*)", output: "((?:[^"\\]|\\.)*)"/);
    assert.ok(sample, 'project publishes a sample and expected output');
    const path = join(temp, 'assumptions.csv');
    await writeFile(path, JSON.parse(`"${sample[1]}"`));
    const sampleResult = run(path);
    assert.equal(sampleResult.status, 0, sampleResult.stderr);
    assert.equal(sampleResult.stdout.trim(), JSON.parse(`"${sample[2]}"`));

    await writeFile(path, header + 'one,1,0.005\ntwo,1,0.005\n');
    const decimal = run(path);
    assert.equal(decimal.status, 0, decimal.stderr);
    assert.match(decimal.stdout, /Illustrative total: 0\.01/);
    const invalid = [
      ['missing columns', 'item,quantity\none,1\n', /must include/],
      ['duplicate columns', 'item,quantity,unit_price,item\n', /unique/],
      ['no data', header, /no assumptions/],
      ['empty item', header + ',1,2\n', /item is required/],
      ['duplicate item', header + 'one,1,2\nONE,2,3\n', /duplicate item/],
      ['nonnumeric', header + 'one,abc,1\n', /must be numbers/],
      ['negative', header + 'one,-1,2\n', /non-negative/],
      ['infinite', header + 'one,1,Infinity\n', /finite/],
      ['NaN', header + 'one,NaN,1\n', /finite/],
      ['extra field', header + 'one,1,2,extra\n', /too many fields/],
      ['malformed CSV', header + 'one,"1,2\n', /unexpected end of data/],
    ];
    for (const [label, content, message] of invalid) {
      await writeFile(path, content);
      const result = run(path);
      assert.equal(result.status, 1, label);
      assert.match(result.stderr, message, label);
      assert.equal(result.stdout, '', `${label} must not produce a partial estimate`);
    }
    const missing = run(join(temp, 'missing.csv'));
    assert.equal(missing.status, 1);
    assert.equal(missing.stdout, '');
    assert.match(missing.stderr, /Cannot estimate/);
  } finally { await rm(temp, { recursive: true, force: true }); }
});
