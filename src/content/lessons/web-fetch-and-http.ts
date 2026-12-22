import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "web-fetch-and-http",
  "pathSlug": "build-your-first-web-app",
  "title": "Requests and Fetch",
  "duration": "22 min",
  "summary": "Request data, check the HTTP response, and handle failures.",
  "objectives": [
    "Explain a request, response, and status",
    "Handle unsuccessful responses and network errors"
  ],
  "prerequisite": "Understand JavaScript functions, events, and the browser.",
  "sections": [
    {
      "heading": "Requests and responses",
      "body": [
        "A browser can request a resource from a server. The response includes an HTTP status, headers, and possibly a body. A 404 response means the requested resource was not found; a 2xx response generally indicates success.",
        "HTTP status and network availability are different: receiving an error response is still receiving a response."
      ]
    },
    {
      "heading": "Use fetch carefully",
      "body": [
        "fetch returns a promise. It can resolve for an HTTP error response, so check response.ok or the status before treating the body as successful data. Parsing JSON can also fail. Check that the parsed data has the fields and types your interface expects.",
        "The example assumes a same-origin data.json containing a title and an element with id=\"message\". Run it from a local server so the browser can request that file."
      ],
      "code": {
        "language": "javascript",
        "label": "Fetch a JSON file",
        "source": "async function showTitle() {\n  const message = document.querySelector(\"#message\");\n  try {\n    const response = await fetch(\"./data.json\");\n    if (!response.ok) throw new Error(`HTTP ${response.status}`);\n    const data = await response.json();\n    if (typeof data.title !== \"string\") throw new Error(\"Missing title\");\n    message.textContent = data.title;\n  } catch (error) {\n    message.textContent = \"Could not load the title.\";\n  }\n}\nshowTitle();"
      }
    },
    {
      "heading": "Respect browser boundaries",
      "body": [
        "A different origin may require the server to allow the browser request using CORS. CORS is a browser access mechanism, not a replacement for authentication or server-side authorization.",
        "Never put private API credentials in code delivered to a browser. Users can inspect client-side files."
      ]
    },
    {
      "heading": "Test failure as well as success",
      "body": [
        "Test a valid response, a missing file, malformed JSON, and a network failure. Give users a clear message and avoid presenting stale or partial data as a successful result.",
        "Use developer tools’ Network and Console panels to inspect the request, response status, and errors."
      ]
    }
  ],
  "recap": [
    "Explain a request, response, and status",
    "Handle unsuccessful responses and network errors"
  ],
  "check": {
    "question": "Why should code check response.ok after fetch?",
    "options": [
      "fetch can resolve with an HTTP error response",
      "fetch always rejects on a 404 response",
      "A successful network connection proves the response body is valid JSON"
    ],
    "answer": 0,
    "feedback": "fetch can resolve for HTTP error statuses; check the response and handle parsing failures."
  },
  "exercise": {
    "prompt": "The server responds with 404. What should the interface do?",
    "hints": [
      "The request received an error status.",
      "Avoid displaying a success result."
    ],
    "solution": "Handle the non-success status and show a clear loading error; inspect the path and server response."
  },
  "sources": [
    {
      "label": "MDN: network requests",
      "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Network_requests"
    }
  ]
};

export default lesson;
