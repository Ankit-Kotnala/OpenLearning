import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-ml-task-types",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Classification, Regression and Clustering",
  "duration": "20 min",
  "summary": "Choose a task type by the kind of result you need.",
  "objectives": [
    "Distinguish classification, regression, and clustering",
    "Identify when a simple rule may be enough"
  ],
  "prerequisite": "Understand inputs, labels, and predictions.",
  "sections": [
    {
      "heading": "Classification chooses a category",
      "body": [
        "Classification predicts a category, such as whether a support message is a billing question or a technical question. A model can return a score and an application can apply a threshold to decide when to suggest a category.",
        "The threshold is a product decision: sending a message to the wrong queue and asking a person to review it can have different costs."
      ]
    },
    {
      "heading": "Regression predicts a number",
      "body": [
        "Regression predicts a numeric value, such as an estimated delivery time in minutes. Predictions are estimates, not guarantees; a useful interface can communicate uncertainty or a range when appropriate.",
        "Evaluate errors in the units and context that matter. Being wrong by 10 minutes may be acceptable for one task and harmful for another."
      ]
    },
    {
      "heading": "Clustering groups similar examples",
      "body": [
        "Clustering groups items using similarities in their features without a predefined label for every example. For instance, you could explore whether articles cluster by topic.",
        "A cluster is not automatically a meaningful or fair category. Inspect examples, document how the features were chosen, and ask whether the grouping is useful."
      ]
    },
    {
      "heading": "Rules can be a baseline",
      "body": [
        "If a requirement is a fixed calculation or a small set of clear conditions, normal code may be simpler and more reliable than machine learning.",
        "Compare the proposed model with that baseline on the same examples and account for the cost of collecting and maintaining data."
      ]
    }
  ],
  "recap": [
    "Distinguish classification, regression, and clustering",
    "Identify when a simple rule may be enough"
  ],
  "check": {
    "question": "Predicting whether a support ticket is about billing or login is usually what kind of task?",
    "options": [
      "Regression",
      "Clustering",
      "Classification"
    ],
    "answer": 2,
    "feedback": "The target is a category, so classification is the natural framing."
  },
  "exercise": {
    "prompt": "Classify each task: predict a delivery time, suggest a ticket category, and group similar documents without labels.",
    "hints": [
      "Is the output a number, an existing category, or a group?",
      "A grouping task need not have predefined labels."
    ],
    "solution": "Delivery time is regression; ticket category is classification; grouping similar unlabeled documents is clustering."
  },
  "sources": [
    {
      "label": "Google: machine learning crash course",
      "url": "https://developers.google.com/machine-learning/crash-course"
    }
  ]
};

export default lesson;
