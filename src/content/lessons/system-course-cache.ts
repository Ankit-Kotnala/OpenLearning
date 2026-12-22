import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-cache",
  "pathSlug": "system-design-foundations",
  "title": "Design a Cache",
  "duration": "20–30 min",
  "summary": "Plan freshness, isolation, and cache failure behavior.",
  "objectives": [
    "Plan freshness, isolation, and cache failure behavior.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Identify the source of truth",
      "body": "A cache stores reusable results to reduce latency or load. Define what is cached, how misses are handled, and which system owns the authoritative value."
    },
    {
      "heading": "Define freshness and isolation",
      "body": "A TTL is not a universal promise of immediate consistency. Include the relevant user or tenant context in keys for private responses, and enforce authorization independently."
    },
    {
      "heading": "Project connection",
      "body": "Decide whether a public book catalog can tolerate stale data. Test a cache outage, concurrent misses, and a permission change."
    },
    {
      "heading": "Freshness is a product choice",
      "body": [
        "A public book title may tolerate a short delay after an edit. A private list whose access has just been revoked can have a very different requirement. Write those two freshness and authorization expectations separately before selecting a cache policy.",
        "On a miss, the application reads the source and populates a cache entry. A burst of misses or a cache outage can overload that source. Test concurrent misses, stale entries, and changed permissions; a user-specific cache key does not replace authorization."
      ]
    }
  ],
  "check": {
    "question": "Why include tenant context in a private cache key?",
    "options": [
      "To guarantee every value is current",
      "To avoid serving one tenant’s result to another",
      "To remove authorization checks"
    ],
    "answer": 1,
    "feedback": "Cache design must preserve the required isolation."
  },
  "exercise": {
    "prompt": "What can happen during a cache outage?",
    "hints": [
      "Where do cache misses go?",
      "Can the source handle a surge?"
    ],
    "solution": "Requests may fall back to the source and overload it; plan limits, timeouts, monitoring, and a safe fallback."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside"
    }
  ]
};

export default lesson;
