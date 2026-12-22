import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-cloud-basics",
  "pathSlug": "aws-cloud-foundations",
  "title": "Understand Cloud Computing",
  "duration": "20–30 min",
  "summary": "Describe cloud services and the responsibilities of a customer.",
  "objectives": [
    "Describe cloud services and the responsibilities of a customer.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Start with a workload",
      "body": "A small educational website is the running example. The project is an offline plan; it creates no cloud resources. Define the users, availability needs, data sensitivity, and expected traffic before choosing services."
    },
    {
      "heading": "Understand on-demand resources",
      "body": "Cloud services can provide compute, storage, networking, and managed capabilities on demand. Customers still configure their workloads, permissions, monitoring, and budgets according to the service and agreement."
    },
    {
      "heading": "Consider cost from the start",
      "body": "Usage can incur charges. Free offers and credits have account-specific conditions, and a budget alert is not a guaranteed spending cap. Review current pricing and eligibility before creating resources."
    }
  ],
  "check": {
    "question": "What should you define before choosing cloud services?",
    "options": [
      "The workload’s requirements and constraints",
      "Only the largest available instance",
      "A public password"
    ],
    "answer": 0,
    "feedback": "Requirements guide service choices, security, and cost decisions."
  },
  "exercise": {
    "prompt": "Name two requirements for a small learning site.",
    "hints": [
      "Who uses it?",
      "What data does it handle?"
    ],
    "solution": "For example: public static pages must load reliably, and private account data must be protected."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html"
    }
  ]
};

export default lesson;
