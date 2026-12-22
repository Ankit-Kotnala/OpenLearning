import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-classification-metrics",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Accuracy, Precision and Recall",
  "duration": "22 min",
  "summary": "Use a confusion matrix to understand different kinds of classification errors.",
  "objectives": [
    "Calculate accuracy, precision, and recall from counts",
    "Explain why accuracy alone can be misleading"
  ],
  "prerequisite": "Know classification and held-out evaluation.",
  "sections": [
    {
      "heading": "Four outcomes",
      "body": [
        "For a yes/no classifier, a true positive is a positive case correctly predicted positive; a false positive is a negative case predicted positive. A false negative is a positive case missed, and a true negative is a negative case correctly predicted negative.",
        "The meanings of positive and negative depend on the task. For a study-support flag, define clearly what “positive” represents before calculating metrics."
      ]
    },
    {
      "heading": "Calculate the measures",
      "body": [
        "Accuracy is (true positives + true negatives) divided by all cases. Precision is true positives divided by predicted positives; recall is true positives divided by actual positives.",
        "If a denominator is zero, the corresponding metric is undefined; report that situation rather than dividing by zero or presenting a fabricated score."
      ],
      "code": {
        "language": "text",
        "label": "Example counts",
        "source": "True positives: 8   False positives: 2\nFalse negatives: 1  True negatives: 9\n\nAccuracy = 17/20 = 85%\nPrecision = 8/10 = 80%\nRecall = 8/9 ≈ 88.9%"
      }
    },
    {
      "heading": "Look beyond accuracy",
      "body": [
        "When positives are rare, predicting negative every time can produce high accuracy while missing the cases the system is supposed to find. Examine the confusion matrix and the metric associated with the cost of mistakes.",
        "A lower threshold may identify more positives while increasing false positives. The right tradeoff depends on the task, people affected, and review capacity."
      ]
    },
    {
      "heading": "Report context",
      "body": [
        "A metric describes the evaluated sample. Share the sample size, class balance, threshold, and any uncertainty or relevant subgroup results.",
        "Evaluate on representative held-out data and revisit results after deployment conditions change."
      ]
    }
  ],
  "recap": [
    "Calculate accuracy, precision, and recall from counts",
    "Explain why accuracy alone can be misleading"
  ],
  "check": {
    "question": "If a classifier finds 8 true positives and misses 2 actual positives, what is recall?",
    "options": [
      "80%",
      "20%",
      "100%"
    ],
    "answer": 0,
    "feedback": "Recall is true positives divided by actual positives: 8 / (8 + 2) = 80%."
  },
  "exercise": {
    "prompt": "A model finds 6 true positives, makes 2 false positives, and misses 3 positives. Calculate precision and recall.",
    "hints": [
      "Precision uses predicted positives: true positives plus false positives.",
      "Recall uses actual positives: true positives plus false negatives."
    ],
    "solution": "Precision is 6/8 = 75%. Recall is 6/9, approximately 66.7%."
  },
  "sources": [
    {
      "label": "Google: classification metrics",
      "url": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall"
    }
  ]
};

export default lesson;
