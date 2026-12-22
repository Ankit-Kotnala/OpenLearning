import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-request-path",
  "pathSlug": "system-design-foundations",
  "title": "Trace a Request",
  "duration": "20–30 min",
  "summary": "Map a user action across clients, services, and storage.",
  "objectives": [
    "Map a user action across clients, services, and storage.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Draw the path",
      "body": "Trace a client request through the edge, application, storage, and response. Label the source of truth, authorization checks, and dependencies."
    },
    {
      "heading": "Include failures",
      "body": "A client can time out even if the server completed a write. Define errors, deadlines, and safe retry behavior rather than drawing only a successful path."
    },
    {
      "heading": "Project connection",
      "body": "Draw create and read flows for the reading list. Identify where private data is protected and what the user sees when storage is unavailable."
    },
    {
      "heading": "A write with an uncertain outcome",
      "body": [
        "The client sends a create request; the application authenticates the caller, authorizes the list, validates the item, writes the record, and responds. If the database commits but the response is lost, the client cannot infer from its timeout whether the item exists.",
        "Give the logical operation a client-supplied idempotency key scoped to the user and operation. Store the key and outcome with an appropriate atomicity and retention strategy, then test concurrent retries and a retry after a lost response. Document what happens when the key expires."
      ]
    }
  ],
  "check": {
    "question": "Does a client timeout prove a write did not happen?",
    "options": [
      "Yes, the server always rolls back",
      "No; the server may have completed it before the response was lost",
      "Yes, all retries are safe"
    ],
    "answer": 1,
    "feedback": "A timeout can leave the result uncertain."
  },
  "exercise": {
    "prompt": "Why can a blind retry create a duplicate?",
    "hints": [
      "The first request may have succeeded.",
      "How can the same logical operation be recognized?"
    ],
    "solution": "The server may repeat the side effect. Use a properly scoped idempotency design and clear status behavior."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/"
    }
  ]
};

export default lesson;
