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
    id: "java-guided-labs-and-library-tracker",
    courseId: "java",
    title: "Follow a Java program from compilation to checkout",
    summary: "Step through 38 visual lessons, run the examples locally and test a library tracker with missing IDs and repeat loans.",
    href: "/paths/java-programming-foundations/",
    publishedAt: "2026-12-31",
  },
  {
    id: "python-guided-labs-and-reading-ledger",
    courseId: "python",
    title: "Expanded Python course and reading ledger lab",
    summary: "Step through visual examples in all 43 lessons, practise in the browser and build a tested command-line report.",
    href: "/paths/python-and-data-foundations/",
    publishedAt: "2026-12-31",
  },
];
