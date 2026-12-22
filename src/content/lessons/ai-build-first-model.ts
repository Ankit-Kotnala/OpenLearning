import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-build-first-model",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Train Your First Model",
  "duration": "30 min",
  "summary": "Run a small classifier, evaluate it on held-out examples, and compare it with a baseline.",
  "objectives": [
    "Train a simple classifier using Python 3",
    "Compare predictions on held-out examples with a baseline"
  ],
  "prerequisite": "Understand classification, data splits, and baselines. Install Python 3 to run the example locally.",
  "sections": [
    {
      "heading": "Set up a small experiment",
      "body": [
        "We will classify an activity as short or long using its duration in minutes. The labels and values are invented to make the steps easy to inspect; they do not describe real users or establish a useful product.",
        "The training examples are separate from the held-out test examples. For a real task, define labels carefully, collect representative authorized data, and use a validation set for model choices before a final test."
      ]
    },
    {
      "heading": "Learn from the training data",
      "body": [
        "The example is a nearest-centroid classifier. For each label, it calculates the average duration of the training examples with that label. These averages are the learned values, or centroids.",
        "To predict a new duration, the program chooses the label whose centroid is closest. If distances tie, this simple example uses the first label in the training order; a real system should specify and test its tie policy."
      ]
    },
    {
      "heading": "Run and examine the code",
      "body": [
        "Copy the code into first-classifier.py and run python3 first-classifier.py (or py first-classifier.py on Windows). It needs only the Python 3 standard installation and does not call an AI service.",
        "The model correctly labels two of three held-out cases. An always-short baseline also gets two of three correct, so this tiny test does not show an improvement over the baseline."
      ],
      "code": {
        "language": "python",
        "label": "first-classifier.py",
        "source": "\"\"\"Train and evaluate a tiny nearest-centroid classifier using Python 3.\n\nThe made-up examples illustrate the mechanics, not real-world performance.\n\"\"\"\n\nTRAINING = [(10, \"short\"), (20, \"short\"), (50, \"long\"), (60, \"long\")]\nTEST = [(18, \"short\"), (38, \"short\"), (52, \"long\")]\n\n\ndef fit_centroids(examples):\n    \"\"\"Learn the average training value for each label.\"\"\"\n    groups = {}\n    for minutes, label in examples:\n        groups.setdefault(label, []).append(minutes)\n    return {label: sum(values) / len(values) for label, values in groups.items()}\n\n\ndef predict(centroids, minutes):\n    \"\"\"Choose the label with the closest learned average.\"\"\"\n    return min(centroids, key=lambda label: abs(minutes - centroids[label]))\n\n\ndef main():\n    centroids = fit_centroids(TRAINING)\n    predictions = [predict(centroids, minutes) for minutes, _ in TEST]\n    model_correct = sum(prediction == label for prediction, (_, label) in zip(predictions, TEST))\n    baseline_correct = sum(label == \"short\" for _, label in TEST)\n    print(f\"Centroids: {centroids}\")\n    print(f\"Predictions: {', '.join(predictions)}\")\n    print(f\"Model accuracy: {model_correct}/{len(TEST)}\")\n    print(f\"Always-short baseline: {baseline_correct}/{len(TEST)}\")\n\n\nif __name__ == \"__main__\":\n    main()",
        "output": "Centroids: {'short': 15.0, 'long': 55.0}\nPredictions: short, long, long\nModel accuracy: 2/3\nAlways-short baseline: 2/3"
      }
    },
    {
      "heading": "Interpret the result carefully",
      "body": [
        "The test has only three made-up examples. Do not change the model in response to these test results and then reuse the same test to claim a final performance estimate. Experiment on training and validation examples, then evaluate once on a separate representative test set.",
        "A useful real-world assessment also considers different errors, data quality, affected groups, and whether a simple rule solves the task better. This example teaches a process, not a production-ready model."
      ]
    }
  ],
  "recap": [
    "Training learns a value for each class from training examples.",
    "Compare predictions and a simple baseline on held-out data; a tiny synthetic test cannot establish real-world performance."
  ],
  "check": {
    "question": "What does this three-case experiment show about the model and the baseline?",
    "options": [
      "The model is proven safe for every task",
      "They both get two out of three test cases correct",
      "The model gets every test case correct"
    ],
    "answer": 1,
    "feedback": "Both the model and the always-short baseline correctly classify two of the three illustrative test cases."
  },
  "exercise": {
    "prompt": "The test example of 38 minutes is labeled short but predicted long. What does that tell you, and should you tune against this test case repeatedly?",
    "hints": [
      "Compare 38 with the two learned centroids, 15 and 55.",
      "Think about what happens when the test set is used for model choices."
    ],
    "solution": "38 is closer to the long centroid, 55, so the model predicts long and misses the short label. Use separate validation data to investigate changes and keep an independent test set for the final estimate."
  },
  "sources": [
    {
      "label": "Google: dividing datasets",
      "url": "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets"
    }
  ]
};

export default lesson;
