import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "web-css-basics",
  "pathSlug": "build-your-first-web-app",
  "title": "CSS Selectors and the Box Model",
  "duration": "22 min",
  "summary": "Style elements and reason about the space they occupy.",
  "objectives": [
    "Explain selectors and the cascade",
    "Distinguish content, padding, border, and margin"
  ],
  "prerequisite": "Understand HTML elements and attributes.",
  "sections": [
    {
      "heading": "Connect CSS to HTML",
      "body": [
        "A CSS rule selects elements and assigns properties. A class selector such as .card can style any element with class=\"card\". CSS may live in a style element or a linked stylesheet.",
        "Keep content meaningful without relying only on appearance. A heading should be a heading in the markup, not just a large-looking paragraph."
      ]
    },
    {
      "heading": "Understand the cascade",
      "body": [
        "When rules conflict, the browser resolves them using factors including origin, importance, specificity, and order. A more specific matching selector can override a less specific one in the same cascade context.",
        "Inspect computed styles in developer tools to find the rule that actually applies rather than repeatedly adding overrides."
      ]
    },
    {
      "heading": "Think in boxes",
      "body": [
        "An element has content, padding, a border, and margin. Padding sits inside the border; margin creates space outside it. With box-sizing: border-box, declared width includes padding and border.",
        "Use flexible units and test narrow screens. Margin behavior can vary with layout, so inspect the actual page."
      ],
      "code": {
        "language": "css",
        "label": "A simple card",
        "source": "* { box-sizing: border-box; }\n.card {\n  max-width: 30rem;\n  padding: 1rem;\n  border: 1px solid #777;\n  margin: 1rem 0;\n}"
      }
    },
    {
      "heading": "Make changes deliberately",
      "body": [
        "Change one property at a time and inspect the result. Check text contrast, visible focus, and readability when zoomed.",
        "Use browser tools to inspect box dimensions and overridden declarations; visual testing complements code review."
      ]
    }
  ],
  "recap": [
    "Explain selectors and the cascade",
    "Distinguish content, padding, border, and margin"
  ],
  "check": {
    "question": "Which area lies between content and the border?",
    "options": [
      "Margin",
      "The browser address bar",
      "Padding"
    ],
    "answer": 2,
    "feedback": "Padding is inside the border; margin is outside it."
  },
  "exercise": {
    "prompt": "A card needs more space between its text and border. Which property is a good starting point?",
    "hints": [
      "The desired space is inside the border.",
      "Consider the box model."
    ],
    "solution": "Increase padding on the card, then inspect the layout at different screen sizes."
  },
  "sources": [
    {
      "label": "MDN: CSS box model",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Introduction"
    }
  ]
};

export default lesson;
