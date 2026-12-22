import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-regions-zones",
  "pathSlug": "aws-cloud-foundations",
  "title": "Choose Regions and Availability Zones",
  "duration": "20–30 min",
  "summary": "Distinguish a Region from an Availability Zone.",
  "objectives": [
    "Distinguish a Region from an Availability Zone.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Understand boundaries",
      "body": "An AWS Region is a geographic area containing Availability Zones. An Availability Zone is an isolated location grouping within a Region; a subnet resides in one Availability Zone."
    },
    {
      "heading": "Choose deliberately",
      "body": "Consider user location, data requirements, service availability, resilience, and current pricing. Using multiple zones can reduce some single-zone risks but can add complexity and cost."
    },
    {
      "heading": "Project connection",
      "body": "Mark the Region and zones in your architecture plan. Do not assume every service or feature is available everywhere, and do not create resources for this exercise."
    }
  ],
  "check": {
    "question": "What does a Region contain?",
    "options": [
      "Only a single subnet",
      "Availability Zones",
      "A customer’s browser"
    ],
    "answer": 1,
    "feedback": "A Region contains Availability Zones, which provide distinct infrastructure boundaries."
  },
  "exercise": {
    "prompt": "Why might a team consider more than one Availability Zone?",
    "hints": [
      "Consider a single-zone failure.",
      "What additional trade-offs exist?"
    ],
    "solution": "Multiple zones can reduce some single-zone risks, but the design must account for dependencies, testing, and cost."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/global-infrastructure.html"
    }
  ]
};

export default lesson;
