import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-observability",
  "pathSlug": "system-design-foundations",
  "title": "Choose Signals and Objectives",
  "duration": "20–30 min",
  "summary": "Connect user-facing measurements to actionable alerts.",
  "objectives": [
    "Connect user-facing measurements to actionable alerts.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Define an SLI and SLO",
      "body": "An SLI is a defined measurement; an SLO is a target for that measurement over a stated window. Explain which requests count and what success means."
    },
    {
      "heading": "Use complementary evidence",
      "body": "Metrics, logs, and traces answer different questions. Protect sensitive information and define retention. Average latency can hide slow requests, so inspect relevant distributions."
    },
    {
      "heading": "Make alerts actionable",
      "body": "Name an owner, response path, and evidence for an alert. Test a slow dependency and a user-visible failure; a dashboard alone does not make a service reliable."
    },
    {
      "heading": "An actionable indicator",
      "body": [
        "For list reads, define an eligible request, a successful response, and a measurement window. A team might aim for 99.9% successful eligible reads over 30 days, while also tracking the latency distribution and dependency errors. The target is an example rather than an achieved result.",
        "An alert should identify an owner and link to evidence or a runbook. Test whether it fires when users are affected and whether it stays quiet for expected noise. Limit sensitive data in logs and consider retention, access, and deletion requirements."
      ]
    }
  ],
  "check": {
    "question": "What is an SLO?",
    "options": [
      "A guarantee that no incident can occur",
      "A target for a defined service-level indicator",
      "A log message without a measurement"
    ],
    "answer": 1,
    "feedback": "An SLO sets a target for an SLI over a defined window."
  },
  "exercise": {
    "prompt": "Why can average latency be misleading?",
    "hints": [
      "Consider a small set of very slow requests.",
      "Look at the distribution."
    ],
    "solution": "Averages can hide tail latency; examine relevant percentiles and the underlying sample."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://sre.google/sre-book/monitoring-distributed-systems/"
    }
  ]
};

export default lesson;
