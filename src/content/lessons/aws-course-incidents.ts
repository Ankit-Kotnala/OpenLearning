import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-incidents",
  "pathSlug": "aws-cloud-foundations",
  "title": "Practise Incident Response",
  "duration": "20–30 min",
  "summary": "Plan detection, containment, recovery, and communication.",
  "objectives": [
    "Plan detection, containment, recovery, and communication.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Assess the impact",
      "body": "Use a synthetic scenario to identify user impact, available metrics and logs, responsible people, and uncertain facts. Do not assume a single alert proves the cause."
    },
    {
      "heading": "Contain and recover",
      "body": "Use authorized procedures to limit harm while preserving relevant evidence. Plan rollback or restoration and verify service behavior afterward. Avoid destructive actions without considering impact and retention."
    },
    {
      "heading": "Communicate and learn",
      "body": "Record decisions, timestamps, and follow-up owners. Review billing and cleanup after evidence requirements are understood. The course exercise does not touch a live AWS account."
    }
  ],
  "check": {
    "question": "Why preserve relevant evidence during an incident?",
    "options": [
      "It guarantees the incident has ended",
      "It can be needed to understand impact and support the response",
      "It makes authorization unnecessary"
    ],
    "answer": 1,
    "feedback": "Evidence supports investigation and recovery decisions."
  },
  "exercise": {
    "prompt": "What should a team consider before deleting a suspected resource?",
    "hints": [
      "Who has authority?",
      "Could deletion remove evidence or affect users?"
    ],
    "solution": "Assess authority, impact, evidence and retention needs, and use an approved containment plan."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/security-ir/latest/userguide/what-is-security-ir.html"
    }
  ]
};

export default lesson;
