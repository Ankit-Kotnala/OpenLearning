import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "oop-course-events-and-observers",
  "pathSlug": "object-oriented-design-foundations",
  "title": "Events and Observers",
  "duration": "15–25 min",
  "summary": "Separate a state change from optional reactions.",
  "objectives": [
    "Separate a state change from optional reactions.",
    "Apply the idea to the lending project"
  ],
  "prerequisite": "Familiarity with functions, basic Python, and simple tests is helpful.",
  "sections": [
    {
      "heading": "Separate the reaction",
      "body": "A completed loan might trigger a message or update a display. That reaction is separate from the rule that makes the copy available again."
    },
    {
      "heading": "Decide what failure means",
      "body": "An in-process observer can fail after the state changed. Define whether the caller sees that failure and whether any retry can repeat the reaction."
    },
    {
      "heading": "Project extension",
      "body": "The example does not implement durable events. Design a callback contract first, then test a failing observer and document what happens to the completed loan."
    }
  ],
  "check": {
    "question": "What must an event design specify?",
    "options": [
      "That all observers always succeed",
      "That every callback is durable",
      "When reactions run and how failures or repeated delivery are handled",
      "That a listener never needs access control"
    ],
    "answer": 2,
    "feedback": "Timing and failure behavior are part of an event contract."
  },
  "exercise": {
    "prompt": "Why is an in-process callback not automatically durable?",
    "hints": [
      "What happens when the process exits?",
      "Was the event stored independently?"
    ],
    "solution": "Without a durable store and delivery design, the callback or pending reaction can be lost on process failure."
  },
  "sources": [
    {
      "label": "Python: classes",
      "url": "https://docs.python.org/3/tutorial/classes.html"
    },
    {
      "label": "Dev.java: objects and classes",
      "url": "https://dev.java/learn/language/oop/classes/"
    }
  ]
};

export default lesson;
