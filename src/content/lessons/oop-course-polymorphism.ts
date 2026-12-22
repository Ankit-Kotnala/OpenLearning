import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "oop-course-polymorphism",
  "pathSlug": "object-oriented-design-foundations",
  "title": "Polymorphism",
  "duration": "15–25 min",
  "summary": "Use a shared capability with interchangeable behavior.",
  "objectives": [
    "Use a shared capability with interchangeable behavior.",
    "Apply the idea to the lending project"
  ],
  "prerequisite": "Familiarity with functions, basic Python, and simple tests is helpful.",
  "sections": [
    {
      "heading": "One request, different policies",
      "body": "A caller asks a policy for a due date without needing to know how that policy calculates it. A fixed-period policy and a calendar-aware policy can differ while honoring the same contract."
    },
    {
      "heading": "Avoid unnecessary hierarchy",
      "body": "A simple, stable choice may be clearer as a conditional. Use polymorphism when variation is meaningful and the shared operation has a real contract."
    },
    {
      "heading": "Validate the boundary",
      "body": "The copy checks that the returned due date is valid before recording a loan, even though the policy has the expected method."
    },
    {
      "heading": "Run a small example",
      "body": "This self-contained example uses Python 3.9 or later. Run it locally and compare its output before changing the values.",
      "code": {
        "language": "python",
        "label": "Two policies, one operation",
        "source": "class ShortLoan:\n    def days(self):\n        return 7\n\nclass StandardLoan:\n    def days(self):\n        return 14\n\ndef describe(policy):\n    return f\"{policy.days()} days\"\n\nfor policy in (ShortLoan(), StandardLoan()):\n    print(describe(policy))",
        "output": "7 days\n14 days"
      }
    }
  ],
  "check": {
    "question": "What is a useful effect of polymorphism?",
    "options": [
      "Every implementation must have identical internal fields",
      "All conditional statements become invalid",
      "No implementation can fail",
      "A caller can use different implementations through a shared contract"
    ],
    "answer": 3,
    "feedback": "A shared behavior can hide implementation variation while keeping the contract visible."
  },
  "exercise": {
    "prompt": "When might a simple conditional be preferable to several classes?",
    "hints": [
      "How much variation exists?",
      "Will the cases change independently?"
    ],
    "solution": "For a small stable set of cases, a clear conditional may be simpler than extra abstractions."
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
