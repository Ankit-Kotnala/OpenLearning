import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

const lessonsDir = new URL('../src/content/lessons/', import.meta.url);
const pythonAvailable = spawnSync('python3', ['--version'], { encoding: 'utf8' }).status === 0;
const exerciseOutputs = {
  'python-sets-basics': "['blue', 'red']",
  'python-classes-basics': 'The River',
  'python-reading-csv': '20',
  'python-reading-json': '15',
  'python-unit-testing': 'Check passed',
  'python-command-line-arguments': 'reading.csv',
};

test('beginner Python lesson examples run with the stated input and file context', { skip: !pythonAvailable && 'Python 3 is not installed' }, async () => {
  const directory = await mkdtemp(join(tmpdir(), 'openlearning-python-lessons-'));
  let examples = 0;
  try {
    for (const file of (await readdir(lessonsDir)).filter(name => /^python-.*\.ts$/.test(name))) {
      const source = await readFile(new URL(file, lessonsDir), 'utf8');
      // Lesson modules contain only data; strip TypeScript's type-only import.
      const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
      const exports = {};
      vm.runInNewContext(js, { exports }, { timeout: 1000 });
      const lesson = exports.default;
      for (const section of lesson.sections) {
        const example = section.code;
        if (!example || example.language !== 'python') continue;
        examples++;
        const notes = join(directory, 'notes.txt');
        await rm(notes, { force: true });
        if (file === 'python-files.ts' && example.label !== 'Missing file') {
          await writeFile(notes, 'A first note\nAnother note\n');
        }
        const result = spawnSync('python3', ['-c', example.source], { cwd: directory, input: '5\n', encoding: 'utf8', timeout: 5000 });
        assert.equal(result.status, 0, `${lesson.slug}: ${example.label}\n${result.stderr}`);
        if (example.output !== undefined) {
          assert.equal(result.stdout.trimEnd(), example.output.trimEnd(), `${lesson.slug}: ${example.label}`);
        }
        if (example.label === 'Missing file') assert.match(result.stdout, /Create notes\.txt/);
        if (lesson.slug === 'python-unit-testing' && example.label === 'A repeatable test') {
          assert.match(result.stderr, /Ran 2 tests/);
          assert.match(result.stderr, /\bOK\b/);
        }
      }
      if (lesson.exercise?.output !== undefined || Object.hasOwn(exerciseOutputs, lesson.slug)) {
        if (lesson.slug === 'python-setup-and-running') await writeFile(join(directory, 'report.py'), '');

        const result = spawnSync('python3', ['-c', lesson.exercise.solution], { cwd: directory, encoding: 'utf8', timeout: 5000 });
        assert.equal(result.status, 0, `${lesson.slug} exercise: ${result.stderr}`);
        assert.equal(result.stdout.trimEnd(), lesson.exercise.output ?? exerciseOutputs[lesson.slug], `${lesson.slug} exercise`);
      }
    }
    assert.ok(examples >= 30, 'keep the worked beginner examples executable');
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
