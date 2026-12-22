import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-split-data",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Training, Validation and Test Data",
  "duration": "20 min",
  "summary": "Keep evaluation separate from training and avoid leaking answers.",
  "objectives": [
    "Describe training, validation, and test sets",
    "Identify information leakage in a simple example"
  ],
  "prerequisite": "Understand examples, features, and labels.",
  "sections": [
    {
      "heading": "Why keep examples apart?",
      "body": [
        "A model can perform well on examples it has seen and still fail on new ones. Split available data so evaluation can test a model on examples not used to fit it.",
        "The training set fits model parameters. A validation set helps compare choices during development. A final test set provides a separate estimate after choices are made."
      ]
    },
    {
      "heading": "Use the right split for the problem",
      "body": [
        "Random splitting is not always appropriate. For a time-based prediction, training on earlier periods and evaluating on later periods can better reflect the intended use.",
        "Keep related records together when the same person or event could otherwise appear in both training and test sets. A split must match the way the system will be used."
      ]
    },
    {
      "heading": "Avoid leakage",
      "body": [
        "Leakage occurs when training or model selection uses information that would not legitimately be available for the decision being evaluated. An example is including a ticket’s final resolution as a feature for routing that ticket when it first arrives.",
        "Fit preprocessing steps using the training data, then apply those fitted steps to validation and test data. Do not calculate normalization statistics using the entire dataset before splitting."
      ]
    },
    {
      "heading": "Protect the final test",
      "body": [
        "Repeatedly tuning against the test set turns it into another development set and can make the reported result too optimistic. Keep a final set separate, and obtain fresh representative data when needed.",
        "A good test score is evidence for the evaluated sample, not proof that future data or every group will behave the same way."
      ]
    }
  ],
  "recap": [
    "Describe training, validation, and test sets",
    "Identify information leakage in a simple example"
  ],
  "check": {
    "question": "Which set should be kept for a final evaluation after model choices are made?",
    "options": [
      "The training set",
      "The same few examples used for every tuning decision",
      "A held-out test set"
    ],
    "answer": 2,
    "feedback": "A held-out test set gives a separate estimate after development choices are made."
  },
  "exercise": {
    "prompt": "A model routes a support ticket when it first arrives. Is the ticket’s final resolution a valid input feature at that moment? Why?",
    "hints": [
      "Ask when the resolution becomes known.",
      "Future information can leak the answer."
    ],
    "solution": "No. The final resolution is not available at arrival; using it would leak future information and make evaluation misleading."
  },
  "sources": [
    {
      "label": "Google: dividing datasets",
      "url": "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets"
    }
  ]
};

export default lesson;
