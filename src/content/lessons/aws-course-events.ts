import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "aws-course-events",
  "pathSlug": "aws-cloud-foundations",
  "title": "Design Event-Driven Flows",
  "duration": "20–30 min",
  "summary": "Plan for asynchronous processing, retries, and duplicates.",
  "objectives": [
    "Plan for asynchronous processing, retries, and duplicates.",
    "Apply the idea in an offline architecture exercise"
  ],
  "prerequisite": "No AWS account is required for the course exercises.",
  "sections": [
    {
      "heading": "Draw the flow",
      "body": "A producer emits an event and a consumer processes it, possibly through a queue or routing service. Identify the delivery and ordering guarantees of the actual service and configuration."
    },
    {
      "heading": "Handle retries",
      "body": "Failures and lost acknowledgments can result in repeated work. Use an appropriate idempotency design, such as a stable event identifier and conditional state update when supported."
    },
    {
      "heading": "Project connection",
      "body": "Document retry limits, failure handling, permissions, observability, and cost. Simulate the cases on paper; do not create queues or functions for this exercise."
    }
  ],
  "check": {
    "question": "Why can an event consumer need idempotency?",
    "options": [
      "Every event is guaranteed to be delivered exactly once",
      "Retries never occur",
      "The same logical event may be delivered or processed more than once"
    ],
    "answer": 2,
    "feedback": "Duplicate handling depends on the service contract and application design."
  },
  "exercise": {
    "prompt": "What if processing succeeds but an acknowledgment is lost?",
    "hints": [
      "The event may be retried.",
      "How can the second attempt recognize the first?"
    ],
    "solution": "A retry may repeat the event. Use a stable identifier and an appropriate idempotency mechanism to avoid unintended duplicate effects."
  },
  "sources": [
    {
      "label": "AWS documentation",
      "url": "https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html"
    }
  ]
};

export default lesson;
