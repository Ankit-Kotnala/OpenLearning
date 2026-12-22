import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-evaluation-and-monitoring",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Testing and Monitoring AI Applications",
  "duration": "22 min",
  "summary": "Build representative evaluations, inspect failures, and monitor a system after changes.",
  "objectives": [
    "Design a small representative evaluation set",
    "Distinguish label agreement from factual correctness"
  ],
  "prerequisite": "Complete the earlier lessons on metrics, evidence, and responsible use.",
  "sections": [
    {
      "heading": "Write cases before measuring",
      "body": [
        "Choose cases that represent real tasks and users, including ordinary questions, missing evidence, ambiguous wording, and important failure modes. Keep examples separate from those used to tune prompts or rules.",
        "For each case, document the expected behavior and evidence. Have knowledgeable reviewers resolve ambiguous labels before relying on the result."
      ]
    },
    {
      "heading": "Score and inspect",
      "body": [
        "Compare the system’s observed behavior with the reference label. Agreement is the number of matches divided by the number of reviewed cases; it is only meaningful if the labels and observations are trustworthy.",
        "Report the sample size and inspect errors by category. A small illustrative set cannot establish real-world performance or safety."
      ]
    },
    {
      "heading": "Test the complete system",
      "body": [
        "Check retrieval, source support, format validation, authorization, and the user experience, not just one model response. Compare changes with a baseline on the same held-out cases.",
        "Use human reviewers for nuanced judgments. Decide how to handle disagreement and record limitations, without storing unnecessary personal data."
      ]
    },
    {
      "heading": "Monitor and respond",
      "body": [
        "Monitor useful operational signals and reviewed quality samples after launch. When the data, model, prompt, or product changes, rerun the evaluation.",
        "Define a responsible owner, thresholds for investigation, an escalation path, and a way to pause or roll back a feature if it causes harm."
      ]
    }
  ],
  "recap": [
    "Design a small representative evaluation set",
    "Distinguish label agreement from factual correctness"
  ],
  "check": {
    "question": "An evaluation has 3 matching labels out of 5 examples. What does 60% mean?",
    "options": [
      "Three of five observed labels matched the reference labels",
      "The model is proven correct on 60% of all future questions",
      "The system is safe for every use"
    ],
    "answer": 0,
    "feedback": "The result is agreement on this small set. Its meaning depends on the cases and the quality of both labels."
  },
  "exercise": {
    "prompt": "You compare four reviewed cases: three match the reference label. Calculate agreement and name one limitation.",
    "hints": [
      "Divide matching labels by all reviewed cases.",
      "Think about sample size and the quality of reference labels."
    ],
    "solution": "Agreement is 3/4 = 75% on this set. Four cases are too few to establish general performance, and the result depends on correct, consistent labels."
  },
  "sources": [
    {
      "label": "OpenAI: evaluation best practices",
      "url": "https://platform.openai.com/docs/guides/evaluation-best-practices"
    },
    {
      "label": "NIST: generative AI profile",
      "url": "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence"
    }
  ]
};

export default lesson;
