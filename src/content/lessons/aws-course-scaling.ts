import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-scaling",
  "pathSlug": "aws-cloud-foundations",
  "title": "Balance Traffic and Scale",
  "duration": "20–30 min",
  "summary": "Separate request distribution from changing capacity.",
  "objectives": [
    "Separate request distribution from changing capacity.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Two responsibilities",
      "body": "A load balancer distributes traffic to configured targets. Scaling changes the amount of capacity available. A load balancer does not by itself create healthy application instances."
    },
    {
      "heading": "Check health",
      "body": "Define readiness checks and what happens if no target is healthy. Account for startup time, workload characteristics, limits, and the possibility of a failing dependency."
    },
    {
      "heading": "Project connection",
      "body": "A small static site may not need this layer. If an API does, document scaling limits, health signals, failure handling, and the cost of additional capacity."
    }
  ],
  "check": {
    "question": "What is the primary role of a load balancer?",
    "options": [
      "Distribute traffic among configured targets",
      "Automatically make every target healthy",
      "Store all application backups"
    ],
    "answer": 0,
    "feedback": "A load balancer routes traffic; health and capacity require separate design."
  },
  "exercise": {
    "prompt": "What should a scaling plan include besides a target metric?",
    "hints": [
      "Think about startup and maximum capacity.",
      "Who handles failures?"
    ],
    "solution": "Include minimum and maximum capacity, startup behavior, health checks, cost monitoring, and an owner for failures."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html"
    }
  ]
};

export default lesson;
