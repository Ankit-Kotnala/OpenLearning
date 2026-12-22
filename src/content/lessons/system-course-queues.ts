import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-queues",
  "pathSlug": "system-design-foundations",
  "title": "Use Queues Carefully",
  "duration": "20–30 min",
  "summary": "Separate accepted work from completed work.",
  "objectives": [
    "Separate accepted work from completed work.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Define the contract",
      "body": "A queue can let a request be accepted before a worker completes it. The user needs an appropriate status and failure path; acceptance is not completion."
    },
    {
      "heading": "Handle retries and duplicates",
      "body": "A worker can perform an effect and fail before acknowledging the message. Delivery guarantees vary by system, so design idempotent effects and test duplicate processing."
    },
    {
      "heading": "Monitor and recover",
      "body": "A queue cannot create unlimited processing capacity. Monitor age, depth, errors, and completion time; define retry limits and an investigation or replay process."
    },
    {
      "heading": "An asynchronous export",
      "body": [
        "A user requests an export. The API records a job and returns an accepted status with a way to check progress. A worker reads the job, creates the export, records completion, and acknowledges the message. A queued job is not yet a finished export.",
        "If the worker writes the file and crashes before acknowledgment, the job may be delivered again. Make the effect safe to repeat or reconcile it using a durable operation identifier. Monitor oldest-job age and failures, set retry limits, and give failed jobs a documented investigation path."
      ]
    }
  ],
  "check": {
    "question": "What does an accepted background job mean?",
    "options": [
      "The work has necessarily completed",
      "Every worker is healthy",
      "The work was accepted according to the contract, but may still be pending or fail"
    ],
    "answer": 2,
    "feedback": "Acceptance and completion are different states."
  },
  "exercise": {
    "prompt": "What should happen to a permanently invalid message?",
    "hints": [
      "Consider retry limits.",
      "How can an operator investigate?"
    ],
    "solution": "Stop unbounded retries, record a protected failure state or dead-letter path where supported, and define review and replay procedures."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling"
    }
  ]
};

export default lesson;
