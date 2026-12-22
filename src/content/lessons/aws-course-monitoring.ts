import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-monitoring",
  "pathSlug": "aws-cloud-foundations",
  "title": "Monitor and Audit",
  "duration": "20–30 min",
  "summary": "Choose operational signals and audit records for different questions.",
  "objectives": [
    "Choose operational signals and audit records for different questions.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Monitor behavior",
      "body": "CloudWatch supports metrics, alarms, and logs. Choose signals that reflect the user experience and define who responds when an alert fires."
    },
    {
      "heading": "Review API activity",
      "body": "CloudTrail records supported AWS API activity according to its configuration. It complements application logs and metrics; check which events are enabled and how records are retained."
    },
    {
      "heading": "Protect and budget",
      "body": "Logs can contain sensitive data and incur charges for ingestion, storage, and queries. Limit collection and access, define retention, and avoid putting secrets into logs."
    }
  ],
  "check": {
    "question": "Which service records supported AWS API activity?",
    "options": [
      "A CSS stylesheet",
      "CloudTrail",
      "An S3 object key alone"
    ],
    "answer": 1,
    "feedback": "CloudTrail records supported account and API events according to its configuration."
  },
  "exercise": {
    "prompt": "An application’s error rate rises after a change. What would you inspect?",
    "hints": [
      "Start with impact and operational signals.",
      "Review relevant changes as well."
    ],
    "solution": "Inspect application metrics and logs, then review relevant audit events and the deployment history."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html"
    }
  ]
};

export default lesson;
