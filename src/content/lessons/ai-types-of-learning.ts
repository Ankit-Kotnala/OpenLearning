import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-types-of-learning",
  "pathSlug": "ai-foundations-and-applications",
  "title": "How Machine Learning Works",
  "duration": "18 min",
  "summary": "Make sense of examples, training, predictions, and different learning tasks.",
  "objectives": [
    "Explain training and prediction in plain language",
    "Distinguish supervised and unsupervised learning"
  ],
  "prerequisite": "Start with Introduction to AI.",
  "sections": [
    {
      "heading": "Learning from examples",
      "body": [
        "Machine learning is a way to build a model that uses patterns in data to make predictions or produce outputs. A model is one component in a larger application, and its usefulness depends on the task and the data.",
        "During training, an algorithm adjusts model parameters using examples and an objective. During inference, the trained model processes a new input. Using a model does not necessarily change its parameters."
      ]
    },
    {
      "heading": "Supervised learning",
      "body": [
        "Supervised examples pair inputs with a target, also called a label. A system might use details of past support requests and their manually assigned categories to predict a category for a new request.",
        "The label must represent something available for past training examples. A label can contain mistakes or reflect historical decisions, so it needs review."
      ]
    },
    {
      "heading": "Other ways to learn",
      "body": [
        "Unsupervised methods look for structure in data without a target label for each example; clustering similar articles is one example. Reinforcement learning uses feedback from actions and outcomes in an environment.",
        "These categories describe how a system learns, not a guarantee about accuracy or fairness. Generative models can be trained using more than one approach."
      ]
    },
    {
      "heading": "From prediction to decision",
      "body": [
        "An output is not automatically an action. A model can suggest a category while a person reviews uncertain or consequential cases.",
        "Check the model with examples it did not train on, compare it with a simple baseline, and monitor whether it helps in the intended setting."
      ]
    }
  ],
  "recap": [
    "Explain training and prediction in plain language",
    "Distinguish supervised and unsupervised learning"
  ],
  "check": {
    "question": "Which stage uses a trained model to process a new input?",
    "options": [
      "Labeling the training data",
      "Inference",
      "Choosing a file name"
    ],
    "answer": 1,
    "feedback": "Inference applies the trained model to an input; training adjusts model parameters."
  },
  "exercise": {
    "prompt": "A team has examples of messages paired with categories and wants to suggest a category for new messages. What kind of learning is this, and what should happen when a suggestion is uncertain?",
    "hints": [
      "Are the training examples paired with labels?",
      "A suggestion does not have to trigger an automatic action."
    ],
    "solution": "This is supervised learning. Evaluate it on held-out examples and send uncertain suggestions to a person for review."
  },
  "sources": [
    {
      "label": "Google: machine learning overview",
      "url": "https://developers.google.com/machine-learning/crash-course"
    }
  ]
};

export default lesson;
