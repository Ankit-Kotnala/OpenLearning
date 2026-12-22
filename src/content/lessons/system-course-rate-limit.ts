import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-rate-limit",
  "pathSlug": "system-design-foundations",
  "title": "Control Excess Work",
  "duration": "20–30 min",
  "summary": "Define rate limits, scope, and fairness.",
  "objectives": [
    "Define rate limits, scope, and fairness.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Choose a unit",
      "body": "A policy might limit requests per time window or concurrent operations. Different requests can have different costs, so select a unit that reflects the resource being protected."
    },
    {
      "heading": "Define identity and scope",
      "body": "Limits can apply per user, tenant, credential, or another key. Independent per-instance limits can produce a larger combined allowance when traffic reaches several instances."
    },
    {
      "heading": "Plan failure and feedback",
      "body": "Decide how the limiter behaves when its state store fails, document rejection and retry behavior, and monitor legitimate users who may be affected."
    },
    {
      "heading": "Protect a shared service fairly",
      "body": [
        "A service might limit requests per account over a defined interval while also applying separate limits to anonymous traffic. Decide how users are identified, which operations share a limit, what response is returned, and whether legitimate burst traffic is supported.",
        "If limit state is distributed, document how the implementation behaves when that state is unavailable and how accurate the limit needs to be. A rate limit can reduce excess load but does not replace authorization, queue capacity, or overall resource planning."
      ]
    }
  ],
  "check": {
    "question": "Why can per-instance limits exceed an intended global limit?",
    "options": [
      "Each instance may allow the full amount independently",
      "Instances always share one counter automatically",
      "A rate limit removes all traffic"
    ],
    "answer": 0,
    "feedback": "Enforcement scope must match the intended policy."
  },
  "exercise": {
    "prompt": "What should a rate-limit response communicate?",
    "hints": [
      "The request was not accepted.",
      "Consider safe retry guidance."
    ],
    "solution": "Return the documented rejection and appropriate retry guidance without exposing sensitive internal details."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://learn.microsoft.com/en-us/azure/architecture/patterns/rate-limiting-pattern"
    }
  ]
};

export default lesson;
