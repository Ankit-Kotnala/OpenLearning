import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-replication",
  "pathSlug": "system-design-foundations",
  "title": "Reason About Replicas",
  "duration": "20–30 min",
  "summary": "Connect replication lag to user-visible behavior.",
  "objectives": [
    "Connect replication lag to user-visible behavior.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Understand copies",
      "body": "Replicas can support availability or read scaling, but add coordination and failure cases. Asynchronous followers can lag behind recent writes."
    },
    {
      "heading": "Choose a guarantee",
      "body": "Ask whether a user must see their own update immediately and what behavior is acceptable during a failure. Document the actual database and cache guarantees."
    },
    {
      "heading": "Project connection",
      "body": "Trace a book update followed by a read from a delayed replica. A replica is not automatically an independent backup."
    },
    {
      "heading": "Read after a write",
      "body": [
        "A reader changes a book title on the primary database and immediately reloads the page. If the read goes to an asynchronously updated replica, it may return the old title even though the write succeeded. A cache in front of either database can introduce a second source of staleness.",
        "If the product promises that users see their own updates, choose a documented strategy such as reading the authoritative copy when needed, and evaluate its failure and latency trade-offs. Test the complete application route under lag and during failover."
      ]
    }
  ],
  "check": {
    "question": "What can an asynchronously replicated follower return?",
    "options": [
      "A guarantee of the latest write in all cases",
      "Only an error",
      "A value that does not include a recent write"
    ],
    "answer": 2,
    "feedback": "A follower may lag behind the source."
  },
  "exercise": {
    "prompt": "Why is replication not automatically backup?",
    "hints": [
      "What if a deletion is copied?",
      "Consider retention and restore."
    ],
    "solution": "An unwanted deletion or corruption can replicate; an independent recovery strategy and restore tests are still needed."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://sre.google/sre-book/managing-critical-state/"
    }
  ]
};

export default lesson;
