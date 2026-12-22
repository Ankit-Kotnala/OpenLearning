import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-requirements",
  "pathSlug": "system-design-foundations",
  "title": "Define the Requirements",
  "duration": "20–30 min",
  "summary": "Turn an open-ended request into a scoped design problem.",
  "objectives": [
    "Turn an open-ended request into a scoped design problem.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Start with users",
      "body": "Name the users, important actions, and what the system must do. Separate a minimum viable scope from features that can wait. Ask about privacy, accessibility, and who operates the service."
    },
    {
      "heading": "Make quality measurable",
      "body": "Describe latency, availability, recovery, and cost goals with a measurement boundary and time window. Label unknown values as assumptions instead of presenting them as facts."
    },
    {
      "heading": "Project connection",
      "body": "The final project reviews a small reading-list service and uses a local worksheet. No cloud account or live deployment is required."
    },
    {
      "heading": "A worked scope",
      "body": [
        "A reading-list service might let a signed-in reader add a book, view their own items, and remove an item. Public profiles, recommendations, and importing a catalogue can wait. This limits the first design to three operations and makes ownership an explicit requirement.",
        "For a quality target, the team might state that 99.9% of eligible reads should succeed in a rolling 30-day window. Agree what counts as eligible, how success is measured, and whether maintenance is included. This is an illustrative target, not a promise that a proposed design achieves it."
      ]
    }
  ],
  "check": {
    "question": "Why state assumptions in a design?",
    "options": [
      "They make uncertainty visible and help others validate the decision",
      "They guarantee the design is correct",
      "They replace user requirements"
    ],
    "answer": 0,
    "feedback": "Explicit assumptions can be checked and revised."
  },
  "exercise": {
    "prompt": "Name one functional and one quality requirement for a reading list.",
    "hints": [
      "What can a user do?",
      "How should the service behave?"
    ],
    "solution": "A user can add a book; a quality requirement might define the proportion of successful reads over a stated window."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://sre.google/sre-book/service-level-objectives/"
    }
  ]
};

export default lesson;
