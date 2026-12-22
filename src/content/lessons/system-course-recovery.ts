import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-recovery",
  "pathSlug": "system-design-foundations",
  "title": "Plan Recovery",
  "duration": "20–30 min",
  "summary": "Connect RPO, RTO, backups, and restore evidence.",
  "objectives": [
    "Connect RPO, RTO, backups, and restore evidence.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Define goals",
      "body": "RPO is the target acceptable data loss measured in time. RTO is the target time to restore service. They are workload goals, not automatic guarantees."
    },
    {
      "heading": "Restore the full system",
      "body": "Recovery may require data, code, configuration, identities, DNS, and external dependencies. Replication alone may also copy an unwanted deletion."
    },
    {
      "heading": "Test and learn",
      "body": "Run an authorized restore exercise, validate the recovered application and data, measure elapsed time, and record gaps and owners."
    },
    {
      "heading": "Test the recovery objective",
      "body": [
        "Suppose the team targets a recovery point objective of one hour and a recovery time objective of four hours. The first describes acceptable data-loss exposure measured in time; the second is the target time to restore the service after disruption. Both require workload-specific agreement.",
        "A successful backup notification does not prove either objective. In an authorized test environment, restore data and configuration, validate a representative user journey, measure elapsed time, and record missing permissions or dependencies. Revisit the plan as the service changes."
      ]
    }
  ],
  "check": {
    "question": "What does RPO describe?",
    "options": [
      "A guaranteed number of requests per second",
      "The number of application servers",
      "The target maximum acceptable data loss measured in time"
    ],
    "answer": 2,
    "feedback": "RPO is a data-loss objective."
  },
  "exercise": {
    "prompt": "Why is a successful backup job not enough?",
    "hints": [
      "Can the application use the restored data?",
      "Can recovery meet the time goal?"
    ],
    "solution": "A restore test is needed to validate the data, dependencies, procedure, and recovery time."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery-dr-objectives.html"
    }
  ]
};

export default lesson;
