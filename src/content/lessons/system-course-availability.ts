import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-availability",
  "pathSlug": "system-design-foundations",
  "title": "Map Failure Domains",
  "duration": "20–30 min",
  "summary": "Define availability around user operations and shared dependencies.",
  "objectives": [
    "Define availability around user operations and shared dependencies.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Define success",
      "body": "A homepage can load while sign-in or storage fails. Specify the operation, measurement window, and eligible requests before choosing an availability target."
    },
    {
      "heading": "Find shared dependencies",
      "body": "Multiple application instances can share one database, identity provider, or deployment path. Those shared dependencies can affect all instances together."
    },
    {
      "heading": "Plan degradation",
      "body": "Test a target failure and a shared dependency failure. Consider timeouts, bounded retries, load shedding, and clear user messages where appropriate."
    },
    {
      "heading": "Map shared failures",
      "body": [
        "Two application instances in different zones can still rely on a single database or identity provider. If that shared dependency fails, both instances may be unable to serve a user operation. Draw the dependency path for reading and writing separately.",
        "For illustration, 99.9% availability over a 30-day period corresponds to 43.2 minutes of error budget if measured as time. Request-based indicators may produce a different practical interpretation. Define the actual measurement and test both partial and shared dependency failures."
      ]
    }
  ],
  "check": {
    "question": "Why are two application instances not proof of independent availability?",
    "options": [
      "They may share a failing dependency",
      "Two instances can never fail",
      "A database is not part of a request"
    ],
    "answer": 0,
    "feedback": "Shared dependencies can create a common failure domain."
  },
  "exercise": {
    "prompt": "What is 0.1% of a 30-day period?",
    "hints": [
      "Convert days to minutes.",
      "Multiply by 0.001."
    ],
    "solution": "30 × 24 × 60 × 0.001 = 43.2 minutes, as an illustrative time budget."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://sre.google/sre-book/service-level-objectives/"
    }
  ]
};

export default lesson;
