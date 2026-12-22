import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-iac",
  "pathSlug": "aws-cloud-foundations",
  "title": "Review Infrastructure as Code",
  "duration": "20–30 min",
  "summary": "Describe reviewable infrastructure configuration and change planning.",
  "objectives": [
    "Describe reviewable infrastructure configuration and change planning.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Version the plan",
      "body": "Infrastructure as code records infrastructure configuration in reviewable files. CloudFormation is one option. A template does not automatically guarantee low cost or correct permissions."
    },
    {
      "heading": "Review before applying",
      "body": "Inspect proposed resources, account and Region, permissions, dependencies, costs, and rollback. A change set can help review CloudFormation changes but does not guarantee an update will succeed."
    },
    {
      "heading": "Project connection",
      "body": "Write a plain-language resource inventory and cleanup plan. Do not run a template or create resources for this offline course exercise."
    }
  ],
  "check": {
    "question": "What is a benefit of infrastructure as code?",
    "options": [
      "Every deployment becomes free",
      "No identity permissions are needed",
      "Changes can be versioned and reviewed"
    ],
    "answer": 2,
    "feedback": "Versioned configuration supports review and reproducibility, while still requiring testing."
  },
  "exercise": {
    "prompt": "Why should a cleanup plan mention retained snapshots?",
    "hints": [
      "Some resources can survive a stack deletion.",
      "What can continue to incur charges?"
    ],
    "solution": "Retained snapshots or other resources may continue to incur cost and can contain data that needs an appropriate retention decision."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html"
    }
  ]
};

export default lesson;
