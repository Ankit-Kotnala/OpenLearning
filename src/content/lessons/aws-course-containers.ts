import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-containers",
  "pathSlug": "aws-cloud-foundations",
  "title": "Understand Container Deployment",
  "duration": "20–30 min",
  "summary": "Separate images, orchestration, and compute.",
  "objectives": [
    "Separate images, orchestration, and compute.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Package the app",
      "body": "A container image contains an application and its dependencies. Do not include secrets in an image. Identify how images are built, versioned, stored, and reviewed."
    },
    {
      "heading": "Manage workloads",
      "body": "An orchestrator schedules and maintains running containers. ECS and EKS provide different models; Fargate can provide serverless compute for supported containers."
    },
    {
      "heading": "Plan the lifecycle",
      "body": "Consider health checks, rollout, rollback, access, logs, and charges. A static site may not need containers; select the simplest design that meets the workload."
    }
  ],
  "check": {
    "question": "What does a container image primarily provide?",
    "options": [
      "A complete orchestration system",
      "A guarantee of no vulnerabilities",
      "A packaged application artifact"
    ],
    "answer": 2,
    "feedback": "An image packages an application; orchestration manages running workloads."
  },
  "exercise": {
    "prompt": "What should happen when a new container version fails health checks?",
    "hints": [
      "Consider rollout and rollback.",
      "How is failure detected?"
    ],
    "solution": "The deployment plan should detect failure, prevent or limit unhealthy traffic, and provide a tested rollback or recovery path."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html"
    }
  ]
};

export default lesson;
