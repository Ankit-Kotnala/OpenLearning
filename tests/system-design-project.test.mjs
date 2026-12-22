import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const program = join(root, 'public/examples/system-design/capacity-plan.py');
const run = path => spawnSync('python3', [program, path], { encoding: 'utf8' });
const header = 'scenario,throughput_per_second,mean_latency_ms\n';

test('offline capacity worksheet runs the published sample and rejects invalid scenarios', async () => {
  const temp = await mkdtemp(join(tmpdir(), 'ol-system-design-'));
  try {
    const learning = await readFile(join(root, 'src/data/learning.ts'), 'utf8');
    const sample = learning.match(/label: "traffic\.csv", source: "((?:[^"\\]|\\.)*)", output: "((?:[^"\\]|\\.)*)"/);
    assert.ok(sample, 'project publishes a sample and expected output');
    const path = join(temp, 'traffic.csv');
    await writeFile(path, JSON.parse(`"${sample[1]}"`));
    const result = run(path);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout.trim(), JSON.parse(`"${sample[2]}"`));
    await writeFile(path, header + 'zero,0,200\nround,1,5\n');
    const zero = run(path);
    assert.equal(zero.status, 0, zero.stderr);
    assert.equal(zero.stdout, 'zero: 0.00 average in flight\nround: 0.01 average in flight\n');
    const invalid = [
      ['missing columns', 'scenario,mean_latency_ms\none,1\n', /must include/],
      ['duplicate columns', 'scenario,throughput_per_second,mean_latency_ms,scenario\n', /unique/],
      ['empty data', header, /no scenarios/],
      ['empty name', header + ',1,2\n', /scenario is required/],
      ['duplicate name', header + 'one,1,2\nONE,2,3\n', /duplicate scenario/],
      ['nonnumeric', header + 'one,abc,1\n', /must be numbers/],
      ['negative', header + 'one,-1,2\n', /non-negative/],
      ['infinite', header + 'one,1,Infinity\n', /finite/],
      ['NaN', header + 'one,NaN,1\n', /finite/],
      ['extra field', header + 'one,1,2,extra\n', /too many fields/],
      ['malformed CSV', header + 'one,"1,2\n', /unexpected end of data/],
    ];
    for (const [label, content, message] of invalid) {
      await writeFile(path, content);
      const failure = run(path);
      assert.equal(failure.status, 1, label);
      assert.match(failure.stderr, message, label);
      assert.equal(failure.stdout, '', `${label} must not produce a partial result`);
    }
    const missing = run(join(temp, 'missing.csv'));
    assert.equal(missing.status, 1);
    assert.equal(missing.stdout, '');
    assert.match(missing.stderr, /Cannot calculate/);
  } finally { await rm(temp, { recursive: true, force: true }); }
});
