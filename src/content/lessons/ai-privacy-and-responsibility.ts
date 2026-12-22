import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-privacy-and-responsibility",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Privacy and Responsible AI",
  "duration": "18 min",
  "summary": "Limit data exposure and plan for human accountability throughout a feature’s life.",
  "objectives": [
    "Apply data minimization to an AI feature",
    "Identify ownership, consent, and paths for correction"
  ],
  "prerequisite": "Understand safe AI tool use.",
  "sections": [
    {
      "heading": "Collect only what is needed",
      "body": [
        "Identify the purpose of each input before collecting it. Prefer synthetic or redacted examples for development and evaluation when they are sufficient.",
        "Avoid sending secrets, personal information, or proprietary material to a service unless the use is authorized and the service’s controls and terms are appropriate."
      ]
    },
    {
      "heading": "Know the data lifecycle",
      "body": [
        "Document where data travels, who can access it, how long it is retained, and how a person can request correction or deletion when applicable. Provider and product settings differ.",
        "Logging full prompts or responses can expose information even when the original feature seemed harmless. Limit access and retention for logs too."
      ]
    },
    {
      "heading": "Assign responsibility",
      "body": [
        "Name an owner for the feature, its evidence, and incidents. Explain to users when AI is involved, what it is intended to do, and how they can report a problem.",
        "People need a way to contest consequential outcomes and receive meaningful human review. Accessibility and inclusion should be part of the design and testing."
      ]
    },
    {
      "heading": "Reassess as the system changes",
      "body": [
        "Changing the data, audience, model, or connected tools can change the risk. Revisit privacy, security, quality, and fairness together throughout the product lifecycle.",
        "Use policies and qualified advice appropriate to the organization and jurisdiction; a single checklist cannot settle every obligation."
      ]
    }
  ],
  "recap": [
    "Apply data minimization to an AI feature",
    "Identify ownership, consent, and paths for correction"
  ],
  "check": {
    "question": "Which is an example of data minimization?",
    "options": [
      "Store every user message indefinitely just in case",
      "Use a synthetic test case when real personal data is unnecessary",
      "Send all account details with every question"
    ],
    "answer": 1,
    "feedback": "Use only information necessary for the stated purpose, and protect it throughout its lifecycle."
  },
  "exercise": {
    "prompt": "Your team wants to log complete student questions to debug a study assistant. Suggest a lower-exposure approach.",
    "hints": [
      "Can the problem be reproduced with synthetic examples?",
      "Consider access and retention for any necessary logs."
    ],
    "solution": "Use synthetic or redacted cases where possible. If limited logs are necessary and authorized, restrict access and retention and document why they are needed."
  },
  "sources": [
    {
      "label": "NIST: AI risk management framework",
      "url": "https://www.nist.gov/itl/ai-risk-management-framework"
    },
    {
      "label": "NIST: generative AI profile",
      "url": "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence"
    }
  ]
};

export default lesson;
