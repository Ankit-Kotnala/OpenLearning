import { defineConfig } from "astro/config";
import { readFileSync } from "node:fs";

const curriculum = JSON.parse(readFileSync(new URL("./content-library/curriculum.json", import.meta.url), "utf8"));
const legacyTopicRedirects = Object.fromEntries(curriculum.courses.flatMap((topic) => [
  [`/courses/${topic.id}/`, { destination: `/topics/${topic.id}/`, status: 301 }],
  ...topic.modules.flatMap((module) => module.lessons.map((chapter) => [
    `/courses/${topic.id}/${chapter.id}/`,
    { destination: `/topics/${topic.id}/${chapter.id}/`, status: 301 },
  ])),
]));

export default defineConfig({
  output: "static",
  trailingSlash: "always",
  site: process.env.SITE_URL || "https://ankit-kotnala.github.io",
  base: process.env.DISHASTACK_BASE || "/",
  redirects: legacyTopicRedirects,
});
