import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-capacity",
  "pathSlug": "system-design-foundations",
  "title": "Plan Capacity and Growth",
  "duration": "20–30 min",
  "summary": "Estimate storage and identify uncertainty.",
  "objectives": [
    "Estimate storage and identify uncertainty.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Record assumptions",
      "body": "State record count, average size, growth, retention, replicas, indexes, and headroom with units. Separate raw data size from operational overhead."
    },
    {
      "heading": "Avoid false precision",
      "body": "A rough estimate helps find questions, but it is not a production capacity guarantee. Workload mix, bursts, retries, and resource limits require measurement."
    },
    {
      "heading": "Project connection",
      "body": "Use the provided worksheet for average in-flight work, then write down what it excludes. Do not use a p95 latency in place of a mean and call the result a Little’s Law average."
    },
    {
      "heading": "A storage estimate",
      "body": [
        "Suppose 200,000 users each keep 50 items averaging 1 KB of stored raw record data. The rough raw data estimate is 200,000 × 50 × 1 KB, or about 10 GB using decimal units. It excludes indexes, metadata, logs, free space, and database overhead.",
        "A second retained replica can roughly double the data copies, but it does not necessarily double every overhead item. State assumptions separately, account for growth and retention, and check actual storage with a representative load and the chosen database. Backups and restore capacity need their own estimate."
      ]
    }
  ],
  "check": {
    "question": "What can a rough estimate help with?",
    "options": [
      "Identifying assumptions and questions to validate",
      "Proving a service will never fail",
      "Eliminating load tests"
    ],
    "answer": 0,
    "feedback": "Estimates guide investigation but need validation."
  },
  "exercise": {
    "prompt": "Why add replicas and indexes separately to a raw storage estimate?",
    "hints": [
      "They consume resources beyond the raw records.",
      "Keep assumptions visible."
    ],
    "solution": "They add storage or operational overhead, so listing them separately makes the estimate more realistic and reviewable."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://sre.google/sre-book/monitoring-distributed-systems/"
    }
  ]
};

export default lesson;
