import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-storage",
  "pathSlug": "aws-cloud-foundations",
  "title": "Choose Storage",
  "duration": "20–30 min",
  "summary": "Compare object and block storage and plan data protection.",
  "objectives": [
    "Compare object and block storage and plan data protection.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Match the interface",
      "body": "S3 stores objects in buckets using keys and an API. EBS provides block storage volumes for supported compute. Choose based on how the application reads and writes data."
    },
    {
      "heading": "Protect and recover",
      "body": "Keep access scoped to the intended users and services. Durability does not replace versioning, backups, retention decisions, or tested restoration; these address different failure scenarios."
    },
    {
      "heading": "Project connection",
      "body": "Identify the static asset origin, publishing identity, previous-version recovery, and any retained storage. Estimate relevant storage, request, and transfer costs with current information."
    }
  ],
  "check": {
    "question": "Is storage durability by itself a complete backup plan?",
    "options": [
      "No; deletion, corruption, access, retention, and restore still need planning",
      "Yes, no restore test is needed",
      "Yes, every version is kept forever"
    ],
    "answer": 0,
    "feedback": "Durability and recovery planning address different risks."
  },
  "exercise": {
    "prompt": "What should a team test after defining a backup?",
    "hints": [
      "Can the data be restored?",
      "Can the application use the restored data?"
    ],
    "solution": "Perform an authorized restore test and validate the data and application against the recovery objectives."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html"
    }
  ]
};

export default lesson;
