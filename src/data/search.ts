import { getPath, lessons } from "./learning";
import { starterChapters, studyGuides } from './library';
import { courseProducts, topicProducts } from './catalog';

// Keep the full search page and the landing-page suggestions in sync as the library grows.
export const searchEntries = [
  {title:'Study guides',description:'Illustrated technology books with worked examples, exercises, solutions, and video references.',type:'Library',href:'/study-guides/',context:'Read online or download PDF',external:false,search:'study guides pdf books illustrated diagrams offline download notes'},
  ...lessons.map((lesson) => ({
    title: lesson.title,
    description: lesson.summary,
    type: "Lesson",
    href: `/learn/${lesson.slug}/`,
    context: getPath(lesson.pathSlug)?.title ?? "Lesson",
    external: false,
    search: [lesson.title, lesson.summary, lesson.prerequisite, ...(lesson.objectives ?? []), getPath(lesson.pathSlug)?.title, ...lesson.sections.flatMap((section) => [section.heading, ...(Array.isArray(section.body) ? section.body : [section.body])])].join(" ").toLowerCase(),
  })),
  ...courseProducts.map((path) => ({
    title: path.title,
    description: path.description,
    type: "Course",
    href: `/paths/${path.slug}/`,
    context: path.status === "preview" ? "Preview course" : "Starter course",
    external: false,
    search: `${path.title} ${path.category} ${path.description} ${path.skills.join(" ")}`.toLowerCase(),
  })),
  ...topicProducts.map(topic => ({ title: topic.title, description: topic.description, type: 'Topic', href: `/topics/${topic.id}/`, context: 'Subject library · chapters in any order', external: false, search: [topic.title,topic.description, ...topic.modules.flatMap(module => module.lessons.map(lesson => lesson.title))].join(' ').toLowerCase() })),
  ...topicProducts.flatMap(course => course.modules.flatMap(module => module.lessons.map(lesson => {
    const chapter = starterChapters.find(item => item.courseId === course.id && item.id === lesson.id);
    const description = chapter?.summary ?? lesson.practice;
    return {
      title: lesson.title,
      description,
      type: 'Topic chapter',
      href: `/topics/${course.id}/${lesson.id}/`,
      context: `${course.title} subject library · ${module.title}`,
      external: false,
      search: [course.title, module.title, lesson.title, description, ...lesson.objectives, lesson.practice].join(' ').toLowerCase(),
    };
  }))),
  ...studyGuides.map(guide => ({ title: guide.title, description: guide.description, type: 'PDF', href: guide.href, context: 'Downloadable study guide', external: false, search: [guide.title,guide.courseId,'pdf study guide notes download'].join(' ').toLowerCase() })),
];
