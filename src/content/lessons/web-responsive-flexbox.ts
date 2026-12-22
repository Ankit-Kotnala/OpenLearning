import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "web-responsive-flexbox",
  "pathSlug": "build-your-first-web-app",
  "title": "Responsive Layout with Flexbox",
  "duration": "22 min",
  "summary": "Use flexible layouts and test content across screen sizes.",
  "objectives": [
    "Use Flexbox for a row or column",
    "Explain why responsive design needs testing"
  ],
  "prerequisite": "Know basic CSS selectors and the box model.",
  "sections": [
    {
      "heading": "Start with the content",
      "body": [
        "A responsive layout adapts to the available space and user settings. Avoid assuming every visitor has the same screen size, text size, or input device.",
        "Begin with readable content and use flexible widths; add layout changes where the content needs them."
      ]
    },
    {
      "heading": "Use Flexbox",
      "body": [
        "Set display: flex on a container to arrange its children along a main axis. The flex-direction property changes that axis; gap adds space between items.",
        "Use flex-wrap when children should move to another line rather than overflow. Grid is useful when you need to manage rows and columns together."
      ],
      "code": {
        "language": "css",
        "label": "Flexible navigation",
        "source": ".nav-links {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}"
      }
    },
    {
      "heading": "Use media queries when needed",
      "body": [
        "A media query can apply rules based on conditions such as viewport width. Choose breakpoints where the content becomes cramped, not only by naming a particular device.",
        "Test with real text, zoom, and translated or longer labels. A layout that fits a screenshot can still fail when content grows."
      ]
    },
    {
      "heading": "Avoid hiding problems",
      "body": [
        "Check for horizontal overflow, clipped text, overlapping controls, and tiny tap targets. Preserve reading order and keyboard access when visual layout changes.",
        "Use relative units where useful and verify contrast and focus indicators at each layout."
      ]
    }
  ],
  "recap": [
    "Use Flexbox for a row or column",
    "Explain why responsive design needs testing"
  ],
  "check": {
    "question": "What does flex-wrap allow flex items to do?",
    "options": [
      "Move onto additional lines when needed",
      "Automatically change HTML into JavaScript",
      "Guarantee all content is accessible"
    ],
    "answer": 0,
    "feedback": "flex-wrap can allow items to wrap; accessibility still needs design and testing."
  },
  "exercise": {
    "prompt": "A navigation row overflows on a narrow screen. Name two things to try.",
    "hints": [
      "Let items use more than one line.",
      "Check padding and available width."
    ],
    "solution": "Allow flex wrapping and review item widths and spacing; test at narrow widths and with longer labels."
  },
  "sources": [
    {
      "label": "MDN: Flexbox",
      "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox"
    }
  ]
};

export default lesson;
