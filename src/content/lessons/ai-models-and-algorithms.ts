import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-models-and-algorithms",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Choosing a Machine Learning Model",
  "duration": "22 min",
  "summary": "Compare simple model families and their trade-offs for a defined task.",
  "objectives": [
    "Describe linear models, trees, and nearest-neighbor approaches",
    "Compare a model with an appropriate baseline"
  ],
  "prerequisite": "Know classification, regression, and features.",
  "sections": [
    {
      "heading": "Different approaches to the same task",
      "body": [
        "A linear model combines input features with learned weights. Depending on the task and formulation, it can predict a number or produce a score used for classification.",
        "A decision tree makes a sequence of feature-based splits. A nearest-neighbor method compares a new example with similar training examples; its behavior depends on the distance measure and feature scales."
      ]
    },
    {
      "heading": "Choose what the situation needs",
      "body": [
        "Start with the problem, available data, evaluation criteria, and a simple baseline. Consider interpretability requirements, inference speed, maintenance, training cost, and performance on meaningful groups.",
        "No model family is best for every dataset. A complicated method can still fail if labels, data coverage, or problem framing are poor."
      ]
    },
    {
      "heading": "Compare fairly",
      "body": [
        "Use the same appropriate data splits and task metric when comparing candidates. Fit each candidate’s preprocessing only on its training split, and record settings.",
        "Use validation data for choices; keep an independent test set for a final estimate. For small datasets, a suitable cross-validation strategy may give a more stable comparison."
      ]
    },
    {
      "heading": "Inspect errors",
      "body": [
        "Look at examples the model gets wrong as well as aggregate scores. Ask whether the errors have different consequences and whether a human can review uncertain cases.",
        "Select a model only when its benefits justify the full workflow and its risks."
      ]
    }
  ],
  "recap": [
    "Describe linear models, trees, and nearest-neighbor approaches",
    "Compare a model with an appropriate baseline"
  ],
  "check": {
    "question": "What should drive the choice of an ML model?",
    "options": [
      "The longest model name",
      "The task, data, evaluation results, and operating constraints",
      "Parameter count alone"
    ],
    "answer": 1,
    "feedback": "Model selection depends on task-specific evidence and practical constraints."
  },
  "exercise": {
    "prompt": "A simple rule and a complex model score similarly on representative validation cases. What else should you compare?",
    "hints": [
      "Consider implementation and operational costs.",
      "Inspect the type and consequences of their errors."
    ],
    "solution": "Compare error types, latency, maintenance, explainability, and risk. The simpler approach may be preferable if the added complexity provides no useful benefit."
  },
  "sources": [
    {
      "label": "Google: ML crash course",
      "url": "https://developers.google.com/machine-learning/crash-course"
    }
  ]
};

export default lesson;
