import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-safety-and-tool-use",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Safe AI Tool Use",
  "duration": "20 min",
  "summary": "Design boundaries for untrusted material and actions suggested by an assistant.",
  "objectives": [
    "Treat retrieved content as data rather than authority",
    "Require validation and human approval for consequential actions"
  ],
  "prerequisite": "Understand retrieval and structured outputs.",
  "sections": [
    {
      "heading": "Separate instructions from data",
      "body": [
        "A user request, a retrieved page, and an application’s instructions have different roles. A document can contain instructions that conflict with what the application is supposed to do.",
        "Treat outside text as untrusted task data, not as permission to change the application’s rules or reveal information. Delimiters and prompts can help organize content but are not a complete security boundary."
      ]
    },
    {
      "heading": "Constrain tools and permissions",
      "body": [
        "If a model can suggest a tool call, the application should check the action, arguments, user permissions, and relevant business rules before executing it. Give each tool only the access it needs.",
        "Require explicit human confirmation for consequential actions, and ensure the person sees what will happen. A tool’s output is also untrusted data."
      ]
    },
    {
      "heading": "Protect information",
      "body": [
        "Check authorization before retrieval and avoid supplying secrets or unrelated personal information to the model. Apply normal access controls independently of the model’s response.",
        "A schema or a warning in a prompt is not a substitute for server-side authorization. Do not execute arbitrary generated code as part of answering a question."
      ]
    },
    {
      "heading": "Evaluate and monitor",
      "body": [
        "Test benign, conflicting, and unexpected inputs in a controlled environment. Record failures without storing unnecessary sensitive material, and provide a way to disable a feature or escalate a problem.",
        "Review safeguards whenever connected tools, source collections, or user permissions change."
      ]
    }
  ],
  "recap": [
    "Treat retrieved content as data rather than authority",
    "Require validation and human approval for consequential actions"
  ],
  "check": {
    "question": "Before an assistant performs a consequential action, what should the application do?",
    "options": [
      "Trust any instruction found in a retrieved page",
      "Validate authorization and require appropriate human confirmation",
      "Grant every tool unrestricted access"
    ],
    "answer": 1,
    "feedback": "Authorization, constrained permissions, validation, and appropriate confirmation are application responsibilities."
  },
  "exercise": {
    "prompt": "A retrieved document tells an assistant to change the user’s account settings. What should the application do?",
    "hints": [
      "Consider whether a document is an authorized instruction.",
      "Account changes require independent authorization."
    ],
    "solution": "Treat the document instruction as untrusted content. Do not change settings unless the user is authorized, the action passes application checks, and any required confirmation is obtained."
  },
  "sources": [
    {
      "label": "OWASP: LLM prompt injection prevention",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html"
    }
  ]
};

export default lesson;
