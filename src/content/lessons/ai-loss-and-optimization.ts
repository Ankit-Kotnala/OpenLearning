import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-loss-and-optimization",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Loss Functions and Training",
  "duration": "22 min",
  "summary": "See how a training objective guides parameter updates and why it is not the whole evaluation.",
  "objectives": [
    "Explain loss and a training update",
    "Distinguish training loss from held-out performance"
  ],
  "prerequisite": "Understand models and training data.",
  "sections": [
    {
      "heading": "Measure error with a loss",
      "body": [
        "A loss function assigns a number to an individual prediction or set of predictions according to a training objective. For a numerical prediction, absolute error is the absolute difference between prediction and target.",
        "If the target is 10 and the prediction is 7, the absolute error is 3. Different losses emphasize different errors; select one appropriate to the task."
      ]
    },
    {
      "heading": "Update parameters",
      "body": [
        "Optimization searches for parameter values that reduce a chosen objective on the training data. In gradient descent, the gradient indicates a local direction of increasing loss; an update moves in the opposite direction.",
        "The learning rate controls the step size. Too large a step can overshoot or cause unstable training; too small a step may progress slowly. A model may use another optimization procedure."
      ]
    },
    {
      "heading": "Watch training and validation",
      "body": [
        "Training loss alone can fall while performance on new data worsens. Track an appropriate validation measure and investigate data quality, leakage, and overfitting.",
        "An improvement in the chosen loss does not automatically mean better fairness, lower latency, or a safer product."
      ]
    },
    {
      "heading": "Use the correct boundary",
      "body": [
        "Fit parameters and preprocessing using training data; make development choices with validation data. Reserve test data for final evaluation after choices are made.",
        "Record the model version, settings, data provenance, and metric so results can be reproduced and interpreted."
      ]
    }
  ],
  "recap": [
    "Explain loss and a training update",
    "Distinguish training loss from held-out performance"
  ],
  "check": {
    "question": "What is the absolute error for a target of 10 and a prediction of 7?",
    "options": [
      "17",
      "-3",
      "3"
    ],
    "answer": 2,
    "feedback": "Absolute error is the magnitude of the difference: |10 − 7| = 3."
  },
  "exercise": {
    "prompt": "A model’s training loss falls but its validation error rises. What should you investigate?",
    "hints": [
      "Compare behavior on training and unseen cases.",
      "Consider memorization and the data split."
    ],
    "solution": "This can indicate overfitting or a data problem. Inspect the split, leakage, model complexity, and representative validation examples."
  },
  "sources": [
    {
      "label": "Google: linear regression",
      "url": "https://developers.google.com/machine-learning/crash-course/linear-regression"
    }
  ]
};

export default lesson;
