import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-retries",
  "pathSlug": "system-design-foundations",
  "title": "Use Timeouts and Safe Retries",
  "duration": "20–30 min",
  "summary": "Bound waiting and prevent repeated side effects.",
  "objectives": [
    "Bound waiting and prevent repeated side effects.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Set a deadline",
      "body": "A slow dependency can consume resources and cascade failures. Choose timeouts based on the full request and dependency behavior; a timeout does not prove that a write was not applied."
    },
    {
      "heading": "Bound retries",
      "body": "Retries can amplify load during an outage. Use limits, appropriate backoff and jitter, and a clear failure path. Retry only when the operation and error are suitable."
    },
    {
      "heading": "Prevent duplicate effects",
      "body": "An idempotency key must identify the same logical operation across attempts and be scoped and stored appropriately. Test a response lost after the operation succeeds."
    },
    {
      "heading": "A safe retry needs a boundary",
      "body": [
        "Suppose an item is created but the client loses the response. A retry with a new operation identifier can create a second item. Reusing a properly scoped idempotency key allows the service to recognize the same logical request, provided the key and outcome are stored reliably.",
        "The implementation must handle concurrent requests with the same key, different payloads using one key, retention expiry, and failures between recording the key and making the change. Bound retries and use backoff with jitter so many clients do not synchronize into another traffic spike."
      ]
    }
  ],
  "check": {
    "question": "Why can retries worsen an outage?",
    "options": [
      "Retries always reduce traffic",
      "They can add load to an already failing dependency",
      "Timeouts guarantee every write failed"
    ],
    "answer": 1,
    "feedback": "Unbounded or synchronized retries can amplify load."
  },
  "exercise": {
    "prompt": "What should happen when a create response is lost after the write succeeds?",
    "hints": [
      "The client may retry the same logical operation.",
      "How can the server recognize it?"
    ],
    "solution": "Use a documented idempotency mechanism so the retry can return or reconcile the original result without repeating the effect."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
    }
  ]
};

export default lesson;
