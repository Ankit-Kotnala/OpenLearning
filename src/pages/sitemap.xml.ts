import type { APIRoute } from "astro";
import { studyGuides } from "../data/library";
import { domainProducts, topicProducts } from "../data/catalog";
import { lessons, paths, projects } from "../data/learning";
import { canonicalUrl } from "../utils/seo";

export const prerender = true;

const publicPages = [
  "/",
  "/about/",
  "/topics/",
  "/paths/",
  "/practice/",
  "/projects/",
  "/contributors/",
  "/contribute/",
  "/study-guides/",
];

const contentPages = [
  ...paths.filter((path) => path.status !== "coming-soon").map((path) => `/paths/${path.slug}/`),
  ...lessons.filter((lesson) => paths.find((path) => path.slug === lesson.pathSlug)?.status !== "coming-soon").map((lesson) => `/learn/${lesson.slug}/`),
  ...projects.filter((project) => paths.find((path) => path.slug === project.pathSlug)?.status !== "coming-soon").map((project) => `/projects/${project.slug}/`),
  ...studyGuides.flatMap((guide) => guide.htmlHref ? [guide.htmlHref] : []),
  ...domainProducts.map(domain => `/topics/${domain.id}/`),
  ...topicProducts.map(topic => topic.href),
];

const escapeXml = (value: string) => value
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&apos;");

export const GET: APIRoute = () => {
  const locations = [...new Set([...publicPages, ...contentPages])]
    .map((path) => `  <url><loc>${escapeXml(canonicalUrl(path))}</loc></url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations}\n</urlset>\n`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
