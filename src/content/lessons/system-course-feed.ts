import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-feed",
  "pathSlug": "system-design-foundations",
  "title": "Design a News Feed",
  "duration": "20–30 min",
  "summary": "Compare write-time and read-time fanout.",
  "objectives": [
    "Compare write-time and read-time fanout.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Define the product",
      "body": "Specify followers, ordering, freshness, deletion, and privacy. A chronological feed and a personalized ranking system have different requirements."
    },
    {
      "heading": "Compare approaches",
      "body": "Fanout on write can simplify reads but create substantial write work for popular publishers. Fanout on read can reduce write amplification while making reads more expensive."
    },
    {
      "heading": "Test privacy and failure",
      "body": "Consider worker retries, a hot publisher, and a permission change after an item is cached or materialized. A fast feed must still enforce visibility rules."
    },
    {
      "heading": "Compare the two paths",
      "body": [
        "With fanout on write, a new post can be copied into followers’ feeds ahead of reads. That can make reads simpler, but a publisher with millions of followers can create a large burst of writes. With fanout on read, the service gathers candidate posts when someone opens the feed.",
        "A real product can combine approaches for different publishers or users, but hybrid designs add operational complexity. Define acceptable freshness, ordering, deletion, and visibility behavior, then test a popular publisher, retries, and a permission change."
      ]
    }
  ],
  "check": {
    "question": "What is a trade-off of fanout on write?",
    "options": [
      "Potentially large write work for highly followed publishers",
      "No write work at all",
      "Guaranteed immediate recovery from every failure"
    ],
    "answer": 0,
    "feedback": "Precomputation can move work from reads to writes."
  },
  "exercise": {
    "prompt": "Why test revoking a private post’s visibility?",
    "hints": [
      "Copies may exist in feeds or caches.",
      "Where is authorization enforced?"
    ],
    "solution": "Ensure stale copies cannot be served to users who no longer have permission."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://learn.microsoft.com/en-us/azure/architecture/patterns/materialized-view"
    }
  ]
};

export default lesson;
