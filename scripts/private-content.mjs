import { lstatSync, readFileSync } from 'node:fs';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// Only this reviewed release file is read. Drafts and repository metadata never
// enter the build. Published content is intentionally readable on the site.
const emptyRelease = () => ({ topics: [], lessons: [], courses: [], projects: [], questions: [], guides: [] });
const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const assert = (condition, message) => { if (!condition) throw new Error(`Private release: ${message}`); };
const text = (value, label) => {
  assert(typeof value === 'string' && value.trim().length > 0 && value.length <= 30000, `${label} must be nonempty text`);
  return value;
};
const id = (value, label) => { assert(typeof value === 'string' && idPattern.test(value), `${label} must be a lowercase hyphenated ID`); return value; };
const list = (value, label, min = 1) => { assert(Array.isArray(value) && value.length >= min && value.length <= 200, `${label} must be a list`); return value; };
const strings = (value, label, min = 1) => list(value, label, min).map(item => text(item, label));
const allowed = (value, keys, label) => {
  assert(value && typeof value === 'object' && !Array.isArray(value), `${label} must be an object`);
  assert(Object.keys(value).every(key => keys.includes(key)), `${label} has an unsupported field`);
};
const references = (value, label, min = 0) => list(value, label, min).map(reference => {
  allowed(reference, ['label', 'url'], label);
  const labelText = text(reference.label, `${label} label`);
  let parsed;
  try { parsed = new URL(reference.url); } catch { throw new Error(`Private release: ${label} must use an HTTPS URL`); }
  assert(parsed.protocol === 'https:' && !parsed.username && !parsed.password, `${label} must use an HTTPS URL`);
  return { label: labelText, url: parsed.href };
});
const code = (value, label, requireLabel = false) => {
  allowed(value, ['language', 'label', 'source', 'output'], label);
  return {
    language: text(value.language, `${label} language`),
    ...(value.label === undefined && !requireLabel ? {} : { label: text(value.label, `${label} label`) }),
    source: text(value.source, `${label} source`),
    ...(value.output === undefined ? {} : { output: text(value.output, `${label} output`) }),
  };
};
const notes = (value, label) => list(value, label, 0).map(note => {
  allowed(note, ['type', 'items', 'title', 'text'], label);
  if (note.type === 'steps' || note.type === 'bullets') {
    allowed(note, ['type', 'items'], label);
    return { type: note.type, items: strings(note.items, `${label} items`) };
  }
  assert(['note', 'tip', 'mistake', 'interview'].includes(note.type), `${label} has an invalid type`);
  allowed(note, ['type', 'title', 'text'], label);
  return { type: note.type, title: text(note.title, `${label} title`), text: text(note.text, `${label} text`) };
});
const publication = (value, label) => {
  allowed(value, ['approved', 'rightsCleared', 'rightsNotice', 'reviewedBy'], `${label} publication`);
  assert(value.approved === true && value.rightsCleared === true, `${label} must be approved and rights-cleared`);
  text(value.reviewedBy, `${label} reviewer`);
  // Reviewer identity and approval records stay in the private release.
  return { source: 'private', rightsNotice: text(value.rightsNotice, `${label} rights notice`) };
};
const contributors = (value, label) => list(value, label, 0).map(person => {
  allowed(person, ['name', 'github'], label);
  const name = text(person.name, `${label} name`);
  const github = text(person.github, `${label} GitHub handle`).replace(/^@/, '');
  assert(/^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(github) && !github.includes('--'), `${label} has an invalid GitHub handle`);
  return { name, github };
});

