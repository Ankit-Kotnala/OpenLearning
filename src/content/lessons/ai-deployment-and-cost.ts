import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-deployment-and-cost",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Deploying and Monitoring AI Features",
  "duration": "20 min",
  "summary": "Plan latency, cost, reliability, and responsible monitoring for an AI feature.",
  "objectives": [
    "Identify operational costs and failure modes",
    "Plan monitoring, rollback, and review"
  ],
  "prerequisite": "Complete the lessons on evaluation and safe tool use.",
  "sections": [
    {
      "heading": "Map the complete request",
      "body": [
        "A request can include retrieval, a model call, validation, and human review. Each step adds potential latency, cost, and failure modes; measure the complete user journey.",
        "Provider pricing and limits differ and change. Estimate usage with current terms, input and output size, peak traffic, retries, and storage rather than assuming a fixed cost."
      ]
    },
    {
      "heading": "Design for failures",
      "body": [
        "Set timeouts and bounded retries, and choose a useful fallback when the model or a dependency is unavailable. Do not silently bypass authorization or evidence checks during a failure.",
        "Plan for quotas and concurrency. A cached response may be inappropriate if it is stale or belongs to another user; respect permissions and retention."
      ]
    },
    {
      "heading": "Monitor quality and operations",
      "body": [
        "Track operational signals such as error rate and latency, and review a representative sample of outcomes for support, usability, and important errors. Protect sensitive data and limit logs.",
        "Input distributions, source documents, model versions, and user expectations can change. A healthy uptime metric does not prove answer quality."
      ]
    },
    {
      "heading": "Assign ownership and a response",
      "body": [
        "Name an owner, define investigation thresholds and a process for user reports, and rehearse disabling or rolling back the feature. Reevaluate after changes to the model, retrieval, prompt, or tools.",
        "Document the intended use and limitations so reviewers and users understand when human judgment is needed."
      ]
    }
  ],
  "recap": [
    "Identify operational costs and failure modes",
    "Plan monitoring, rollback, and review"
  ],
  "check": {
    "question": "Why monitor reviewed answer quality as well as uptime?",
    "options": [
      "Uptime proves every answer is correct",
      "Quality never changes after launch",
      "A system can be available while producing unsupported answers"
    ],
    "answer": 2,
    "feedback": "Operational availability and answer quality are different properties that both need attention."
  },
  "exercise": {
    "prompt": "A model service is unavailable. What is a responsible fallback for a source-based assistant?",
    "hints": [
      "Preserve access and evidence controls.",
      "Do not claim the model answered successfully."
    ],
    "solution": "Show a clear unavailable message or offer authorized search without generation. Do not invent an answer or bypass permission checks."
  },
  "sources": [
    {
      "label": "Google: production ML systems",
      "url": "https://developers.google.com/machine-learning/crash-course/production-ml-systems"
    },
    {
      "label": "NIST: AI risk management framework",
      "url": "https://www.nist.gov/itl/ai-risk-management-framework"
    }
  ]
};

export default lesson;
