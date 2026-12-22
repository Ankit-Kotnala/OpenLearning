import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-data-preparation",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Preparing Data for a Model",
  "duration": "22 min",
  "summary": "Clean, encode, and scale data without leaking information across splits.",
  "objectives": [
    "Identify missing values and inconsistent data",
    "Fit preprocessing using training data only"
  ],
  "prerequisite": "Understand features and data splits.",
  "sections": [
    {
      "heading": "Inspect before changing",
      "body": [
        "Look for missing values, duplicate records, inconsistent units, impossible values, and labels that disagree with the evidence. Document what a row represents and when each field becomes available.",
        "A missing value can mean different things: an unanswered question is not necessarily zero. Ask why it is missing and consider whether missingness affects some users more than others."
      ]
    },
    {
      "heading": "Choose transformations",
      "body": [
        "A model may need numeric inputs. Categories can be represented with one-hot columns, while numerical features may need scaling depending on the algorithm. Preserve a mapping so the same transformation is applied later.",
        "Scaling is not always necessary for every algorithm. For distance-based models it can matter greatly: a large-unit feature can otherwise dominate a small-unit feature."
      ]
    },
    {
      "heading": "Avoid leaking evaluation data",
      "body": [
        "Split the data before fitting a transformation such as an average used for imputation or a standardization scale. Compute those values from training data, then apply the saved transformation to validation and test examples.",
        "If validation examples influence preprocessing, the evaluation is no longer a clean check of the entire pipeline. Group and time boundaries can also matter."
      ]
    },
    {
      "heading": "Plan for new inputs",
      "body": [
        "Decide how to handle an unseen category, invalid value, or missing field when the system runs. Validate inputs and monitor changes in missingness and feature distributions.",
        "Keep transformations reproducible, and collect only data justified by the task."
      ]
    }
  ],
  "recap": [
    "Identify missing values and inconsistent data",
    "Fit preprocessing using training data only"
  ],
  "check": {
    "question": "Which data should determine a missing-value replacement during model development?",
    "options": [
      "The training set",
      "The final test set and all future users",
      "The test labels only"
    ],
    "answer": 0,
    "feedback": "Learn preprocessing from the training data, then apply it consistently to held-out examples."
  },
  "exercise": {
    "prompt": "A training set has ages 20 and 40, and a held-out case has a missing age. If using the training mean, what value is filled in?",
    "hints": [
      "Use only the two training values.",
      "Add them and divide by two."
    ],
    "solution": "The training mean is 30. Apply that saved value to the held-out case; do not use held-out values to compute it."
  },
  "sources": [
    {
      "label": "Google: categorical data",
      "url": "https://developers.google.com/machine-learning/crash-course/categorical-data"
    },
    {
      "label": "scikit-learn: data leakage",
      "url": "https://scikit-learn.org/stable/common_pitfalls.html"
    }
  ]
};

export default lesson;
