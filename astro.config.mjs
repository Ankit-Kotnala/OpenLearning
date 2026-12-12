import { defineConfig } from "astro/config";
import { readFileSync } from "node:fs";

const curriculum = JSON.parse(readFileSync(new URL("./content-library/curriculum.json", import.meta.url), "utf8"));
const authoredNotes = JSON.parse(readFileSync(new URL("./content-library/lesson-drafts.json", import.meta.url), "utf8"));
const authoredTopicIds = new Set(authoredNotes.lessons.map((note) => `${note.courseId}/${note.id}`));
const legacyTopicRedirects = Object.fromEntries(curriculum.courses.flatMap((domain) => [
  [`/courses/${domain.id}/`, { destination: `/topics/${domain.id}/`, status: 301 }],
  ...domain.modules.flatMap((module) => module.lessons.map((topic) => [
    `/courses/${domain.id}/${topic.id}/`,
    {
      destination: authoredTopicIds.has(`${domain.id}/${topic.id}`)
        ? `/topics/${domain.id}/${topic.id}/`
        : `/topics/${domain.id}/#in-development`,
      status: 301,
    },
  ])),
]));

export default defineConfig({
  output: "static",
  trailingSlash: "always",
  site: process.env.SITE_URL || "https://openlearning.ankit-kotnala12.workers.dev",
  base: process.env.DISHASTACK_BASE || "/",
  redirects: legacyTopicRedirects,
});
