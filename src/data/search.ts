import { getPath, lessons } from "./learning";
import { studyGuides } from './library';
import { courseProducts, domainProducts, topicProducts } from './catalog';
import { listItemText } from './note-blocks';

// Keep the full search page and the landing-page suggestions in sync as the library grows.
export const searchEntries = [
  {title:'Study guides',description:'Illustrated technology books with worked examples, exercises, solutions, and video references.',type:'Library',href:'/study-guides/',context:'Read online or download PDF',external:false,search:'study guides pdf books illustrated diagrams offline download notes'},
  ...lessons.filter((lesson) => getPath(lesson.pathSlug)?.status === "complete").map((lesson) => ({
    title: lesson.title,
    description: lesson.summary,
    type: "Lesson",
    href: `/learn/${lesson.slug}/`,
    context: getPath(lesson.pathSlug)?.title ?? "Lesson",
    external: false,
    search: [lesson.title, lesson.summary, lesson.prerequisite, ...(lesson.objectives ?? []), getPath(lesson.pathSlug)?.title,
      ...lesson.sections.flatMap(section => [
        section.heading, ...[section.body].flat(), ...listItemText(section.notes),
      ]),
    ].join(" ").toLowerCase(),
  })),
  ...courseProducts.filter((path) => path.status === "complete").map((path) => ({
    title: path.title,
    description: path.description,
    type: "Course",
    href: `/paths/${path.slug}/`,
    context: path.status === "preview" ? "Preview course" : "Starter course",
    external: false,
    search: `${path.title} ${path.category} ${path.description} ${path.skills.join(" ")}`.toLowerCase(),
  })),
  ...domainProducts.map(domain => ({
    title: domain.label,
    description: domain.description,
    type: 'Subject',
    href: `/topics/${domain.id}/`,
    context: `${domain.category} · ${domain.publishedTopics.length} standalone notes`,
    external: false,
    search: [domain.label, domain.title, domain.category, domain.description, ...domain.publishedTopics.map(topic => topic.title), ...domain.plannedTopics.map(topic => topic.title)].join(' ').toLowerCase(),
  })),
  ...topicProducts.map(topic => ({
    title: topic.title,
    description: topic.summary,
    type: 'Topic note',
    href: topic.href,
    context: `${topic.domainTitle} · Read in any order`,
    external: false,
    search: [topic.title, topic.summary, topic.domainTitle, ...topic.objectives,
      ...topic.sections.flatMap(section => [section.heading, ...section.paragraphs, ...listItemText(section.notes)]),
    ].join(' ').toLowerCase(),
  })),
  ...domainProducts.flatMap(domain => domain.plannedTopics.map(topic => ({
    title: topic.title,
    description: topic.objectives.join(' · '),
    type: 'In development',
    href: `/topics/${domain.id}/#in-development`,
    context: `${domain.label} · Planned concept`,
    external: false,
    search: [domain.label, topic.title, ...topic.objectives, topic.practice].join(' ').toLowerCase(),
  }))),
  ...studyGuides.map(guide => ({ title: guide.title, description: guide.description, type: guide.href ? 'PDF' : 'Guide', href: guide.href ?? guide.htmlHref!, context: guide.href ? 'Downloadable study guide' : 'Read online', external: false, search: [guide.title, guide.courseId, 'study guide notes'].join(' ').toLowerCase() })),
];
