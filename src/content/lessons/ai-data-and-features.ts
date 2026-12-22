import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-data-and-features",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Training Data and Features",
  "duration": "20 min",
  "summary": "Understand examples, features, labels, consent, and data quality.",
  "objectives": [
    "Identify examples, features, and labels",
    "Recognize how missing or unrepresentative data affects a model"
  ],
  "prerequisite": "Know the difference between training and inference.",
  "sections": [
    {
      "heading": "Examples, features, and labels",
      "body": [
        "A dataset contains examples. A feature is information available to the model, while a label is the target in a supervised task. A message’s length could be a feature and its reviewed category could be a label.",
        "For prediction on a new message, use only information that would be available at that time. A later resolution outcome may accidentally reveal the answer."
      ]
    },
    {
      "heading": "Quality before quantity",
      "body": [
        "Inspect missing values, duplicates, inconsistent labels, and changes in collection methods. An incorrect label teaches the wrong target; duplicated records can make an evaluation appear more convincing than it is.",
        "Document what each field means and how it was collected. Keep a small sample that another reviewer can understand without exposing private information."
      ]
    },
    {
      "heading": "Represent the intended users",
      "body": [
        "Data drawn from one language, location, or time period may not represent everyone who will use the system. Review coverage and, when lawful and appropriate, compare results across relevant groups.",
        "A model trained on last year’s examples can also fail when the underlying situation changes. A representative sample is a goal to test, not a promise."
      ]
    },
    {
      "heading": "Respect data rights",
      "body": [
        "Collect only data needed for the task, establish an appropriate lawful basis and permissions, and follow applicable retention and deletion requirements. Avoid sending secrets or personal records to a provider without a reviewed reason.",
        "Access controls, documentation, and minimization support responsible use. They do not make data automatically suitable for every future purpose."
      ]
    }
  ],
  "recap": [
    "Identify examples, features, and labels",
    "Recognize how missing or unrepresentative data affects a model"
  ],
  "check": {
    "question": "Which field is a label when training a supervised ticket classifier?",
    "options": [
      "A random file name",
      "The reviewed category for each training ticket",
      "The display color of the application"
    ],
    "answer": 1,
    "feedback": "The label is the known target the model is trained to predict."
  },
  "exercise": {
    "prompt": "For a model that estimates daily library visits, name one possible feature, its label, and one data-quality question.",
    "hints": [
      "A feature must be available before the prediction.",
      "A label is the historical value you want to predict."
    ],
    "solution": "A possible feature is the day of the week, the label is the recorded number of visits, and a quality question is whether counts are missing or collected consistently."
  },
  "sources": [
    {
      "label": "Google: machine learning crash course",
      "url": "https://developers.google.com/machine-learning/crash-course"
    },
    {
      "label": "NIST: AI risk management framework",
      "url": "https://www.nist.gov/itl/ai-risk-management-framework"
    }
  ]
};

export default lesson;
