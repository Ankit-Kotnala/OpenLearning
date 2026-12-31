import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { loadLibrary } from '../scripts/library-data.mjs';

const javaAvailable = spawnSync('javac', ['-version']).status === 0
  && spawnSync('java', ['-version']).status === 0;
const options = { skip: !javaAvailable && 'JDK is not installed' };

function workspace(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'openlearning-java-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  return {
    write(label, source) {
      assert.match(label, /^(?:[\w.]+\/)*[\w-]+\.java$/);
      assert.ok(!label.includes('..'));
      const path = join(cwd, label);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, source);
    },
    run(command, args, id) {
      const result = spawnSync(command, args, { cwd, encoding: 'utf8', timeout: 15000 });
      assert.equal(result.status, 0, `${id}: ${command} ${args.join(' ')}\n${result.error ?? result.stderr}`);
      return result.stdout.replace(/\r\n/g, '\n').trimEnd();
    },
  };
}

test('Java topic examples, guided programs and practice solutions produce the published output', options, async t => {
  const { drafts } = await loadLibrary();
  const chapters = drafts.filter(item => item.courseId === 'java');
  // Shared sections already occur in the topic. Only add new sections from the course.
  const lessons = chapters.map(({ id, sections, course }) => ({
    slug: id, sections: [...sections, ...course.sections.filter(s => typeof s !== 'string')], exercise: course.exercise,
  }));
  const folder = new URL('../src/content/lessons/', import.meta.url);
  for (const file of readdirSync(folder).filter(name => /^java-.*\.ts$/.test(name))) {
    lessons.push((await import(new URL(file, folder))).default);
  }

  const { write, run } = workspace(t);
  let total = 0;
  for (const { slug, sections, exercise } of lessons) {
    const programs = sections.map(s => s.code).filter(code => code?.language === 'java' && code.output !== undefined);
    programs.push({ label: 'Practice.java', source: exercise.solution, output: exercise.output });
    for (const { label, source, output } of programs) {
      assert.equal(typeof output, 'string', slug);
      write(label, source);
      // Single-file mode compiles a fresh program even when lessons reuse Practice.java.
      const actual = run('java', ['-Dfile.encoding=UTF-8', '--source', '17', label], slug);
      assert.equal(actual, output.trimEnd(), `${slug} / ${label}`);
      total++;
    }
  }
  t.diagnostic(`Verified ${total} Java programs across ${lessons.length} lessons`);
});

test('Java packages, executable JAR and named modules work from the displayed file tree', options, async t => {
  const { drafts } = await loadLibrary();
  for (const id of ['java-packages-and-project-structure', 'java-modules-and-annotations']) {
    const { write, run } = workspace(t);
    const { sections } = drafts.find(item => item.id === id).course;
    const sources = sections.map(s => s.code).filter(code => code?.label.startsWith('src/'));
    for (const { label, source } of sources) write(label, source);
    if (id === 'java-packages-and-project-structure') {
      run('javac', ['--release', '17', '-d', 'out', ...sources.map(s => s.label)], id);
      assert.equal(run('java', ['-cp', 'out', 'library.app.Main'], id), 'River');
      run('jar', ['--create', '--file', 'books.jar', '--main-class', 'library.app.Main', '-C', 'out', '.'], id);
      assert.equal(run('java', ['-jar', 'books.jar'], id), 'River');
    } else {
      run('javac', ['-d', 'out', '--module-source-path', 'src', '-m', 'books.core,books.app'], id);
      assert.equal(run('java', ['--module-path', 'out', '-m', 'books.app/library.app.Main'], id), 'River');
    }
  }
});
