import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "oop-course-mini-project-lending-model",
  "pathSlug": "object-oriented-design-foundations",
  "title": "Build a Lending Model",
  "duration": "15–25 min",
  "summary": "Apply objects, invariants, policies, and tests together.",
  "objectives": [
    "Apply objects, invariants, policies, and tests together.",
    "Apply the idea to the lending project"
  ],
  "prerequisite": "Familiarity with functions, basic Python, and simple tests is helpful.",
  "sections": [
    {
      "heading": "Trace the components",
      "body": "Library finds a copy; BookCopy controls whether it can be borrowed; FixedDaysPolicy calculates a due date; Loan records the result."
    },
    {
      "heading": "Run an example",
      "body": "With checkout on 2026-01-01 and a 14-day policy, the example produces a due date of 2026-01-15. Returning on 2026-01-10 makes the copy available."
    },
    {
      "heading": "Extend responsibly",
      "body": "Add a feature only after writing its contract and tests. Persistence, authentication, and concurrency need additional design beyond this local example."
    }
  ],
  "check": {
    "question": "Which component owns the active-loan transition in the example?",
    "options": [
      "The fixed-days policy",
      "The output formatting code",
      "A global counter",
      "BookCopy"
    ],
    "answer": 3,
    "feedback": "The copy validates and updates its own active loan."
  },
  "exercise": {
    "prompt": "Why is the example not ready for concurrent production use?",
    "hints": [
      "Where is the data stored?",
      "Can two operations update the same copy at once?"
    ],
    "solution": "It is in memory and has no concurrency control, persistence, or authentication."
  },
  "sources": [
    {
      "label": "Python: classes",
      "url": "https://docs.python.org/3/tutorial/classes.html"
    },
    {
      "label": "Dev.java: objects and classes",
      "url": "https://dev.java/learn/language/oop/classes/"
    }
  ]
};

export default lesson;
