import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-secrets",
  "pathSlug": "aws-cloud-foundations",
  "title": "Protect Secrets and Data",
  "duration": "20–30 min",
  "summary": "Separate secret handling, encryption, and access authorization.",
  "objectives": [
    "Separate secret handling, encryption, and access authorization.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Keep secrets out of public files",
      "body": "Passwords, API credentials, and keys do not belong in source code, browser-delivered assets, images, or logs. Use placeholders in exercises."
    },
    {
      "heading": "Use controls together",
      "body": "Secret stores, key management, secure transport, and IAM permissions address different needs. Encryption does not replace authorization, and broad permissions can expose an encrypted resource to unintended users."
    },
    {
      "heading": "Project connection",
      "body": "Identify which runtime identity needs a secret, who can rotate it, and how access is monitored. This is an offline design; no real credential is required."
    }
  ],
  "check": {
    "question": "Does encryption at rest replace IAM authorization?",
    "options": [
      "No; access and key use still need appropriate authorization",
      "Yes, every principal can safely access it",
      "Yes, logging is unnecessary"
    ],
    "answer": 0,
    "feedback": "Encryption and authorization address different aspects of protection."
  },
  "exercise": {
    "prompt": "Where should a private database password be placed in a web application design?",
    "hints": [
      "Browser files can be inspected.",
      "Which component needs private access?"
    ],
    "solution": "Keep it in an appropriate protected server-side secret mechanism with limited access, not in public frontend code."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
    }
  ]
};

export default lesson;
