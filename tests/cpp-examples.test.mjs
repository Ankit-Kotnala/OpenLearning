import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const compiler = process.env.CXX || 'c++';
const available = spawnSync(compiler, ['--version'], { encoding: 'utf8' }).status === 0;
const compile = (source, executable) => spawnSync(compiler, ['-std=c++17', '-Wall', '-Wextra', '-Wpedantic', '-Werror', '-pthread', source, '-o', executable], { encoding: 'utf8', timeout: 30000 });

test('C++ topic examples compile and produce their documented output', { skip: !available && 'C++ compiler is not installed', timeout: 120000 }, async () => {
  const tmp = await mkdtemp(join(tmpdir(), 'ol-cpp-examples-'));
  try {
    const library = JSON.parse(await readFile(join(root, 'content-library/lesson-drafts.json'), 'utf8'));
    const examples = library.lessons.filter(item => item.courseId === 'cpp').flatMap(item => item.sections.flatMap(section => section.code?.output !== undefined ? [{ id: item.id, ...section.code }] : []));
    const guidedSource = await readFile(join(root, 'src/content/lessons/cpp-course-first-program.ts'), 'utf8');
    const guidedJson = guidedSource.match(/const lesson: Lesson = (\{[\s\S]*\});\n\nexport default lesson;/)?.[1];
    assert.ok(guidedJson);
    const guided = JSON.parse(guidedJson);
    examples.push(...guided.sections.flatMap(section => section.code?.output !== undefined ? [{ id: guided.slug, ...section.code }] : []));
    assert.ok(examples.length >= 12, 'C++ needs a substantial set of executable examples');
    for (const [index, example] of examples.entries()) {
      const source = join(tmp, `example-${index}.cpp`), executable = join(tmp, `example-${index}`);
      await writeFile(source, example.source);
      const build = compile(source, executable);
      assert.equal(build.status, 0, `${example.id}: ${build.stderr}`);
      const result = spawnSync(executable, [], { encoding: 'utf8', timeout: 5000 });
      assert.equal(result.status, 0, `${example.id}: ${result.stderr}`);
      assert.equal(result.stdout.trimEnd(), example.output, example.id);
    }
  } finally { await rm(tmp, { recursive: true, force: true }); }
});

test('C++ text index handles the sample, edge cases and missing files', { skip: !available && 'C++ compiler is not installed', timeout: 30000 }, async () => {
  const tmp = await mkdtemp(join(tmpdir(), 'ol-cpp-project-'));
  try {
    const executable = join(tmp, 'text-index'), source = join(root, 'public/examples/cpp/text-index.cpp');
    const build = compile(source, executable);
    assert.equal(build.status, 0, build.stderr);
    const input = join(tmp, 'input.txt');
    const run = args => spawnSync(executable, args, { encoding: 'utf8', timeout: 5000 });
    const learning = await readFile(join(root, 'src/data/learning.ts'), 'utf8');
    const sample = learning.match(/label: "sample.txt", source: "((?:[^"\\]|\\.)*)", output: "((?:[^"\\]|\\.)*)"/);
    assert.ok(sample, 'project publishes sample input and output');
    await writeFile(input, JSON.parse(`"${sample[1]}"`));
    assert.equal(run([input]).stdout.trimEnd(), JSON.parse(`"${sample[2]}"`));
    await writeFile(input, 'YES yes 42\nlast');
    assert.equal(run([input]).stdout, '42: 1\nlast: 1\nyes: 2\n');
    await writeFile(input, '...\n');
    assert.equal(run([input]).stdout, 'No words found.\n');
    await writeFile(input, '');
    assert.equal(run([input]).stdout, 'No words found.\n');
    const missing = run([join(tmp, 'missing.txt')]);
    assert.equal(missing.status, 1);
    assert.match(missing.stderr, /Cannot open input file/);
    assert.equal(missing.stdout, '');
    const noArgs = run([]);
    assert.equal(noArgs.status, 2);
    assert.match(noArgs.stderr, /Usage/);
    assert.equal(noArgs.stdout, '');
  } finally { await rm(tmp, { recursive: true, force: true }); }
});
