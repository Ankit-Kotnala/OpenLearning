import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-api",
  "pathSlug": "system-design-foundations",
  "title": "Define an API Contract",
  "duration": "20–30 min",
  "summary": "Specify inputs, outputs, errors, and access rules.",
  "objectives": [
    "Specify inputs, outputs, errors, and access rules.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Describe behavior",
      "body": "An API contract includes operations, validation, responses, errors, and compatibility expectations. Show a success case and an invalid or unavailable case."
    },
    {
      "heading": "Separate identity and permission",
      "body": "Authentication establishes identity; authorization determines whether that identity can perform an action. A valid session does not grant access to every user’s data."
    },
    {
      "heading": "Project connection",
      "body": "Define who can create and read a private reading list, and what the API returns when an item is missing or access is denied."
    },
    {
      "heading": "A concrete contract",
      "body": [
        "A create operation might accept a title and return an item identifier when a valid signed-in user owns the target list. An empty title is a validation error. A caller without permission must not learn the private item’s contents merely by knowing its identifier.",
        "Document status codes and response fields for success, invalid input, permission failure, and dependency failure. Decide whether forbidden and missing resources have the same public response for this product. Describe retry behavior and test the contract through the actual client and server."
      ]
    }
  ],
  "check": {
    "question": "What does authorization decide?",
    "options": [
      "Whether a browser can display HTML",
      "Whether an identity may perform an action on a resource",
      "Whether all requests have the same latency"
    ],
    "answer": 1,
    "feedback": "Authorization evaluates permission for the requested operation."
  },
  "exercise": {
    "prompt": "Why is an item identifier alone insufficient to access a private list?",
    "hints": [
      "A name is not a permission.",
      "Consider the caller’s identity."
    ],
    "solution": "The service must authorize the caller for the requested resource; knowing an identifier is not sufficient."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://sre.google/sre-book/service-level-objectives/"
    }
  ]
};

export default lesson;
