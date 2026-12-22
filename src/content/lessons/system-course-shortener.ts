import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-shortener",
  "pathSlug": "system-design-foundations",
  "title": "Design a URL Shortener",
  "duration": "20–30 min",
  "summary": "Trace link creation, redirect, and failure behavior.",
  "objectives": [
    "Trace link creation, redirect, and failure behavior.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Clarify scope",
      "body": "Decide who creates links, whether they expire, whether custom aliases are allowed, and the expected read and write patterns."
    },
    {
      "heading": "Trace the flows",
      "body": "Create a unique identifier, store the mapping, and return a short address. On read, look up the identifier and apply expiration and access rules before redirecting."
    },
    {
      "heading": "Review trade-offs",
      "body": "A cache can reduce reads but needs an invalidation policy. Include abuse reporting, rate limits, and a process for removing links where required."
    },
    {
      "heading": "A creation race",
      "body": [
        "Two users ask for the same custom alias at nearly the same time. Checking whether the alias exists and then inserting in separate unprotected steps can let both requests observe it as available. Use a database uniqueness constraint or another documented atomic decision.",
        "For redirects, decide how expiration, deletion, and cached mappings interact. A cached result may continue to redirect until it is invalidated or expires, so test the promised removal behavior. Rate limits and a process for handling reported links are part of the service contract."
      ]
    }
  ],
  "check": {
    "question": "What should handle concurrent creation of the same alias?",
    "options": [
      "A promise that collisions cannot occur",
      "A public password",
      "A uniqueness constraint or equivalent documented mechanism"
    ],
    "answer": 2,
    "feedback": "Concurrent creation needs a reliable uniqueness decision."
  },
  "exercise": {
    "prompt": "Why test a cached mapping after deletion?",
    "hints": [
      "The cache may still contain a prior value.",
      "What does the product promise?"
    ],
    "solution": "Verify how quickly removal takes effect and whether stale cached redirects violate the intended policy."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://sre.google/sre-book/service-level-objectives/"
    }
  ]
};

export default lesson;
