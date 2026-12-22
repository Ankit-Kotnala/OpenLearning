import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-evolution",
  "pathSlug": "system-design-foundations",
  "title": "Evolve a Schema Safely",
  "duration": "20–30 min",
  "summary": "Plan mixed-version deployments, backfills, and rollback.",
  "objectives": [
    "Plan mixed-version deployments, backfills, and rollback.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Expect coexistence",
      "body": "Old and new clients, workers, and services can run at the same time. Identify which versions must remain compatible during the change."
    },
    {
      "heading": "Stage the migration",
      "body": "Add a compatible representation, handle old and new data, backfill with checkpoints, verify results, and remove old fields only when it is safe. The exact sequence depends on the system."
    },
    {
      "heading": "Test rollback",
      "body": "New data may not be readable by old code. Test mixed versions, partial backfills, concurrent writes, and the actual rollback procedure."
    },
    {
      "heading": "Change a field without a flag day",
      "body": [
        "Suppose a single display_name field must become first_name and last_name. A staged migration can add the new fields, deploy compatible readers and writers, backfill existing records, verify the results, and only later remove the old field.",
        "Define which representation is authoritative during the transition and how concurrent updates are handled. Test rollback before removing old data. A database migration, running application versions, background workers, and downstream consumers all need a compatible plan."
      ]
    }
  ],
  "check": {
    "question": "Why delay removal of an old field?",
    "options": [
      "All clients update simultaneously",
      "Older clients or records may still depend on it",
      "A new field automatically migrates every record"
    ],
    "answer": 1,
    "feedback": "Verify compatibility and backfill before removing the old representation."
  },
  "exercise": {
    "prompt": "What should a backfill plan include?",
    "hints": [
      "Consider load and failure.",
      "How can it resume safely?"
    ],
    "solution": "Use bounded batches, checkpoints, monitoring, retry behavior, and a strategy for concurrent updates."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://sre.google/sre-book/release-engineering/"
    }
  ]
};

export default lesson;
