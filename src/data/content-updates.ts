/**
 * Public release notes for new learning material.
 * Add one record when a course or topic gains learner-facing content.
 * Update IDs are permanent because learners store which notices they have read.
 * Keep these focused on substantial additions (new topic notes, practice sets,
 * projects, or guides), not routine wording and typo fixes.
 *
 * Example:
 * {
 *   id: "python-file-handling-practice",
 *   courseId: "python",
 *   title: "File handling: new worked examples",
 *   summary: "Practice reading, writing, and safely closing files.",
 *   href: "/topics/python/",
 *   publishedAt: "2026-12-04",
 * }
 */
export type ContentUpdate = {
  id: string;
  courseId: string;
  title: string;
  summary: string;
  href: string;
  publishedAt: string;
};

export const contentUpdates: ContentUpdate[] = [
  {
    id: "python-guided-labs-and-reading-ledger",
    courseId: "python",
    title: "Expanded Python course and reading ledger lab",
    summary: "Trace working examples, practise in the browser and build a tested command-line report across 43 lessons.",
    href: "/paths/python-and-data-foundations/",
    publishedAt: "2026-12-31",
  },
];
