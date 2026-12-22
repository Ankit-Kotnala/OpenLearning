import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-agents-and-workflows",
  "pathSlug": "ai-foundations-and-applications",
  "title": "AI Agents and Tool Workflows",
  "duration": "20 min",
  "summary": "Understand multi-step tool workflows, limits, and independent authorization.",
  "objectives": [
    "Describe a tool-using workflow",
    "Identify approval and resource boundaries"
  ],
  "prerequisite": "Understand safe AI tool use and structured output.",
  "sections": [
    {
      "heading": "A workflow can use tools",
      "body": [
        "An application may let a model propose a sequence of actions, such as searching an approved collection and then drafting a summary. The application decides which tools exist and how to execute a valid request.",
        "The model’s proposal is data for the application to validate, not an authorization decision. A simple fixed workflow may be more predictable than an open-ended loop."
      ]
    },
    {
      "heading": "Set boundaries",
      "body": [
        "Give tools the minimum permissions needed, validate arguments and user identity, and enforce access rules outside the model. Treat tool results and external content as untrusted.",
        "Require meaningful human confirmation before consequential actions and show the exact operation. Do not expose secrets or allow unrestricted generated code execution."
      ]
    },
    {
      "heading": "Limit time and cost",
      "body": [
        "Define a maximum number of steps, timeouts, retries, and a fallback when a tool fails or results are ambiguous. Repeated tool calls can add latency and expense.",
        "Make errors visible and stop when the task cannot be completed safely; avoid infinite retries or pretending a failed action succeeded."
      ]
    },
    {
      "heading": "Evaluate the whole workflow",
      "body": [
        "Test ordinary cases, missing results, permission denials, conflicting external content, and failed tools. Check whether the final output and every action respected the intended policy.",
        "Log enough to investigate issues without collecting unnecessary sensitive data, and provide an owner and escalation path."
      ]
    }
  ],
  "recap": [
    "Describe a tool-using workflow",
    "Identify approval and resource boundaries"
  ],
  "check": {
    "question": "Who must enforce whether a user can invoke a connected tool?",
    "options": [
      "Any retrieved document",
      "The application and its authorization controls",
      "The model’s confident wording"
    ],
    "answer": 1,
    "feedback": "The application must validate identity, permissions, and action arguments independently of the model."
  },
  "exercise": {
    "prompt": "A search tool times out repeatedly. What should a bounded workflow do?",
    "hints": [
      "Consider a retry limit.",
      "The user needs an honest result."
    ],
    "solution": "Stop or fall back after the defined limit, report that the search did not complete, and avoid presenting an unverified answer as a successful result."
  },
  "sources": [
    {
      "label": "OWASP: prompt injection prevention",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html"
    }
  ]
};

export default lesson;
