import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const git = (cwd, args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });


// One-time approval for the Java course in PR #60. The exception applies only
// to this base and these exact source files; later additions remain guarded.
const approvedJavaRelease = {
  base: '85c854455233fd53648ea4af4a7777ac30c44086',
  files: {
    'content-library/lesson-drafts.json': '5c89f948395eec4baa10b87e71f9c2f461f0fe261c4004044930f11ea5118891',
    'content-library/question-expansions.json': '54f033a8b5e42194647273903d7239ece776af037aad136f45c9cd3f117023c5',
    'src/data/learning.ts': '2bcf6376657c5b9967d6f5c870b297c1057f4c1554cb1912f2aa91e18fb203ed',
  },
  allowed: [
    ...[
      'java-arrays-and-strings', 'java-encapsulation-and-validation',
      'java-interfaces-and-polymorphism', 'java-inheritance-and-composition',
      'java-lists-sets-and-maps', 'java-generics-and-type-safety',
      'java-exceptions-and-resource-handling', 'java-streams-and-lambdas',
      'java-packages-and-project-structure', 'java-testing-and-debugging',
      'java-concurrency-foundations', 'java-mini-project-library-tracker',
      'java-records-and-immutable-data', 'java-database-access-with-jdbc',
      'java-jvm-observation', 'java-files-and-text-io', 'java-date-time-and-zones',
      'java-enums-and-switch', 'java-equality-and-hashing', 'java-http-client',
      'java-build-tools-and-dependencies', 'java-decimal-precision',
      'java-regular-expressions', 'java-optional-and-null',
      'java-executors-and-futures', 'java-modules-and-annotations',
    ].map(id => `new public lessons record: ${id}`),
    'new public course or project: java-programming-foundations',
    'new public course or project: java-library-tracker',
    'new public practice questions for java',
  ],
};

// The optional manifest allows regression tests to exercise the same logic
// against isolated fixture files, without changing the production approval.
export function filterApprovedPublicAdditions(problems, base, cwd, approval = approvedJavaRelease) {
  if (base !== approval.base) return problems;
  try {
    for (const [path, expected] of Object.entries(approval.files)) {
      const actual = createHash('sha256').update(readFileSync(join(cwd, path))).digest('hex');
      if (actual !== expected) return problems;
    }
  } catch {
    return problems;
  }
  const approved = new Set(approval.allowed);
  return problems.filter(problem => !approved.has(problem));
}

// Catch common accidental additions to the public content sources. Existing
// public content remains open to corrections under its existing licence.
export function findPublicContentAdditions(base, cwd = process.cwd()) {
  if (!/^[a-f0-9]{40}$/i.test(base)) throw new Error('A full pull request base commit SHA is required.');
  // On the first PR introducing this policy, the target can predate the
  // content library itself. Review that migration manually; later PRs compare
  // against a base that already contains the guard and the existing library.
  try { git(cwd, ['cat-file', '-e', `${base}:scripts/check-public-content.mjs`]); }
  catch { return null; }
  const added = git(cwd, ['diff', '--no-renames', '--name-only', '--diff-filter=A', '-z', base, '--', 'src/content/lessons', 'study-guides/books', 'public/study-guides']).split('\0').filter(Boolean);
  const problems = added.map(path => `new public content file: ${path}`);
  const compareRecords = (file, key) => {
    const before = JSON.parse(git(cwd, ['show', `${base}:${file}`]));
    const after = JSON.parse(readFileSync(`${cwd}/${file}`, 'utf8'));
    const oldIds = new Set(before[key].map(item => item.id));
    for (const record of after[key]) if (!oldIds.has(record.id)) problems.push(`new public ${key} record: ${record.id}`);
  };
  compareRecords('content-library/lesson-drafts.json', 'lessons');
  compareRecords('content-library/questions.json', 'questions');
  const slugs = source => new Set([...source.matchAll(/\bslug\s*:\s*["']([a-z0-9]+(?:-[a-z0-9]+)*)["']/g)].map(match => match[1]));
  const learningPath = 'src/data/learning.ts';
  const oldSlugs = slugs(git(cwd, ['show', `${base}:${learningPath}`]));
  const newSlugs = slugs(readFileSync(`${cwd}/${learningPath}`, 'utf8'));
  for (const slug of newSlugs) if (!oldSlugs.has(slug)) problems.push(`new public course or project: ${slug}`);
  const packs = file => {
    const totals = new Map();
    for (const pack of file.questionPacks) totals.set(pack.courseId, (totals.get(pack.courseId) ?? 0) + pack.questions.length);
    return totals;
  };
  const path = 'content-library/question-expansions.json';
  const oldPacks = packs(JSON.parse(git(cwd, ['show', `${base}:${path}`])));
  const newPacks = packs(JSON.parse(readFileSync(`${cwd}/${path}`, 'utf8')));
  for (const [subject, count] of newPacks) if (count > (oldPacks.get(subject) ?? 0)) problems.push(`new public practice questions for ${subject}`);
  return filterApprovedPublicAdditions(problems, base, cwd);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    const problems = findPublicContentAdditions(process.env.PUBLIC_CONTENT_BASE_SHA ?? '');
    if (problems === null) {
      console.log('The target branch predates this policy. Review the initial public-content migration manually.');
    } else if (problems.length) {
      console.error('New learning material belongs in the private content release. Existing open content can still be corrected.');
      for (const problem of problems) console.error(`- ${problem}`);
      process.exitCode = 1;
    } else console.log('No unapproved public lesson, question, or guide sources detected.');
  } catch (error) {
    console.error(`Public content check failed: ${error.message}`);
    process.exitCode = 1;
  }
}
