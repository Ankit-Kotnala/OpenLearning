import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-recovery",
  "pathSlug": "aws-cloud-foundations",
  "title": "Plan Backup and Recovery",
  "duration": "20–30 min",
  "summary": "Define recovery objectives and a restore test.",
  "objectives": [
    "Define recovery objectives and a restore test.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Define targets",
      "body": "RPO describes acceptable data loss measured in time; RTO describes a target time to restore service. These are workload goals, not guarantees merely provided by a service name."
    },
    {
      "heading": "Separate protection methods",
      "body": "Replication, versioning, snapshots, and backups address different risks. Replication can copy unwanted changes, so it is not automatically an independent backup."
    },
    {
      "heading": "Project connection",
      "body": "Document how to restore a prior site version, validate it, and communicate an outage. Include retained resources and current backup costs in a real deployment plan."
    }
  ],
  "check": {
    "question": "What does RTO describe?",
    "options": [
      "A target for the time needed to restore service",
      "The number of DNS records",
      "A guaranteed free-tier allowance"
    ],
    "answer": 0,
    "feedback": "RTO is a recovery-time objective."
  },
  "exercise": {
    "prompt": "Why test a restore instead of only checking that a backup job succeeded?",
    "hints": [
      "Can the data be used?",
      "Can the application recover within its target?"
    ],
    "solution": "A restore test verifies that data and dependencies can be recovered and helps measure whether objectives are achievable."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery-dr-objectives.html"
    }
  ]
};

export default lesson;
