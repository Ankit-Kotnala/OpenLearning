import { guidedCourses } from './learning';
import { subjectLibraries } from './library';

const normalizeTitle = (title: string) => title.trim().toLowerCase().replace(/\s+/g, ' ');
const topicTitles = new Set(subjectLibraries.map(topic => normalizeTitle(topic.title)));
const duplicateNames = guidedCourses.map(course => course.title).filter(title => topicTitles.has(normalizeTitle(title)));
const incompleteTopics = subjectLibraries.filter(topic => !topic.modules.length || topic.modules.every(module => !module.lessons.length));
const incompleteCourses = guidedCourses.filter(course => !course.lessonSlugs.length || !course.outcomes.length || !course.prerequisite.trim() || !course.duration.trim() || !course.projectSlug.trim());

if (duplicateNames.length) {
  throw new Error(`Topic and course catalogs share a product title: ${[...new Set(duplicateNames)].join(', ')}. Give each product a distinct name and promise.`);
}
if (incompleteTopics.length) {
  throw new Error(`Subject libraries need at least one chapter: ${incompleteTopics.map(topic => topic.title).join(', ')}.`);
}
if (incompleteCourses.length) {
  throw new Error(`Guided courses need an ordered lesson, outcomes, prerequisites, duration, and project: ${incompleteCourses.map(course => course.title).join(', ')}.`);
}

// These are the two canonical product collections used by catalogs and global search.
export const topicProducts = subjectLibraries;
export const courseProducts = guidedCourses;
