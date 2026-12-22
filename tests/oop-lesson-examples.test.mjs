import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

test('object-oriented design examples run with their documented output', async () => {
  const lessons = join(root, 'src/content/lessons');
  const temp = await mkdtemp(join(tmpdir(), 'ol-oop-lessons-'));
  let count = 0;
  try {
    for (const file of (await readdir(lessons)).filter(name => name.startsWith('oop-course-') && name.endsWith('.ts'))) {
      const content = await readFile(join(lessons, file), 'utf8');
      const match = content.match(/const lesson: Lesson = ([\s\S]+);\n\nexport default lesson;/);
      assert.ok(match, file);
      const lesson = JSON.parse(match[1]);
      for (const section of lesson.sections) {
        if (!section.code) continue;
        assert.equal(section.code.language, 'python');
        const path = join(temp, `example-${count++}.py`);
        await writeFile(path, section.code.source);
        const run = spawnSync('python3', [path], { encoding: 'utf8' });
        assert.equal(run.status, 0, `${file}: ${run.stderr}`);
        assert.equal(run.stdout.trim(), section.code.output, file);
      }
    }
    assert.equal(count, 7, 'all published examples were executed');
  } finally { await rm(temp, { recursive: true, force: true }); }
});
