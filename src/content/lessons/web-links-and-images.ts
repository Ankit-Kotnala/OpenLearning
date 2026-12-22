import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "web-links-and-images",
  "pathSlug": "build-your-first-web-app",
  "title": "Links, Images and File Paths",
  "duration": "20 min",
  "summary": "Connect pages and add images with meaningful alternatives.",
  "objectives": [
    "Distinguish links from buttons",
    "Write useful alternative text and relative paths"
  ],
  "prerequisite": "Create an HTML document.",
  "sections": [
    {
      "heading": "Navigate with a link",
      "body": [
        "An anchor with an href takes the user to another location, such as another page or a section on the current page. A button is for an action such as showing a tip.",
        "Link text should describe the destination. “Read the project brief” is more useful out of context than several identical links named “click here”."
      ]
    },
    {
      "heading": "Understand relative paths",
      "body": [
        "A relative path is resolved from the current document or base URL. For example, images/park.jpg refers to a file in an images folder relative to the page. A leading slash refers to the site root.",
        "Test links after deployment as well as locally: a site hosted in a subdirectory may need different root paths."
      ]
    },
    {
      "heading": "Use images thoughtfully",
      "body": [
        "The img element needs a source and an alt attribute. For an informative image, write a concise alternative that conveys its purpose in context. For a purely decorative image, use an empty alt value.",
        "Do not put essential information only in an image. Use images you have permission to use, and provide appropriate attribution when required."
      ],
      "code": {
        "language": "html",
        "label": "A linked image and a page link",
        "source": "<img src=\"images/park.jpg\" alt=\"A tree-lined path through a city park\">\n<p><a href=\"projects.html\">Read about my projects</a></p>"
      }
    },
    {
      "heading": "Check the result",
      "body": [
        "Test with images disabled, inspect keyboard access, and confirm links lead to the expected destination. A broken image or vague alternative can hide useful information.",
        "Resize images appropriately and avoid unnecessarily large downloads. The right alternative depends on why the image appears."
      ]
    }
  ],
  "recap": [
    "Distinguish links from buttons",
    "Write useful alternative text and relative paths"
  ],
  "check": {
    "question": "What is the purpose of alternative text for an informative image?",
    "options": [
      "Replace all surrounding page text",
      "Convey the image’s relevant meaning when it cannot be seen",
      "Provide a secret keyword for styling"
    ],
    "answer": 1,
    "feedback": "Alternative text communicates the image’s purpose in context."
  },
  "exercise": {
    "prompt": "A decorative border image adds no information. What alt value is appropriate?",
    "hints": [
      "Does the image convey information?",
      "Decorative images can be skipped by assistive technology."
    ],
    "solution": "Use alt=\"\" for a purely decorative image so it does not add redundant spoken content."
  },
  "sources": [
    {
      "label": "W3C: image alternatives",
      "url": "https://www.w3.org/WAI/tutorials/images/"
    },
    {
      "label": "MDN: creating hyperlinks",
      "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Creating_links"
    }
  ]
};

export default lesson;
