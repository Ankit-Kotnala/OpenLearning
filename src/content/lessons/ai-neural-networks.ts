import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-neural-networks",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Neural Networks in Plain Language",
  "duration": "18 min",
  "summary": "Understand inputs, layers, parameters, and why model outputs need evaluation.",
  "objectives": [
    "Describe a neural network as a parameterized model",
    "Distinguish training from using the trained model"
  ],
  "prerequisite": "Understand features and training.",
  "sections": [
    {
      "heading": "A network is a model",
      "body": [
        "A neural network is a model made from connected mathematical operations with adjustable parameters. It transforms inputs through one or more layers to produce an output.",
        "Different architectures are suited to different tasks. A network is not a guarantee of understanding, accuracy, or suitability for a specific user problem."
      ]
    },
    {
      "heading": "Training adjusts parameters",
      "body": [
        "During training, the system compares outputs with a training objective and uses an optimization procedure to adjust parameters. Repeated examples and updates can reduce the chosen loss on the training set.",
        "The quality of the result depends on data, objective, model design, and evaluation. A lower training loss does not prove good performance on new data."
      ]
    },
    {
      "heading": "Inference uses the model",
      "body": [
        "At inference time, an application supplies input and receives an output from the trained model. This is separate from training; a single request does not automatically retrain the model.",
        "A provider or application may store or use data according to its settings and terms, so check those separately rather than assuming a universal retention policy."
      ]
    },
    {
      "heading": "Evaluate the system around it",
      "body": [
        "The interface, data pipeline, output checks, and human review all affect the outcome. Measure the whole system on tasks that represent how people actually use it.",
        "Start with a simple baseline and select a network only if it provides a justified benefit."
      ]
    }
  ],
  "recap": [
    "Describe a neural network as a parameterized model",
    "Distinguish training from using the trained model"
  ],
  "check": {
    "question": "What does training typically adjust in a neural network?",
    "options": [
      "Its model parameters",
      "The user’s browser settings",
      "The labels of every future input"
    ],
    "answer": 0,
    "feedback": "Training adjusts model parameters to reduce a specified training objective."
  },
  "exercise": {
    "prompt": "Why is a low training loss not enough to launch a model?",
    "hints": [
      "The model may behave differently on unseen data.",
      "Consider evaluation, real use, and people affected."
    ],
    "solution": "It might overfit or fail on representative users. Evaluate on held-out data, compare with a baseline, and inspect important errors."
  },
  "sources": [
    {
      "label": "Google: machine learning crash course",
      "url": "https://developers.google.com/machine-learning/crash-course"
    }
  ]
};

export default lesson;
