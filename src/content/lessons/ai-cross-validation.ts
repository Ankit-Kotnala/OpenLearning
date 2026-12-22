import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-cross-validation",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Cross-Validation and Model Selection",
  "duration": "20 min",
  "summary": "Use repeated training and validation splits while protecting the final test set.",
  "objectives": [
    "Describe k-fold cross-validation",
    "Recognize when group or time-aware splits are needed"
  ],
  "prerequisite": "Understand training, validation, and test data.",
  "sections": [
    {
      "heading": "Why use more than one split",
      "body": [
        "One train-validation split may give a noisy estimate when the dataset is small. In k-fold cross-validation, partition the development data into k folds; train on k−1 folds and validate on the remaining fold, rotating the validation fold.",
        "Summarize the results and their variation. This uses the available development data more fully, but it does not turn an unrepresentative dataset into a representative one."
      ]
    },
    {
      "heading": "Keep the test set separate",
      "body": [
        "Set aside the final test set before development when the data permits. Use cross-validation on the remaining development data for candidate comparisons and choices.",
        "After selection, fit the chosen approach as appropriate and evaluate on the independent test set. Repeatedly changing the design in response to test results can make that estimate optimistic."
      ]
    },
    {
      "heading": "Respect groups and time",
      "body": [
        "Random folds are not always safe. Related records from the same person or organization can leak information across folds; future observations can leak into training for a forecasting task.",
        "Choose group-aware or time-aware splitting when it matches the real prediction setting. Some datasets are too small to support reliable group estimates."
      ]
    },
    {
      "heading": "Include preprocessing inside each fold",
      "body": [
        "For each training fold, fit preprocessing using that fold’s training portion only, then apply it to the validation portion. A pipeline can help ensure the same steps are repeated.",
        "Report how the split was formed, the number of cases, and uncertainty or variation rather than only the highest score."
      ]
    }
  ],
  "recap": [
    "Describe k-fold cross-validation",
    "Recognize when group or time-aware splits are needed"
  ],
  "check": {
    "question": "What rotates in ordinary k-fold cross-validation?",
    "options": [
      "Which fold is used for validation",
      "The final test set becomes training data on every run",
      "The labels are randomly changed"
    ],
    "answer": 0,
    "feedback": "Each fold serves as validation once while the remaining folds train the model."
  },
  "exercise": {
    "prompt": "You have several records per student. What split issue should you consider?",
    "hints": [
      "Related records can look similar.",
      "Consider whether the goal is to predict for new students."
    ],
    "solution": "Keep a student’s related records together when evaluating performance for new students, and use an appropriate group-aware split."
  },
  "sources": [
    {
      "label": "scikit-learn: cross-validation",
      "url": "https://scikit-learn.org/stable/modules/cross_validation.html"
    }
  ]
};

export default lesson;
