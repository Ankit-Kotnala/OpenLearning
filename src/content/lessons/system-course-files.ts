import type { Lesson } from "../../data/learning";

const lesson: Lesson = {
  "slug": "system-course-files",
  "pathSlug": "system-design-foundations",
  "title": "Design File Sharing",
  "duration": "20–30 min",
  "summary": "Separate metadata, file content, and authorization.",
  "objectives": [
    "Separate metadata, file content, and authorization.",
    "Apply the idea to a practical design"
  ],
  "prerequisite": "Basic programming, networking, and database concepts are helpful.",
  "sections": [
    {
      "heading": "Define the rules",
      "body": "Specify file sizes, ownership, sharing, expiration, retention, and the behavior when access is revoked."
    },
    {
      "heading": "Trace upload and download",
      "body": "A design may store metadata separately from object bytes. Define when an upload is complete and how partial failures are reconciled."
    },
    {
      "heading": "Protect access",
      "body": "A file identifier alone is not authorization. Check identity and permissions for each operation, use appropriate secure transport, and test revocation and recovery."
    },
    {
      "heading": "Separate bytes from metadata",
      "body": [
        "A file-sharing design can store object bytes separately from metadata such as owner, file identifier, size, and access policy. The application authorizes a download and must ensure that any temporary access mechanism has an appropriately limited scope and lifetime.",
        "Consider an interrupted upload, a metadata write that succeeds while the object write fails, and a permission revoked after a link was issued. Define cleanup and recovery for incomplete work. Test access controls and restore procedures with authorized test data."
      ]
    }
  ],
  "check": {
    "question": "Is a file identifier by itself sufficient authorization?",
    "options": [
      "Yes, every identifier grants permission",
      "No; access must follow the sharing policy",
      "Yes, identifiers are always private"
    ],
    "answer": 1,
    "feedback": "Identifiers name resources; authorization decides access."
  },
  "exercise": {
    "prompt": "What if file bytes are stored but metadata is not marked ready?",
    "hints": [
      "The operation partly succeeded.",
      "How can the system detect and reconcile that state?"
    ],
    "solution": "Define a recoverable status, reconciliation or cleanup process, and safe retry behavior."
  },
  "sources": [
    {
      "label": "Further reading",
      "url": "https://sre.google/sre-book/data-integrity/"
    }
  ]
};

export default lesson;
