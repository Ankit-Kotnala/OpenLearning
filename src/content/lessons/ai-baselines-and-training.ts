import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-baselines-and-training",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Baselines, Training and Overfitting",
  "duration": "20 min",
  "summary": "Compare a model with a simple starting point and understand overfitting.",
  "objectives": [
    "Explain why a baseline matters",
    "Recognize signs of overfitting"
  ],
  "prerequisite": "Understand training and held-out data.",
  "sections": [
    {
      "heading": "Set a baseline",
      "body": [
        "A baseline is a simple reference that answers the same task. It could be a human-written rule, an existing workflow, or a model that always predicts the most common category.",
        "A more complex model is useful only if it improves the relevant outcome enough to justify its costs and risks. Compare alternatives on the same representative evaluation set."
      ]
    },
    {
      "heading": "What training changes",
      "body": [
        "During training, a learning algorithm adjusts parameters to reduce a chosen error or loss on training examples. The loss is a training objective; it is not automatically the same as the user-facing measure of success.",
        "Keep track of the data, model version, features, and settings so the experiment can be understood and repeated."
      ]
    },
    {
      "heading": "Recognize overfitting",
      "body": [
        "An overfit model learns details that do not generalize well beyond its training examples. One warning sign is much better performance on training data than on representative validation data.",
        "More complex models, repeated tuning, or leakage can make this worse. Simpler models, more appropriate data, and careful validation can help; none is a guaranteed fix."
      ]
    },
    {
      "heading": "Choose based on the task",
      "body": [
        "Compare relevant errors, runtime, maintenance, and behavior across groups. The lowest training loss or largest model is not necessarily the best product choice.",
        "Retest after changing data, prompts, model versions, or thresholds, and keep the final test set separate from ordinary tuning."
      ]
    }
  ],
  "recap": [
    "Explain why a baseline matters",
    "Recognize signs of overfitting"
  ],
  "check": {
    "question": "Why compare a model with a simple baseline?",
    "options": [
      "To see whether its added complexity provides useful improvement",
      "To prove the model is fair in every situation",
      "To avoid evaluating on new data"
    ],
    "answer": 0,
    "feedback": "A baseline shows whether a more complex approach improves on a simpler alternative."
  },
  "exercise": {
    "prompt": "A classifier scores 99% on training data and 65% on representative validation data. What concern should you investigate?",
    "hints": [
      "Compare the two results.",
      "Check the split and whether the model is memorizing details."
    ],
    "solution": "The large gap can indicate overfitting or a data problem. Inspect the split and leakage, compare with a baseline, and evaluate simpler alternatives."
  },
  "sources": [
    {
      "label": "Google: datasets and overfitting",
      "url": "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets"
    }
  ]
};

export default lesson;