export function validatePrivateRelease(raw, curriculum, publicTopics) {
  allowed(raw, ['schemaVersion', 'releaseId', 'topics', 'lessons', 'courses', 'projects', 'questions', 'guides'], 'release');
  assert(raw.schemaVersion === 1, 'unsupported schema version');
  id(raw.releaseId, 'release ID');
  const knownDomains = new Map(curriculum.map(domain => [domain.id, domain]));
  const usedTopics = new Set(publicTopics.map(topic => topic.id));
  const topics = list(raw.topics, 'topics', 0).map((topic, index) => {
    const label = `topic ${index + 1}`;
    allowed(topic, ['id', 'courseId', 'title', 'summary', 'objectives', 'sections', 'recap', 'exercise', 'references', 'publication', 'contributors'], label);
    const topicId = id(topic.id, `${label} ID`);
    assert(!usedTopics.has(topicId), `${label} duplicates an existing topic ID`);
    usedTopics.add(topicId);
    const courseId = id(topic.courseId, `${label} subject`);
    const domain = knownDomains.get(courseId);
    assert(domain, `${label} must belong to an existing subject`);
    const sections = list(topic.sections, `${label} sections`, 2).map(section => {
      allowed(section, ['heading', 'paragraphs', 'notes', 'code'], `${label} section`);
      return { heading: text(section.heading, `${label} heading`), paragraphs: strings(section.paragraphs, `${label} paragraphs`), ...(section.notes === undefined ? {} : { notes: notes(section.notes, label) }), ...(section.code === undefined ? {} : { code: code(section.code, label) }) };
    });
    allowed(topic.exercise, ['prompt', 'solution'], `${label} exercise`);
    return {
      id: topicId, courseId, title: text(topic.title, `${label} title`), summary: text(topic.summary, `${label} summary`),
      objectives: strings(topic.objectives, `${label} objectives`), sections,
      ...(topic.recap === undefined ? {} : { recap: strings(topic.recap, `${label} recap`) }),
      exercise: { prompt: text(topic.exercise.prompt, `${label} prompt`), solution: text(topic.exercise.solution, `${label} solution`) },
      references: references(topic.references, `${label} references`, 1), status: 'draft',
      publication: publication(topic.publication, label), contributors: contributors(topic.contributors ?? [], label),
    };
  });
  const lessonIds = new Set();
  const lessons = list(raw.lessons, 'lessons', 0).map((lesson, index) => {
    const label = `lesson ${index + 1}`;
    allowed(lesson, ['slug', 'pathSlug', 'title', 'duration', 'summary', 'objectives', 'prerequisite', 'sections', 'recap', 'code', 'check', 'exercise', 'sources', 'contributors', 'lastReviewed', 'publication'], label);
    const slug = id(lesson.slug, `${label} slug`);
    assert(!lessonIds.has(slug), `${label} duplicates a lesson slug`); lessonIds.add(slug);
    const sections = list(lesson.sections, `${label} sections`).map(section => {
      allowed(section, ['heading', 'body', 'notes', 'code'], `${label} section`);
      const body = Array.isArray(section.body) ? strings(section.body, `${label} body`) : text(section.body, `${label} body`);
      return { heading: text(section.heading, `${label} heading`), body, ...(section.notes === undefined ? {} : { notes: notes(section.notes, label) }), ...(section.code === undefined ? {} : { code: code(section.code, label, true) }) };
    });
    let check;
    if (lesson.check !== undefined) {
      allowed(lesson.check, ['question', 'options', 'answer', 'feedback'], `${label} check`);
      const options = strings(lesson.check.options, `${label} options`, 2);
      assert(Number.isInteger(lesson.check.answer) && lesson.check.answer >= 0 && lesson.check.answer < options.length, `${label} has an invalid answer`);
      check = { question: text(lesson.check.question, `${label} question`), options, answer: lesson.check.answer, feedback: text(lesson.check.feedback, `${label} feedback`) };
    }
    let exercise;
    if (lesson.exercise !== undefined) {
      allowed(lesson.exercise, ['prompt', 'hints', 'solution'], `${label} exercise`);
      exercise = { prompt: text(lesson.exercise.prompt, `${label} prompt`), hints: strings(lesson.exercise.hints, `${label} hints`, 0), solution: text(lesson.exercise.solution, `${label} solution`) };
    }
    return {
      slug, pathSlug: id(lesson.pathSlug, `${label} course`), title: text(lesson.title, `${label} title`), duration: text(lesson.duration, `${label} duration`), summary: text(lesson.summary, `${label} summary`), sections,
      ...(lesson.objectives === undefined ? {} : { objectives: strings(lesson.objectives, `${label} objectives`) }),
      ...(lesson.prerequisite === undefined ? {} : { prerequisite: text(lesson.prerequisite, `${label} prerequisite`) }),
      ...(lesson.recap === undefined ? {} : { recap: strings(lesson.recap, `${label} recap`) }),
      ...(lesson.code === undefined ? {} : { code: code(lesson.code, label, true) }),
      ...(check ? { check } : {}), ...(exercise ? { exercise } : {}),
      ...(lesson.sources === undefined ? {} : { sources: references(lesson.sources, `${label} sources`) }),
      contributors: contributors(lesson.contributors ?? [], label),
      ...(lesson.lastReviewed === undefined ? {} : { lastReviewed: text(lesson.lastReviewed, `${label} review date`) }),
      publication: publication(lesson.publication, label),
    };
  });
  const level = (value, label) => { assert(['Beginner', 'Intermediate', 'Advanced'].includes(value), `${label} has an invalid level`); return value; };
  const status = (value, label) => { assert(['complete', 'preview', 'curated', 'coming-soon'].includes(value), `${label} has an invalid status`); return value; };
  const courses = list(raw.courses ?? [], 'courses', 0).map((course, index) => {
    const label = `course ${index + 1}`;
    allowed(course, ['slug', 'title', 'eyebrow', 'description', 'level', 'duration', 'category', 'status', 'accent', 'skills', 'outcomes', 'prerequisite', 'projectSlug', 'nextStep', 'subjectIds', 'publication'], label);
    assert(['lime', 'blue', 'violet'].includes(course.accent), `${label} has an invalid accent`);
    const subjectIds = strings(course.subjectIds, `${label} subjects`).map(value => id(value, `${label} subject`));
    assert(subjectIds.every(subject => knownDomains.has(subject)) && new Set(subjectIds).size === subjectIds.length, `${label} needs distinct existing subjects`);
    return { slug: id(course.slug, `${label} slug`), title: text(course.title, `${label} title`), eyebrow: text(course.eyebrow, `${label} eyebrow`), description: text(course.description, `${label} description`), level: level(course.level, label), duration: text(course.duration, `${label} duration`), category: text(course.category, `${label} category`), status: status(course.status, label), accent: course.accent, skills: strings(course.skills, `${label} skills`), outcomes: strings(course.outcomes, `${label} outcomes`), prerequisite: text(course.prerequisite, `${label} prerequisite`), projectSlug: id(course.projectSlug, `${label} project`), nextStep: text(course.nextStep, `${label} next step`), subjectIds, lessonSlugs: [], publication: publication(course.publication, label) };
  });
  const projects = list(raw.projects ?? [], 'projects', 0).map((project, index) => {
    const label = `project ${index + 1}`;
    allowed(project, ['slug', 'pathSlug', 'title', 'status', 'level', 'time', 'description', 'skills', 'requirements', 'reflection', 'publication'], label);
    return { slug: id(project.slug, `${label} slug`), pathSlug: id(project.pathSlug, `${label} course`), title: text(project.title, `${label} title`), status: status(project.status, label), level: level(project.level, label), time: text(project.time, `${label} time`), description: text(project.description, `${label} description`), skills: strings(project.skills, `${label} skills`), requirements: strings(project.requirements, `${label} requirements`), reflection: strings(project.reflection, `${label} reflection`), publication: publication(project.publication, label) };
  });
  const questions = list(raw.questions ?? [], 'questions', 0).map((question, index) => {
    const label = `question ${index + 1}`;
    allowed(question, ['id', 'courseId', 'topic', 'difficulty', 'prompt', 'options', 'answerId', 'explanation', 'references', 'publication'], label);
    const courseId = id(question.courseId, `${label} subject`);
    assert(knownDomains.has(courseId), `${label} needs an existing subject`);
    const options = list(question.options, `${label} options`, 4).map(option => { allowed(option, ['id', 'text'], `${label} option`); return { id: id(option.id, `${label} option ID`), text: text(option.text, `${label} option`) }; });
    assert(options.length === 4 && new Set(options.map(option => option.id)).size === 4 && new Set(options.map(option => option.text)).size === 4, `${label} needs four distinct options`);
    const answerId = id(question.answerId, `${label} answer`);
    assert(options.some(option => option.id === answerId), `${label} has an invalid answer`);
    return { id: id(question.id, `${label} ID`), courseId, topic: text(question.topic, `${label} topic`), difficulty: level(question.difficulty, label), prompt: text(question.prompt, `${label} prompt`), options, answerId, explanation: text(question.explanation, `${label} explanation`), references: references(question.references, `${label} references`, 1), status: 'reviewed-draft', publication: publication(question.publication, label) };
  });
  const guides = list(raw.guides ?? [], 'guides', 0).map((guide, index) => {
    const label = `guide ${index + 1}`;
    allowed(guide, ['id', 'courseId', 'title', 'description', 'sections', 'references', 'contributors', 'publication'], label);
    const guideId = id(guide.id, `${label} ID`);
    const courseId = id(guide.courseId, `${label} subject`);
    assert(knownDomains.has(courseId), `${label} needs an existing subject`);
    const sections = list(guide.sections, `${label} sections`, 2).map(section => {
      allowed(section, ['heading', 'paragraphs', 'notes', 'code'], `${label} section`);
      return { heading: text(section.heading, `${label} heading`), paragraphs: strings(section.paragraphs, `${label} paragraphs`), ...(section.notes === undefined ? {} : { notes: notes(section.notes, label) }), ...(section.code === undefined ? {} : { code: code(section.code, label) }) };
    });
    const published = publication(guide.publication, label);
    return { id: guideId, courseId, title: text(guide.title, `${label} title`), description: text(guide.description, `${label} description`), htmlHref: `/study-guides/${guideId}/`, license: published.rightsNotice, sections, references: references(guide.references, `${label} references`, 1), contributors: contributors(guide.contributors ?? [], label), publication: published };
  });
  for (const [label, entries, key] of [['courses', courses, 'slug'], ['projects', projects, 'slug'], ['questions', questions, 'id'], ['guides', guides, 'id']]) {
    assert(new Set(entries.map(entry => entry[key])).size === entries.length, `duplicate ${label} ID`);
  }
  return { topics, lessons, courses, projects, questions, guides };
}

