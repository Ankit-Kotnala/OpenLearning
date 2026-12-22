import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-regression-evaluation",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Evaluating Numeric Predictions",
  "duration": "20 min",
  "summary": "Calculate regression error and understand what an average can hide.",
  "objectives": [
    "Calculate mean absolute error",
    "Explain why error units and outliers matter"
  ],
  "prerequisite": "Know regression and held-out evaluation.",
  "sections": [
    {
      "heading": "Measure in useful units",
      "body": [
        "Regression predicts a number. An error is the prediction minus the observed value; absolute error removes its sign. Mean absolute error (MAE) is the average of these absolute differences.",
        "If delivery-time errors are 2, 3, and 4 minutes in magnitude, MAE is (2 + 3 + 4) / 3 = 3 minutes. Its units are the same as the target."
      ]
    },
    {
      "heading": "Compare with alternatives",
      "body": [
        "Mean squared error averages squared errors, so large errors have more influence. Root mean squared error returns to the target’s units after taking the square root.",
        "No single metric is always best. Compare a model with a simple baseline and use measures that reflect the actual cost of mistakes."
      ]
    },
    {
      "heading": "Look at the distribution",
      "body": [
        "An average can hide a small number of very large errors or systematic underestimation. Inspect individual cases, residuals, relevant groups, and performance across the range of target values.",
        "Use representative held-out cases and report sample size. Do not assume an error of three minutes has the same impact in every application."
      ]
    },
    {
      "heading": "Handle uncertainty honestly",
      "body": [
        "A prediction is an estimate, not a guarantee. If an application displays a range, evaluate how it behaves rather than presenting it as a promise.",
        "Monitor whether new inputs differ from the evaluated data and revisit the model when the environment changes."
      ]
    }
  ],
  "recap": [
    "Calculate mean absolute error",
    "Explain why error units and outliers matter"
  ],
  "check": {
    "question": "What is the MAE for absolute errors of 2, 3, and 4 minutes?",
    "options": [
      "9 minutes",
      "3 minutes",
      "3 squared minutes"
    ],
    "answer": 1,
    "feedback": "MAE is (2 + 3 + 4) / 3 = 3 minutes."
  },
  "exercise": {
    "prompt": "Two predictions are 8 and 13; the actual values are 10 and 10. Calculate MAE.",
    "hints": [
      "Calculate each absolute error.",
      "Average those two values."
    ],
    "solution": "The absolute errors are 2 and 3, so MAE is (2 + 3) / 2 = 2.5."
  },
  "sources": [
    {
      "label": "Google: regression loss",
      "url": "https://developers.google.com/machine-learning/crash-course/linear-regression"
    }
  ]
};

export default lesson;
