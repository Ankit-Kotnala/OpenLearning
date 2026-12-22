import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-review",
  "pathSlug": "system-design-foundations",
  "title": "Review a Complete Design",
  "duration": "20–30 min",
  "summary": "Connect requirements, capacity, risks, and validation.",
  "objectives": [
    "Connect requirements, capacity, risks, and validation.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Present the problem",
      "body": "Describe users, operations, quality goals, and constraints. Label estimates and assumptions clearly."
    },
    {
      "heading": "Explain the design",
      "body": "Trace create and read flows, data ownership, authorization, failures, and operations. Compare a few meaningful alternatives and their costs."
    },
    {
      "heading": "Validate and improve",
      "body": "Use the offline worksheet to illustrate average in-flight work. It is not peak concurrency or a capacity guarantee. Propose measurements, load tests, recovery exercises, and owners for open risks."
    },
    {
      "heading": "A complete review",
      "body": [
        "Present the reading-list design as a sequence: requirements and assumptions; create and read request paths; storage and authorization; failure and recovery behavior; measurements; then trade-offs and open decisions. A small diagram can support the narrative, but should not replace it.",
        "For each important choice, name an alternative and why the selected option fits the stated requirements. Include evidence to gather: an access-control test, a representative load test, a restore exercise, and an owner for unresolved risks. Revise the design when measurements challenge an assumption."
      ]
    }
  ],
  "check": {
    "question": "What should accompany a capacity estimate?",
    "options": [
      "Inputs, units, assumptions, limits, and a validation plan",
      "A claim that the system can never fail",
      "Only a product logo"
    ],
    "answer": 0,
    "feedback": "An estimate is useful when others can understand and test its assumptions."
  },
  "exercise": {
    "prompt": "Name two tests for a reading-list design.",
    "hints": [
      "Consider failures.",
      "Consider private data."
    ],
    "solution": "Test a storage outage and an unauthorized read; also test retries, cache isolation, and recovery."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://sre.google/sre-book/service-level-objectives/"
    }
  ]
};

export default lesson;
