import { defineConfig } from "astro/config";
import { readFileSync } from "node:fs";
import { loadPrivateRelease } from "./scripts/private-content.mjs";

const curriculum = JSON.parse(readFileSync(new URL("./content-library/curriculum.json", import.meta.url), "utf8"));
const authoredNotes = JSON.parse(readFileSync(new URL("./content-library/lesson-drafts.json", import.meta.url), "utf8"));
const privateRelease = loadPrivateRelease({ curriculum: curriculum.courses, publicTopics: authoredNotes.lessons });
const authoredTopicIds = new Set([...authoredNotes.lessons, ...privateRelease.topics].map((note) => `${note.courseId}/${note.id}`));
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
  vite: {
    plugins: [{
      name: "approved-private-content",
      resolveId(id) { if (id === "virtual:openlearning-private-content") return "\0openlearning-private-content"; },
      load(id) { if (id === "\0openlearning-private-content") return `export default ${JSON.stringify(privateRelease)};`; },
    }],
  },
  output: "static",
  trailingSlash: "always",
  site: process.env.SITE_URL || "https://openlearning.ankit-kotnala12.workers.dev",
  base: process.env.DISHASTACK_BASE || "/",
  redirects: legacyTopicRedirects,
});
