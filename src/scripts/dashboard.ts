import { clearProgress, readProgress, restoreProgressBackup } from "./progress";
import { siteUrl } from "../utils/paths";
import { onPageLoad } from "../utils/page-lifecycle";
import { readSession } from "./auth-state";
import { readSyncStatus } from "./cloud-sync";
import { bindSyncControls } from "./sync-ui";

type DashboardModel = {
  paths: { slug: string; title: string; lessonSlugs: string[]; projectSlug: string; status: string }[];
  lessons: { slug: string; title: string; duration: string; pathSlug: string }[];
  topics: { id: string; legacyId: string; topicId: string; domainId: string; domainTitle: string; title: string; href: string }[];
  projects: { slug: string; title: string }[];
};

onPageLoad((signal) => {
const modelElement = document.querySelector<HTMLScriptElement>("[data-dashboard-model]");
const root = document.querySelector<HTMLElement>("[data-dashboard]");
const gate = document.querySelector<HTMLElement>("[data-dashboard-gate]");
if (modelElement && root) {
  bindSyncControls(root, signal);
  const model = JSON.parse(modelElement.textContent ?? "{}") as DashboardModel;
  const byLesson = new Map(model.lessons.map((lesson) => [lesson.slug, lesson]));
  const byTopic = new Map(model.topics.map((topic) => [topic.id, topic]));
  const byLegacyTopic = new Map(model.topics.map((topic) => [topic.legacyId, topic]));
  const byProject = new Map(model.projects.map((project) => [project.slug, project]));

  const appendLink = (container: HTMLElement, href: string, label: string, meta = "") => {
    const row = document.createElement("a");
    row.className = "saved-item";
    row.href = siteUrl(href);
    const title = document.createElement("strong");
    title.textContent = label;
    row.append(title);
    if (meta) {
      const detail = document.createElement("span");
      detail.textContent = meta;
      row.append(detail);
    }
    container.append(row);
  };

  const showEmpty = (container: HTMLElement, title: string, description: string, href: string, linkLabel: string) => {
    const wrapper = document.createElement("div");
    wrapper.className = "dashboard-empty";
    const strong = document.createElement("strong");
    strong.textContent = title;
    const p = document.createElement("p");
    p.textContent = description;
    const a = document.createElement("a");
    a.className = "text-link";
    a.href = siteUrl(href);
    a.textContent = linkLabel;
    wrapper.append(strong, p, a);
    container.replaceChildren(wrapper);
  };

  const render = () => {
    const signedIn = Boolean(readSession()) && readSyncStatus() !== "expired";
    root.hidden = !signedIn;
    if (gate) gate.hidden = signedIn;
    if (!signedIn) return;
    const progress = readProgress();
    const saveNote = root.querySelector<HTMLElement>("[data-current-save]");
    if (saveNote) saveNote.textContent = readSession() ? "Account progress" : "Stored on this device";
    const lastLesson = progress.lastLesson ? byLesson.get(progress.lastLesson) : undefined;
    const inferredPath = (lastLesson && model.paths.find((path) => path.slug === lastLesson.pathSlug))
      ?? [...progress.startedPaths].reverse().map((slug) => model.paths.find((path) => path.slug === slug)).find(Boolean)
      ?? [...progress.completedLessons].reverse().map((slug) => {
        const lesson = byLesson.get(slug);
        return lesson ? model.paths.find((path) => path.slug === lesson.pathSlug) : undefined;
      }).find(Boolean);
    const latestTopic = [...progress.completedLessons].reverse().map(id => byTopic.get(id) ?? byLegacyTopic.get(id)).find(Boolean);
    const oldLibraryTopicId = progress.lastLibraryCourse ? progress.libraryProgress[progress.lastLibraryCourse] : undefined;
    const rememberedOldTopic = oldLibraryTopicId
      ? model.topics.find(topic => topic.domainId === progress.lastLibraryCourse && topic.topicId === oldLibraryTopicId)
      : undefined;
    const currentPath = progress.lastLearningKind === 'library' || progress.lastLearningKind === 'topic' ? undefined : inferredPath;
    const currentTopic = progress.lastLearningKind === 'topic'
      ? byTopic.get(progress.lastTopic ?? '') ?? latestTopic
      : progress.lastLearningKind === 'library'
        ? rememberedOldTopic ?? latestTopic
        : currentPath ? undefined : latestTopic;

    const title = root.querySelector<HTMLElement>("[data-current-title]");
    const description = root.querySelector<HTMLElement>("[data-current-description]");
    const link = root.querySelector<HTMLAnchorElement>("[data-current-link]");
    const label = root.querySelector<HTMLElement>("[data-current-label]");
    const progressBox = root.querySelector<HTMLElement>("[data-current-progress]");
    const fill = root.querySelector<HTMLElement>("[data-current-fill]");
    const track = root.querySelector<HTMLElement>("[data-current-track]");
    const percentText = root.querySelector<HTMLElement>("[data-current-percent]");
    const countText = root.querySelector<HTMLElement>("[data-current-count]");

    const completedCount = currentPath?.lessonSlugs.filter((slug) => progress.completedLessons.includes(slug)).length ?? 0;
    const nextLesson = currentPath?.lessonSlugs.find((slug) => !progress.completedLessons.includes(slug));
    const rememberedPathLesson = currentPath ? progress.pathProgress[currentPath.slug] : undefined;
    const resumePathLesson = rememberedPathLesson && currentPath?.lessonSlugs.includes(rememberedPathLesson) && !progress.completedLessons.includes(rememberedPathLesson)
      ? byLesson.get(rememberedPathLesson)
      : undefined;
    const shouldResumeLast = Boolean(lastLesson && currentPath?.lessonSlugs.includes(lastLesson.slug) && !progress.completedLessons.includes(lastLesson.slug));
    const lessonToResume = resumePathLesson ?? (shouldResumeLast ? lastLesson : nextLesson ? byLesson.get(nextLesson) : undefined);
    const percent = currentPath ? Math.round((completedCount / Math.max(1, currentPath.lessonSlugs.length)) * 100) : 0;
    if (currentPath) {
      if (title) title.textContent = currentPath.title;
      if (label) label.textContent = "YOUR CURRENT COURSE";
      if (description) description.textContent = lessonToResume ? `Continue with “${lessonToResume.title}”.` : currentPath.status === "preview" ? "You’ve read the available preview. More lessons can be added by the community." : "You’ve completed the lessons. The project is your next step.";
      if (link) {
        link.href = siteUrl(lessonToResume ? `/learn/${lessonToResume.slug}/` : currentPath.status === "preview" ? `/paths/${currentPath.slug}/` : `/projects/${currentPath.projectSlug}/`);
        link.textContent = lessonToResume ? "Continue learning" : currentPath.status === "preview" ? "View course" : "Open course project";
      }
      if (progressBox) progressBox.hidden = false;
      if (fill) fill.style.width = `${percent}%`;
      if (track) track.setAttribute("aria-valuenow", String(percent));
      if (percentText) percentText.textContent = `${percent}%`;
      if (countText) countText.textContent = `${completedCount} of ${currentPath.lessonSlugs.length} lessons`;
    } else if (currentTopic) {
      if (title) title.textContent = currentTopic.title;
      if (label) label.textContent = 'YOUR CURRENT TOPIC';
      if (description) description.textContent = `Pick up your standalone note in ${currentTopic.domainTitle}.`;
      if (link) { link.href = siteUrl(currentTopic.href); link.textContent = 'Continue reading'; }
      if (progressBox) progressBox.hidden = true;
    } else {
      if (title) title.textContent = "Choose a topic or course.";
      if (label) label.textContent = "READY WHEN YOU ARE";
      if (description) description.textContent = "Read about one concept on its own, or follow a guided course from start to finish.";
      if (link) { link.href = siteUrl("/topics/"); link.textContent = "Browse subjects"; }
      if (progressBox) progressBox.hidden = true;
    }

    const countLessons = root.querySelector<HTMLElement>("[data-count-lessons]");
    const countChallenges = root.querySelector<HTMLElement>("[data-count-challenges]");
    const countProjects = root.querySelector<HTMLElement>("[data-count-projects]");
    if (countLessons) countLessons.textContent = String(progress.completedLessons.filter((slug) => byLesson.has(slug) || byTopic.has(slug) || byLegacyTopic.has(slug)).length);
    if (countChallenges) countChallenges.textContent = String(progress.completedChallenges.length);
    if (countProjects) countProjects.textContent = String(progress.completedProjects.filter((slug) => byProject.has(slug)).length);

    const savedList = root.querySelector<HTMLElement>("[data-saved-list]");
    if (savedList) {
      const saved = progress.savedLessons.map(slug => {
        const lesson = byLesson.get(slug);
        if (lesson) return { title: lesson.title, href: `/learn/${lesson.slug}/`, detail: lesson.duration };
        const topic = byTopic.get(slug) ?? byLegacyTopic.get(slug);
        return topic ? { title: topic.title, href: topic.href, detail: `${topic.domainTitle} · Topic` } : undefined;
      }).filter((item): item is NonNullable<typeof item> => Boolean(item));
      if (saved.length) {
        savedList.replaceChildren();
        saved.forEach(item => appendLink(savedList, item.href, item.title, item.detail));
      } else showEmpty(savedList, "Nothing saved yet.", "Save a lesson or topic and it will be waiting here.", "/topics/", "Browse subjects");
    }

    const completedList = root.querySelector<HTMLElement>("[data-completed-list]");
    if (completedList) {
      const completed = [...progress.completedLessons].reverse().map(slug => {
        const lesson = byLesson.get(slug);
        if (lesson) return { title: lesson.title, href: `/learn/${lesson.slug}/`, detail: 'Lesson completed' };
        const topic = byTopic.get(slug) ?? byLegacyTopic.get(slug);
        return topic ? { title: topic.title, href: topic.href, detail: `${topic.domainTitle} · Topic read` } : undefined;
      }).filter((item): item is NonNullable<typeof item> => Boolean(item));
      if (completed.length) {
        completedList.replaceChildren();
        completed.slice(0, 5).forEach(item => appendLink(completedList, item.href, item.title, item.detail));
      } else showEmpty(completedList, "Your reading list will grow here.", "Mark a lesson or topic as read to see it here.", "/topics/", "Choose a subject");
    }

    const projectList = root.querySelector<HTMLElement>("[data-project-list]");
    if (projectList) {
      const completed = progress.completedProjects.map((slug) => byProject.get(slug)).filter((project): project is NonNullable<typeof project> => Boolean(project));
      if (completed.length) {
        projectList.replaceChildren();
        completed.forEach((project) => appendLink(projectList, `/projects/${project.slug}/`, project.title, "Completed"));
      } else showEmpty(projectList, "Your project work starts here.", "Use a project brief to bring several lessons together.", "/projects/", "Browse project briefs");
    }
  };

  const status = root.querySelector<HTMLElement>("[data-backup-status]");
  root.querySelector<HTMLButtonElement>("[data-export-progress]")?.addEventListener("click", () => {
    const payload = { app: "openlearning", version: 1, exportedAt: new Date().toISOString(), progress: readProgress() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "openlearning-progress.json";
    anchor.click();
    URL.revokeObjectURL(url);
    if (status) status.textContent = "Backup downloaded. Keep the file somewhere you can find it.";
  });

  root.querySelector<HTMLInputElement>("[data-import-progress]")?.addEventListener("change", async (event) => {
    const input = event.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    try {
      const restored = restoreProgressBackup(JSON.parse(await file.text()) as unknown);
      if (status) status.textContent = restored ? "Backup restored in this browser." : "This file is not an OpenLearning progress backup.";
    } catch {
      if (status) status.textContent = "The selected file could not be read as a progress backup.";
    }
    input.value = "";
  });

  root.querySelector<HTMLButtonElement>("[data-reset-progress]")?.addEventListener("click", () => {
    const message = readSession() ? "Clear your account progress? This will sync to your account." : "Clear OpenLearning progress saved in this browser?";
    if (window.confirm(message)) clearProgress();
  });
  window.addEventListener("dishastack:progress-change", render, { signal });
  window.addEventListener("storage", render, { signal });
  window.addEventListener("openlearning:session-change", render, { signal });
  window.addEventListener("openlearning:sync-change", render, { signal });
  render();
}
});