export function loadPrivateRelease({ env = process.env, curriculum, publicTopics } = {}) {
  const path = env.OPENLEARNING_PRIVATE_RELEASE?.trim();
  const required = env.OPENLEARNING_REQUIRE_PRIVATE_RELEASE === '1' || (env.WORKERS_CI === '1' && env.WORKERS_CI_BRANCH === 'main');
  if (!path) {
    assert(!required, 'production needs an approved release; use the protected production workflow');
    return emptyRelease();
  }
  const absolute = resolve(path);
  const workspace = fileURLToPath(new URL('../', import.meta.url));
  const workspaceRelative = relative(workspace, absolute);
  const insideWorkspace = workspaceRelative !== '..' && !workspaceRelative.startsWith(`..${sep}`) && !isAbsolute(workspaceRelative);
  assert(!insideWorkspace || workspaceRelative.startsWith(`.private-content${sep}`), 'keep the release outside the public repository or under .private-content');
  let stat;
  try { stat = lstatSync(absolute); } catch { throw new Error('Private release: release file cannot be read'); }
  assert(stat.isFile() && !stat.isSymbolicLink() && stat.size <= 4 * 1024 * 1024, 'release must be a regular file under 4 MiB');
  let parsed;
  try { parsed = JSON.parse(readFileSync(absolute, 'utf8')); } catch { throw new Error('Private release: release file is not valid JSON'); }
  return validatePrivateRelease(parsed, curriculum, publicTopics);
}
