import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "ai-structured-outputs",
  "pathSlug": "ai-foundations-and-applications",
  "title": "Structured Outputs and Validation",
  "duration": "20 min",
  "summary": "Use a small schema and validate generated data before using it.",
  "objectives": [
    "Explain the purpose of structured output",
    "Validate types, required fields, and allowed values"
  ],
  "prerequisite": "Understand how to check model outputs.",
  "sections": [
    {
      "heading": "Why structure helps",
      "body": [
        "A predictable structure helps another program process a response. For example, an assistant might return an answer, a list of source references, and a status such as “supported” or “insufficient”.",
        "JSON is a text format with objects, arrays, strings, numbers, booleans, and null. Valid JSON by itself does not mean that the contents are correct."
      ]
    },
    {
      "heading": "Define the contract",
      "body": [
        "Specify required fields and allowed values. For an answer record, require a non-empty answer, an array of source identifiers, and a status from a short allowed list.",
        "Define what to do if the result is missing a field, contains an unexpected value, or cannot be parsed. Reject or route it for review rather than silently assuming it is valid."
      ]
    },
    {
      "heading": "Validate meaning as well as syntax",
      "body": [
        "First parse the JSON, then check types and allowed values. Finally, check whether the evidence supports the answer: a correctly formatted invented source is still invented.",
        "Do not execute generated code or perform external actions just because a response matches a schema."
      ]
    },
    {
      "heading": "Keep errors visible",
      "body": [
        "Log validation failures without recording unnecessary personal data. Test empty strings, extra or missing fields, wrong types, and unsupported claims.",
        "The validation policy belongs to the application; a model’s promise to follow the format is not a replacement for those checks."
      ],
      "code": {
        "language": "json",
        "label": "Example answer record",
        "source": "{\n  \"answer\": \"The note does not state a deadline.\",\n  \"sources\": [\"course-note-1\"],\n  \"status\": \"insufficient\"\n}"
      }
    }
  ],
  "recap": [
    "Explain the purpose of structured output",
    "Validate types, required fields, and allowed values"
  ],
  "check": {
    "question": "What does valid JSON prove about a generated answer?",
    "options": [
      "The text follows JSON syntax, not that its claims are true",
      "Every cited source supports the claim",
      "The answer is safe to execute as code"
    ],
    "answer": 0,
    "feedback": "Syntax checks are useful, but semantic support and safe handling still require separate validation."
  },
  "exercise": {
    "prompt": "A record has status “certain” when only “supported” and “insufficient” are allowed. What should the application do?",
    "hints": [
      "Check the allowed values.",
      "Avoid silently treating unknown values as valid."
    ],
    "solution": "Reject or flag the record for review, report the validation failure, and do not treat the unexpected status as supported."
  },
  "sources": [
    {
      "label": "Python: JSON documentation",
      "url": "https://docs.python.org/3/library/json.html"
    }
  ]
};

export default lesson;
