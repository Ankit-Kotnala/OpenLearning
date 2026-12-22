import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const program = join(root, 'public/examples/ai/evaluate-answers.py');
const run = path => spawnSync('python3', [program, path], { encoding: 'utf8' });
const header = 'case_id,category,expected,observed\n';

test('offline AI evaluation runs the published sample and handles invalid inputs', async () => {
  const temp = await mkdtemp(join(tmpdir(), 'ol-ai-evaluation-'));
  try {
    const learning = await readFile(join(root, 'src/data/learning.ts'), 'utf8');
    const sample = learning.match(/label: "ai-evaluation\.csv", source: "((?:[^"\\]|\\.)*)", output: "((?:[^"\\]|\\.)*)"/);
    assert.ok(sample, 'the project publishes a sample and expected output');
    const sampleSource = JSON.parse(`"${sample[1]}"`);
    const sampleOutput = JSON.parse(`"${sample[2]}"`);
    const path = join(temp, 'cases.csv');
    await writeFile(path, sampleSource);
    const actual = run(path);
    assert.equal(actual.status, 0, actual.stderr);
    assert.equal(actual.stdout.trim(), sampleOutput);

    await writeFile(path, header + 'a,answerable,supported,supported\nb,missing,abstain,abstain\n');
    const allMatch = run(path);
    assert.equal(allMatch.status, 0, allMatch.stderr);
    assert.match(allMatch.stdout, /Agreement: 100\.0%/);
    assert.match(allMatch.stdout, /answerable: 1\/1/);
    assert.match(allMatch.stdout, /missing: 1\/1/);

    const invalid = [
      ['missing columns', 'case_id,expected\n1,supported\n', /must include/],
      ['duplicate columns', 'case_id,category,expected,observed,observed\n', /unique/],
      ['no data', header, /no cases/],
      ['empty ID', header + ',answerable,supported,supported\n', /required/],
      ['duplicate ID', header + '1,a,supported,supported\n1,b,abstain,abstain\n', /duplicate case_id/],
      ['invalid label', header + '1,a,supported,approved\n', /labels must be/],
      ['extra fields', header + '1,a,supported,supported,extra\n', /too many fields/],
      ['malformed CSV', header + '1,a,"supported,supported\n', /unexpected end of data/],
    ];
    for (const [label, content, message] of invalid) {
      await writeFile(path, content);
      const result = run(path);
      assert.equal(result.status, 1, label);
      assert.match(result.stderr, message, label);
      assert.equal(result.stdout, '', `${label} should not return a partial report`);
    }
    const missing = run(join(temp, 'missing.csv'));
    assert.equal(missing.status, 1);
    assert.match(missing.stderr, /Cannot evaluate/);
    assert.equal(missing.stdout, '');
  } finally { await rm(temp, { recursive: true, force: true }); }
});


test('the first-model lesson runs the same code it publishes and matches its stated results', async () => {
  const lessonSource = await readFile(join(root, 'src/content/lessons/ai-build-first-model.ts'), 'utf8');
  const match = lessonSource.match(/const lesson: Lesson = (\{[\s\S]*\});\n\nexport default lesson;/);
  assert.ok(match, 'lesson data is present');
  const lesson = JSON.parse(match[1]);
  const example = lesson.sections.find(section => section.code)?.code;
  assert.ok(example, 'lesson includes an executable code example');
  const programPath = join(root, 'public/examples/ai/first-classifier.py');
  const programSource = await readFile(programPath, 'utf8');
  assert.equal(programSource.trimEnd(), example.source, 'downloaded and displayed programs agree');
  const result = spawnSync('python3', [programPath], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout.trim(), example.output);
});
