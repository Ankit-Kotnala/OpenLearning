import test from 'node:test';
import assert from 'node:assert/strict';
import { loadLibrary } from '../scripts/library-data.mjs';

test('each planned Java topic has an authored chapter, exercise, and references', async () => {
  const { curriculum, drafts } = await loadLibrary();
  const course = curriculum.find(item => item.id === 'java');
  assert.ok(course);
  const plans = course.modules.flatMap(module => module.lessons);
  assert.ok(plans.length >= 31);
  for (const plan of plans) {
    const chapter = drafts.find(item => item.courseId === 'java' && item.id === plan.id);
    assert.ok(chapter, `Missing chapter for ${plan.id}`);
    assert.ok(chapter.sections.length >= 3, `${plan.id} needs explanatory sections`);
    assert.ok(chapter.exercise?.prompt && chapter.exercise?.solution, `${plan.id} needs a worked exercise`);
    assert.ok(chapter.references?.length, `${plan.id} needs references`);
  }
});
