import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "web-testing-and-publishing",
  "pathSlug": "build-your-first-web-app",
  "title": "Test and Share a Web Page",
  "duration": "20 min",
  "summary": "Test a page locally, use a local server, and make deliberate publishing choices.",
  "objectives": [
    "Use a repeatable testing checklist",
    "Explain what changes when a site is published"
  ],
  "prerequisite": "Complete the HTML, CSS, and JavaScript lessons.",
  "sections": [
    {
      "heading": "Test the user journey",
      "body": [
        "Open the page and follow its main paths: read the headings, use every link and button, and try any form. Compare the expected result with what actually happens.",
        "Test keyboard access, focus indicators, narrow screens, zoom, and relevant assistive technology. Automated tools can help, but they do not replace human checks."
      ]
    },
    {
      "heading": "Run a local server when needed",
      "body": [
        "Some browser features behave differently on file URLs. With Python 3 installed, run python3 -m http.server 8000 inside the project folder, then visit http://localhost:8000/. Stop it with Ctrl+C.",
        "Only serve files you intend to expose on your local machine, and check your environment’s network settings. A local server is not a public deployment."
      ]
    },
    {
      "heading": "Prepare to publish",
      "body": [
        "Check that file paths work, the project has no credentials or unwanted personal information, and you have rights to the images and text. Add a README explaining setup and tests.",
        "A static hosting provider can serve HTML, CSS, and JavaScript. Pricing, custom-domain settings, and deployment procedures vary; review the current service terms before choosing."
      ]
    },
    {
      "heading": "Verify the hosted site",
      "body": [
        "After publishing, test the actual URL, subdirectory paths, images, responsive layout, and interaction. A page that works locally can fail when files or base paths differ on the server.",
        "Share only what you intend to make public, and maintain a way to update or remove it."
      ]
    }
  ],
  "recap": [
    "Use a repeatable testing checklist",
    "Explain what changes when a site is published"
  ],
  "check": {
    "question": "Why test the hosted URL after a page works locally?",
    "options": [
      "Local success guarantees every deployment works",
      "Deployed paths or files can differ from the local setup",
      "A hosted site cannot use HTML"
    ],
    "answer": 1,
    "feedback": "Deployment can change paths, configuration, and available files, so verify the actual site."
  },
  "exercise": {
    "prompt": "Your locally working image is missing on a hosted site. What are two checks?",
    "hints": [
      "Inspect the exact file path and capitalization.",
      "Check that the file was included in the published output."
    ],
    "solution": "Check the deployed file path, filename capitalization, and whether the image was published; inspect the browser’s network response."
  },
  "sources": [
    {
      "label": "MDN: publishing your website",
      "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Publishing_your_website"
    },
    {
      "label": "W3C: accessibility evaluation",
      "url": "https://www.w3.org/WAI/test-evaluate/"
    }
  ]
};

export default lesson;
