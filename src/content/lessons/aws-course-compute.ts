import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-compute",
  "pathSlug": "aws-cloud-foundations",
  "title": "Compare Compute Choices",
  "duration": "20–30 min",
  "summary": "Compare instances, containers, and functions by workload needs.",
  "objectives": [
    "Compare instances, containers, and functions by workload needs.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Start with behavior",
      "body": "A continuously running application, a short event-driven task, and a static site have different compute requirements. Record runtime, scale, startup, networking, operational ownership, and budget."
    },
    {
      "heading": "Compare models",
      "body": "EC2 provides virtual machine instances; container platforms manage packaged workloads; Lambda runs supported functions in response to events or requests. Fargate can run supported containers without customer-managed underlying servers."
    },
    {
      "heading": "Project connection",
      "body": "A static site may not require a continuously running instance. Compare alternatives using current documentation and pricing, and include monitoring and cleanup in the plan."
    }
  ],
  "check": {
    "question": "Does a static site necessarily need a continuously running virtual machine?",
    "options": [
      "Yes, all HTML requires EC2",
      "Yes, a browser cannot read static files",
      "No; static hosting and delivery may be sufficient"
    ],
    "answer": 2,
    "feedback": "Choose compute based on the actual workload."
  },
  "exercise": {
    "prompt": "What responsibilities remain for a serverless function?",
    "hints": [
      "Think about code and permissions.",
      "Consider failures, limits, and cost."
    ],
    "solution": "The customer still manages application behavior, permissions, observability, failure handling, and usage costs."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html"
    }
  ]
};

export default lesson;
