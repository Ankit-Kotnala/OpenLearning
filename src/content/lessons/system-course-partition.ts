import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-partition",
  "pathSlug": "system-design-foundations",
  "title": "Plan for Hot Keys",
  "duration": "20–30 min",
  "summary": "Distribute data and test uneven traffic.",
  "objectives": [
    "Distribute data and test uneven traffic.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Choose a key",
      "body": "Partitioning distributes data or work. A key must support the important access patterns and operational changes; it does not automatically simplify cross-partition queries."
    },
    {
      "heading": "Measure skew",
      "body": "A popular item or tenant can receive much more traffic than others even when record counts are balanced. Measure load and identify a hot partition without exposing sensitive identifiers."
    },
    {
      "heading": "Project connection",
      "body": "Consider one very popular reading list. Compare a cache or key redesign with the required freshness, isolation, and operational cost."
    },
    {
      "heading": "An uneven workload",
      "body": [
        "Distributing users across partitions can spread ordinary storage, but a single unusually popular public list may still receive most of the reads. Even equal record counts do not imply equal request rates or resource use.",
        "Measure request distribution and the actual bottleneck before changing keys. A cache, workload-specific replication, or a different partitioning strategy may help, but each changes freshness, cost, or migration complexity. Test the chosen mitigation with a representative hot item."
      ]
    }
  ],
  "check": {
    "question": "Why can evenly distributed records still produce a hotspot?",
    "options": [
      "Requests can be unevenly concentrated on a few keys",
      "Every record receives identical traffic",
      "Partitioning removes all bottlenecks"
    ],
    "answer": 0,
    "feedback": "Traffic distribution can differ from record distribution."
  },
  "exercise": {
    "prompt": "What should be measured before changing a partition key?",
    "hints": [
      "Look at requests as well as storage.",
      "Which operations use the key?"
    ],
    "solution": "Measure request and resource distribution, affected queries, growth, and the cost and safety of migration."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://learn.microsoft.com/en-us/azure/architecture/best-practices/data-partitioning"
    }
  ]
};

export default lesson;
