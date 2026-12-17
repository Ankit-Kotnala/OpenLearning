import { guidedCourses } from './learning';
import { topicDomains, topicNotes } from './library';

const domainLabels: Record<string, string> = {
  python: 'Python',
  java: 'Java',
  cpp: 'C++',
  aws: 'AWS',
  'system-design': 'System design',
  oop: 'Object-oriented programming',
  'computer-networks': 'Computer networks',
  'operating-systems': 'Operating systems',
  dsa: 'Data structures & algorithms',
  sql: 'SQL & relational databases',
  'git-linux': 'Git & Linux',
  'web-development': 'Web development',
  security: 'Defensive security',
  c: 'C programming',
  'javascript-typescript': 'JavaScript & TypeScript',
  react: 'React',
  nodejs: 'Node.js',
  rust: 'Rust',
  go: 'Go',
  'computer-architecture': 'Computer architecture',
  compilers: 'Compilers',
  'containers-kubernetes': 'Containers & Kubernetes',
  'devops-observability': 'DevOps & observability',
  'distributed-systems': 'Distributed systems',
  'data-engineering': 'Data engineering',
  'machine-learning': 'Machine learning',
  'generative-ai': 'Generative AI',
  'software-testing': 'Software testing',
  'software-history': 'Computing history',
};

const courseDomains: Record<string, string[]> = {
  'build-your-first-web-app': ['web-development', 'javascript-typescript', 'git-linux'],
  'python-and-data-foundations': ['python', 'data-engineering'],
  'ai-foundations-and-applications': ['machine-learning', 'generative-ai'],
};

const domainById = new Map(topicDomains.map(domain => [domain.id, domain]));
const domainLabelsById = new Map(topicDomains.map(domain => [domain.id, domainLabels[domain.id] ?? domain.title]));

export const topicProducts = topicNotes.map(topic => {
  const domain = domainById.get(topic.domainId)!;
  return {
    ...topic,
    title: topic.title,
    domainTitle: domainLabelsById.get(domain.id)!,
    category: domain.category,
    level: domain.level,
    href: `/topics/${domain.id}/${topic.id}/`,
  };
});

export const courseProducts = guidedCourses;

export const domainProducts = topicDomains.map(domain => {
  const lessons = domain.modules.flatMap(module => module.lessons);
  const publishedTopics = topicProducts.filter(topic => topic.domainId === domain.id);
  const publishedIds = new Set(publishedTopics.map(topic => topic.id));
  const plannedTopics = lessons
    .filter(lesson => !publishedIds.has(lesson.id))
    .map(lesson => ({ ...lesson, domainId: domain.id }));
  const relatedCourses = courseProducts.filter(course => (course.subjectIds ?? courseDomains[course.slug])?.includes(domain.id));
  return {
    ...domain,
    label: domainLabels[domain.id] ?? domain.title,
    publishedTopics,
    plannedTopics,
    relatedCourses,
  };
});

const normalizedProductTitles = [
  ...domainProducts.map(domain => domain.label),
  ...topicProducts.map(topic => topic.title),
  ...courseProducts.map(course => course.title),
].map(title => title.trim().toLowerCase().replace(/\s+/g, ' '));
const duplicateTopicIds = topicProducts
  .map(topic => topic.id)
  .filter((id, index, ids) => ids.indexOf(id) !== index);
const invalidTopics = topicProducts.filter(topic =>
  !topic.domainId || !topic.sections.length || topic.sections.every(section => !section.paragraphs.length)
  || !topic.exercise.prompt.trim() || !topic.exercise.solution.trim()
);
const incompleteCourses = courseProducts.filter(course =>
  !course.lessonSlugs.length || !course.outcomes.length || !course.prerequisite.trim()
  || !course.duration.trim() || !course.projectSlug.trim()
);

if (new Set(normalizedProductTitles).size !== normalizedProductTitles.length) {
  throw new Error('Domains, standalone topics, and guided courses must have distinct catalog titles.');
}
if (duplicateTopicIds.length) {
  throw new Error(`Standalone topic IDs must be unique: ${[...new Set(duplicateTopicIds)].join(', ')}.`);
}
if (invalidTopics.length) {
  throw new Error(`Published topics need authored explanations, practice prompts, and worked answers: ${invalidTopics.map(topic => topic.title).join(', ')}.`);
}
if (incompleteCourses.length) {
  throw new Error(`Guided courses need an ordered lesson, outcomes, prerequisites, duration, and project: ${incompleteCourses.map(course => course.title).join(', ')}.`);
}
