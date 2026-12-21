import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadLibrary } from '../scripts/library-data.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));

test('Java course, lessons, project and practice are reachable in the generated site', { timeout: 120000 }, async () => {
  const out = await mkdtemp(join(tmpdir(), 'openlearning-java-build-'));
  try {
    const env = { ...process.env };
    delete env.OPENLEARNING_PRIVATE_RELEASE;
    delete env.OPENLEARNING_REQUIRE_PRIVATE_RELEASE;
    delete env.WORKERS_CI;
    const build = spawnSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build', '--outDir', out], { cwd: root, env, encoding: 'utf8', timeout: 90000, maxBuffer: 4 * 1024 * 1024 });
    assert.equal(build.status, 0, (build.stderr || build.stdout).slice(-4000));
    const readPage = path => readFile(join(out, path), 'utf8');
    const index = await readPage('paths/index.html');
    assert.match(index, /href="\/paths\/java-programming-foundations\/"/);
    const course = await readPage('paths/java-programming-foundations/index.html');
    const { curriculum } = await loadLibrary();
    const java = curriculum.find(item => item.id === 'java');
    const ids = java.modules.flatMap(module => module.lessons.map(lesson => lesson.id));
    for (const id of ids) {
      assert.ok(course.includes(`/learn/${id}/`), `course must link ${id}`);
      const lesson = await readPage(`learn/${id}/index.html`);
      assert.ok(lesson.includes('java-programming-foundations'), id);
      assert.ok(lesson.includes(`/topics/java/${id}/`), `standalone topic link for ${id}`);
      assert.ok(lesson.includes(`/practice/?subject=java`), `Java practice link for ${id}`);
    }
    assert.match(course, /\/projects\/java-library-tracker\//);
    assert.match(await readPage('projects/java-library-tracker/index.html'), /library tracker/i);
    assert.match(await readPage('topics/java/index.html'), /\/paths\/java-programming-foundations\//);
    assert.match(await readPage('practice/index.html'), /Java/);
  } finally {
    await rm(out, { recursive: true, force: true });
  }
});
