import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "web-html-document",
  "pathSlug": "build-your-first-web-app",
  "title": "Build an HTML Document",
  "duration": "20 min",
  "summary": "Create a complete HTML document and understand its head and body.",
  "objectives": [
    "Create a valid starter document",
    "Explain the purpose of the title, character set, and viewport"
  ],
  "prerequisite": "Know the roles of HTML, CSS, and JavaScript.",
  "sections": [
    {
      "heading": "Create a file",
      "body": [
        "Create a folder for your project and save a plain-text file named index.html. An HTML document begins with a doctype and an html element. Set the document language to help browsers and assistive technology interpret its content.",
        "The head contains metadata; the body contains the page content. Use a descriptive title so the browser tab and search results can identify the page."
      ]
    },
    {
      "heading": "Set up the head",
      "body": [
        "Declare UTF-8 so the browser can interpret text consistently. The viewport declaration helps a page use the device width on small screens.",
        "Metadata does not replace responsive CSS: layouts and images still need to adapt to the space available."
      ],
      "code": {
        "language": "html",
        "label": "A complete starting page",
        "source": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>My learning journal</title>\n</head>\n<body>\n  <main><h1>My learning journal</h1><p>Welcome!</p></main>\n</body>\n</html>"
      }
    },
    {
      "heading": "Add meaningful content",
      "body": [
        "Use headings, paragraphs, lists, links, and landmarks that describe the content. Put visible main content inside the body and give the page a clear main heading.",
        "Indentation helps people read the file. Browsers can recover from many markup errors, but that recovery does not make invalid or confusing markup a good foundation."
      ]
    },
    {
      "heading": "Open and inspect",
      "body": [
        "Open the file in a browser and make a small edit; save and reload to see the result. Use browser developer tools to inspect the rendered elements.",
        "For features that fetch local files, run a local web server rather than assuming file URLs behave like a hosted site."
      ]
    }
  ],
  "recap": [
    "Create a valid starter document",
    "Explain the purpose of the title, character set, and viewport"
  ],
  "check": {
    "question": "Where does the title shown in a browser tab normally come from?",
    "options": [
      "The document’s title element",
      "A CSS margin",
      "The first image filename"
    ],
    "answer": 0,
    "feedback": "The title element in the head supplies the document title."
  },
  "exercise": {
    "prompt": "Add a page title and a main heading for a page about a hobby. Where does each belong?",
    "hints": [
      "One belongs in the head.",
      "The visible heading belongs in the body."
    ],
    "solution": "Put <title> in the head and an <h1> inside the body’s main content."
  },
  "sources": [
    {
      "label": "MDN: structuring content",
      "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content"
    }
  ]
};

export default lesson;
