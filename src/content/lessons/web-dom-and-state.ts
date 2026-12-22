import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "web-dom-and-state",
  "pathSlug": "build-your-first-web-app",
  "title": "Update the Page with JavaScript",
  "duration": "22 min",
  "summary": "Select elements, respond to events, and keep interface state accessible.",
  "objectives": [
    "Describe the DOM and an event listener",
    "Keep a button’s state and controlled content in sync"
  ],
  "prerequisite": "Understand HTML, JavaScript functions, and events.",
  "sections": [
    {
      "heading": "Work with the DOM",
      "body": [
        "The browser exposes the document as a tree of objects called the DOM. JavaScript can select an element, read its attributes, and update its text or state.",
        "Make sure the element exists before using it. A script at the end of the body or a deferred external script can run after the markup is available."
      ]
    },
    {
      "heading": "Listen for an event",
      "body": [
        "An event listener runs a function when an event occurs. A native button supports keyboard activation as well as pointer clicks.",
        "Use textContent for plain text supplied by users or other untrusted sources; do not treat untrusted text as HTML."
      ]
    },
    {
      "heading": "Keep state consistent",
      "body": [
        "A show/hide button should update the content’s hidden property, its own label, and aria-expanded consistently. aria-controls can identify the controlled element.",
        "Do not announce a state that contradicts what is visible. Check both the collapsed and expanded states with keyboard and assistive technology."
      ],
      "code": {
        "language": "javascript",
        "label": "Toggle a tip",
        "source": "const button = document.querySelector(\"#tip-toggle\");\nconst tip = document.querySelector(\"#tip\");\nbutton.addEventListener(\"click\", () => {\n  const isOpen = button.getAttribute(\"aria-expanded\") === \"true\";\n  button.setAttribute(\"aria-expanded\", String(!isOpen));\n  button.textContent = isOpen ? \"Show tip\" : \"Hide tip\";\n  tip.hidden = isOpen;\n});"
      }
    },
    {
      "heading": "Test interactions",
      "body": [
        "Test the initial state, repeated clicks, keyboard activation, and the visible focus indicator. Check the console for errors when selectors do not match.",
        "This code expects a button with id=\"tip-toggle\" and an element with id=\"tip\". The project example supplies the matching markup."
      ]
    }
  ],
  "recap": [
    "Describe the DOM and an event listener",
    "Keep a button’s state and controlled content in sync"
  ],
  "check": {
    "question": "Which property is appropriate for inserting untrusted plain text?",
    "options": [
      "innerHTML without validation",
      "The CSS selector",
      "textContent"
    ],
    "answer": 2,
    "feedback": "textContent treats the value as text rather than parsing it as HTML."
  },
  "exercise": {
    "prompt": "A button says “Hide tip” while the tip is hidden. What needs to change?",
    "hints": [
      "Compare label, aria-expanded, and hidden.",
      "They must describe the same state."
    ],
    "solution": "Update the label and aria-expanded to indicate the collapsed state, or show the tip if it is meant to be expanded; keep all three in sync."
  },
  "sources": [
    {
      "label": "MDN: the DOM",
      "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting"
    },
    {
      "label": "W3C: accessibility tutorials",
      "url": "https://www.w3.org/WAI/tutorials/"
    }
  ]
};

export default lesson;
