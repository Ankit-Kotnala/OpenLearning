import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-bias-and-fairness",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Bias, Fairness and Human Review",
  "duration": "20 min",
  "summary": "Identify sources of unequal performance and design a review process.",
  "objectives": [
    "Describe sources of bias in data and evaluation",
    "Propose a human review and an escalation path"
  ],
  "prerequisite": "Understand features, labels, and evaluation metrics.",
  "sections": [
    {
      "heading": "Where problems can enter",
      "body": [
        "Data can reflect unequal access, past decisions, missing groups, labeling mistakes, or measurement differences. These problems can affect a model even when the model does not use an obvious sensitive field.",
        "Fairness depends on the people affected and the setting. There is no single metric that proves a system is fair in every sense."
      ]
    },
    {
      "heading": "Inspect the whole workflow",
      "body": [
        "Compare outcomes and error rates across relevant groups when it is lawful, appropriate, and statistically meaningful. Small samples can produce unstable estimates, so report counts and uncertainty.",
        "A subgroup result can identify a problem to investigate, but it does not explain the cause by itself. Ask affected people and domain experts about context."
      ]
    },
    {
      "heading": "Make review meaningful",
      "body": [
        "A human reviewer needs relevant evidence, enough time, the ability to disagree, and a way to correct or escalate a result. Simply placing a person in the loop does not guarantee good decisions.",
        "Avoid using an assistant as the final authority for high-impact decisions. Define what happens when the system is uncertain or evidence is missing."
      ]
    },
    {
      "heading": "Document and revisit",
      "body": [
        "Record intended use, known limitations, data collection, evaluation results, and who is responsible for acting on issues. Revisit the evaluation when users, data, or the task change.",
        "Privacy and fairness work together: collect and retain sensitive information only when there is a justified, lawful need and an appropriate protection plan."
      ]
    }
  ],
  "recap": [
    "Describe sources of bias in data and evaluation",
    "Propose a human review and an escalation path"
  ],
  "check": {
    "question": "What makes human review meaningful?",
    "options": [
      "A reviewer approves every output without reading it",
      "The reviewer can see evidence, disagree, and escalate",
      "The model labels its own answers fair"
    ],
    "answer": 1,
    "feedback": "Review requires evidence, time, authority to disagree, and a path to resolve problems."
  },
  "exercise": {
    "prompt": "An assistant performs well overall but frequently misreads one language variety. Name two next steps.",
    "hints": [
      "Look at representative examples and sample size.",
      "Include affected users and provide an escalation path."
    ],
    "solution": "Inspect and measure errors on representative examples, involve speakers in review, and provide a way to report or correct failures before expanding use."
  },
  "sources": [
    {
      "label": "NIST: AI risk management framework",
      "url": "https://www.nist.gov/itl/ai-risk-management-framework"
    }
  ]
};

export default lesson;
