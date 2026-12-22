import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-consistency",
  "pathSlug": "system-design-foundations",
  "title": "Choose Consistency Guarantees",
  "duration": "20–30 min",
  "summary": "Describe what users must observe after writes.",
  "objectives": [
    "Describe what users must observe after writes.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Start with the journey",
      "body": "Ask whether a user must immediately see their own profile change and whether a public counter can be stale. Requirements can differ by operation."
    },
    {
      "heading": "Name the scope",
      "body": "Describe which clients, records, operations, and failures are covered. Database terminology varies; include caches and clients in end-to-end tests."
    },
    {
      "heading": "Compare trade-offs",
      "body": "Coordination can affect latency and behavior during failures. Weaker guarantees may need conflict handling or user-interface explanations."
    },
    {
      "heading": "Describe a user-visible promise",
      "body": [
        "A user saves a private note and refreshes the page. “The author sees the saved note immediately after a successful save” is a more testable requirement than the unqualified phrase “strong consistency.” The promise must cover the client, cache, application, and data store path.",
        "Now compare a public like counter that may be delayed for a stated period. The two operations can have different requirements. Test an update followed by a read, replica delay, cache invalidation, and behavior when the authoritative path is unavailable."
      ]
    }
  ],
  "check": {
    "question": "Why is “strong consistency” alone an incomplete requirement?",
    "options": [
      "It names every possible client guarantee",
      "It eliminates network failures",
      "It does not specify the scope and user-visible behavior"
    ],
    "answer": 2,
    "feedback": "State and test the concrete guarantee."
  },
  "exercise": {
    "prompt": "What should a profile update test include?",
    "hints": [
      "Write then read through the real path.",
      "Consider cache and replica delay."
    ],
    "solution": "Test the promised read-after-write behavior through the client, cache, and data path, including failure cases."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://jepsen.io/consistency"
    }
  ]
};

export default lesson;
