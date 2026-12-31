import { starterChapters } from './library';

export const repositoryUrl = import.meta.env.PUBLIC_REPOSITORY_URL || "https://github.com/Ankit-Kotnala/OpenLearning";
export const repositoryBranch = "main";
export const contributionGuideUrl = `${repositoryUrl}/blob/${repositoryBranch}/CONTRIBUTING.md`;

const registryLessons = new Set(starterChapters.filter(chapter => chapter.course).map(chapter => chapter.id));

function lessonFile(slug: string): string {
  return slug.startsWith("java-") || registryLessons.has(slug)
    ? "content-library/lesson-drafts.json"
    : `src/content/lessons/${encodeURIComponent(slug)}.ts`;
}

export function lessonSourceUrl(slug: string): string {
  return `${repositoryUrl}/blob/${repositoryBranch}/${lessonFile(slug)}`;
}

export function lessonEditUrl(slug: string): string {
  return `${repositoryUrl}/edit/${repositoryBranch}/${lessonFile(slug)}`;
}

export function lessonIssueUrl(slug: string, title: string): string {
  const params = new URLSearchParams({
    title: `Improve lesson: ${title}`,
    body: `Lesson: ${title}\nSource: ${lessonSourceUrl(slug)}\n\nWhat could be clearer or more complete?\n\n`,
  });
  return `${repositoryUrl}/issues/new?${params.toString()}`;
}

/** Suggestions are public GitHub issues; do not include private source material. */
export function readingIssueUrl(title: string, page: string): string {
  const absolutePage = new URL(page, import.meta.env.SITE || 'https://openlearning.ankit-kotnala12.workers.dev').href;
  const params = new URLSearchParams({
    title: `Improve: ${title}`,
    body: `Page: ${absolutePage}\n\nWhat should we improve?\n\nPlease do not include private drafts or personal information in this public issue.`,
  });
  return `${repositoryUrl}/issues/new?${params.toString()}`;
}

export function githubProfileUrl(handle: string): string {
  const normalized = handle.replace(/^@/, "");
  return /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(normalized)
    ? `https://github.com/${normalized}`
    : repositoryUrl;
}
