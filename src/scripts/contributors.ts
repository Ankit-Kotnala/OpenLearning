import { onPageLoad } from "../utils/page-lifecycle";
import { siteUrl } from "../utils/paths";

type Contribution = {
  entityType: string;
  entityId: string;
  label: string;
  courseIds: string[];
  role: string;
  confidence: string;
  sourceType: string;
  sourceTitle: string;
  sourceUrl: string;
  occurredAt: string;
};
type Person = {
  login: string;
  name: string;
  avatarUrl: string;
  profileUrl: string;
  contributions: Contribution[];
};
type ContributorResponse = { contributors: Person[]; syncedAt: string | null };

function apiOrigin(): string | null {
  try {
    const url = new URL((import.meta.env.PUBLIC_API_URL ?? "").trim());
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    return (url.protocol === "https:" || (local && url.protocol === "http:")) && !url.username && !url.password ? url.origin : null;
  } catch { return null; }
}

function trustedUrl(value: string, hosts: string[]): string | null {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && hosts.includes(url.hostname) ? url.href : null;
  } catch { return null; }
}

function requestUrl(courseId?: string, entityId?: string): string | null {
  const origin = apiOrigin();
  if (!origin) return null;
  const url = new URL("/api/contributors", origin);
  if (courseId) url.searchParams.set("courseId", courseId);
  if (entityId) url.searchParams.set("entityId", entityId);
  return url.href;
}

function entityHref(item: Contribution): string | null {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.entityId)) return null;
  if (item.entityType === "lesson") return siteUrl(`/learn/${item.entityId}/`);
  const course = item.courseIds.find((id) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id));
  if (item.entityType === "chapter" && course) return siteUrl(`/courses/${course}/${item.entityId}/`);
  if (item.entityType === "course") return siteUrl(`/courses/${item.entityId}/`);
  if (item.entityType === "practice" && course) return siteUrl(`/practice/?course=${encodeURIComponent(course)}`);
  if (course) return siteUrl(`/courses/${course}/`);
  return item.entityType === "platform" ? siteUrl("/") : null;
}

function roleText(role: string): string {
  if (role === "pull-request-author") return "Authored changes to";
  if (role === "commit-author") return "Committed changes to";
  if (role === "reviewer" || role === "manual-reviewer") return "Reviewed changes to";
  if (role === "manual-author") return "Authored";
  return "Contributed to";
}

function dateText(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat(undefined, { month: "short", year: "numeric" }).format(date);
}

function createPerson(person: Person, compact = false): HTMLElement {
  const article = document.createElement(compact ? "li" : "article");
  article.className = compact ? "contributor-directory-item" : "contributor-entry";
  const header = document.createElement("div");
  header.className = "contributor-entry-person";
  const imageUrl = trustedUrl(person.avatarUrl, ["avatars.githubusercontent.com", "githubusercontent.com"]);
  if (imageUrl) {
    const image = document.createElement("img");
    image.src = imageUrl;
    image.alt = "";
    image.loading = "lazy";
    image.width = 40;
    image.height = 40;
    header.append(image);
  }
  const identity = document.createElement("div");
  const profileUrl = trustedUrl(person.profileUrl, ["github.com"]);
  const name = document.createElement("a");
  name.className = "contributor-name";
  name.textContent = person.name || person.login;
  name.href = profileUrl ?? "https://github.com/";
  name.target = "_blank";
  name.rel = "noreferrer";
  const handle = document.createElement("span");
  handle.className = "contributor-handle";
  handle.textContent = `@${person.login}`;
  identity.append(name, handle);
  header.append(identity);
  article.append(header);

  const work = document.createElement("ul");
  work.className = "contributor-work-list";
  const contributions = person.contributions.slice(0, compact ? 6 : 8);
  for (const item of contributions) {
    const row = document.createElement("li");
    const link = document.createElement("a");
    link.href = trustedUrl(item.sourceUrl, ["github.com"]) ?? "https://github.com/";
    link.target = "_blank";
    link.rel = "noreferrer";
    const contentUrl = entityHref(item);
    const description = document.createElement("span");
    description.textContent = `${roleText(item.role)} `;
    if (contentUrl) {
      const content = document.createElement("a");
      content.href = contentUrl;
      content.textContent = item.label;
      content.className = "contributor-content-link";
      description.append(content);
    } else {
      description.append(document.createTextNode(item.label));
    }
    link.textContent = item.sourceTitle || "GitHub contribution";
    row.append(description, link);
    const when = dateText(item.occurredAt);
    if (when) {
      const time = document.createElement("span");
      time.className = "contributor-date";
      time.textContent = when;
      row.append(time);
    }
    work.append(row);
  }
  if (work.childElementCount) article.append(work);
  return article;
}

function createCourseContributor(person: Person): HTMLLIElement {
  const card = document.createElement("li");
  card.className = "course-contributor-card";
  const header = document.createElement("div");
  header.className = "course-contributor-card-heading";
  const avatar = trustedUrl(person.avatarUrl, ["avatars.githubusercontent.com", "githubusercontent.com"]);
  if (avatar) {
    const image = document.createElement("img");
    image.src = avatar;
    image.alt = "";
    image.loading = "lazy";
    image.width = 42;
    image.height = 42;
    header.append(image);
  }
  const identity = document.createElement("div");
  const profile = document.createElement("a");
  profile.className = "course-contributor-name";
  profile.href = trustedUrl(person.profileUrl, ["github.com"]) ?? "https://github.com/";
  profile.target = "_blank";
  profile.rel = "noreferrer";
  profile.textContent = person.name || person.login;
  const handle = document.createElement("span");
  handle.textContent = `@${person.login}`;
  identity.append(profile, handle);
  header.append(identity);
  card.append(header);

  const work = person.contributions[0];
  if (work) {
    const detail = document.createElement("p");
    detail.className = "course-contributor-work";
    detail.append(document.createTextNode(`${roleText(work.role)} `));
    const itemUrl = entityHref(work);
    if (itemUrl) {
      const item = document.createElement("a");
      item.href = itemUrl;
      item.textContent = work.label;
      detail.append(item);
    } else {
      detail.append(document.createTextNode(work.label));
    }
    card.append(detail);

    const sourceUrl = trustedUrl(work.sourceUrl, ["github.com"]);
    if (sourceUrl) {
      const source = document.createElement("a");
      source.className = "course-contributor-source";
      source.href = sourceUrl;
      source.target = "_blank";
      source.rel = "noreferrer";
      source.textContent = work.sourceTitle || "View contribution";
      card.append(source);
    }
  }
  return card;
}

function titleFromCourseId(courseId: string): string {
  return courseId.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
}

async function load(url: string, signal: AbortSignal): Promise<ContributorResponse> {
  const response = await fetch(url, { signal, headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error("Contributor history is unavailable");
  const body = await response.json() as Partial<ContributorResponse> | null;
  return { contributors: Array.isArray(body?.contributors) ? body.contributors : [], syncedAt: typeof body?.syncedAt === "string" ? body.syncedAt : null };
}

onPageLoad((signal) => {
  document.querySelectorAll<HTMLElement>("[data-contributor-carousel]").forEach((carousel) => {
    const courseId = carousel.dataset.courseId ?? "";
    const url = requestUrl(courseId);
    const track = carousel.querySelector<HTMLElement>("[data-carousel-track]");
    const primary = carousel.querySelector<HTMLUListElement>("[data-carousel-set]");
    const clone = carousel.querySelector<HTMLUListElement>("[data-carousel-clone]");
    const status = carousel.querySelector<HTMLElement>("[data-carousel-status]");
    const empty = carousel.querySelector<HTMLElement>("[data-carousel-empty]");
    const toggle = carousel.querySelector<HTMLButtonElement>("[data-carousel-toggle]");
    if (!url || !track || !primary || !clone || !status || !empty || !toggle) {
      carousel.dataset.carouselLoading = "false";
      const emptyMessage = empty?.querySelector("p");
      if (emptyMessage) emptyMessage.textContent = "Contributor history is not connected on this deployment yet.";
      if (status) status.textContent = "Contributor history is not connected on this deployment yet.";
      if (track) track.hidden = true;
      if (empty) empty.hidden = false;
      return;
    }
    const syncFocusPause = () => {
      const active = document.activeElement;
      track.dataset.focusPaused = String(active instanceof HTMLElement && carousel.contains(active));
    };
    carousel.addEventListener("focusin", syncFocusPause, { signal });
    carousel.addEventListener("focusout", () => { queueMicrotask(syncFocusPause); }, { signal });
    load(url, signal).then((data) => {
      if (signal.aborted) return;
      carousel.dataset.carouselLoading = "false";
      const people = data.contributors.filter((person) => Array.isArray(person.contributions) && person.contributions.length);
      if (!people.length) {
        track.hidden = true;
        empty.hidden = false;
        status.textContent = "There are no course credits to show yet.";
        toggle.hidden = true;
        return;
      }
      primary.replaceChildren(...people.map(createCourseContributor));
      clone.replaceChildren(...(people.length > 1 ? people.map(createCourseContributor) : []));
      clone.querySelectorAll<HTMLElement>("a").forEach((link) => { link.tabIndex = -1; });
      track.hidden = false;
      empty.hidden = true;
      track.dataset.single = String(people.length === 1);
      track.style.setProperty("--contributor-cycle", `${Math.max(18, people.length * 3.2)}s`);
      let manuallyPaused = false;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      const smallScreen = window.matchMedia("(max-width: 900px)");
      const syncMotion = () => {
        const staticMode = reducedMotion.matches || smallScreen.matches;
        carousel.dataset.static = String(staticMode);
        toggle.hidden = staticMode;
        track.dataset.motion = staticMode || manuallyPaused ? "paused" : "playing";
        toggle.setAttribute("aria-pressed", String(manuallyPaused));
        toggle.textContent = manuallyPaused ? "Resume motion" : "Pause motion";
      };
      syncMotion();
      reducedMotion.addEventListener("change", syncMotion, { signal });
      smallScreen.addEventListener("change", syncMotion, { signal });
      toggle.addEventListener("click", () => { manuallyPaused = !manuallyPaused; syncMotion(); }, { signal });
      status.textContent = `${people.length} ${people.length === 1 ? "contributor" : "contributors"} helped shape this course.`;
    }).catch(() => {
      if (!signal.aborted) {
        carousel.dataset.carouselLoading = "false";
        const emptyMessage = empty.querySelector("p");
        if (emptyMessage) emptyMessage.textContent = "Course contributor credits are temporarily unavailable.";
        track.hidden = true;
        empty.hidden = false;
        toggle.hidden = true;
        status.textContent = "Course contributor history is temporarily unavailable.";
      }
    });
  });

  document.querySelectorAll<HTMLElement>("[data-contributor-credits]").forEach((section) => {
    const list = section.querySelector<HTMLElement>("[data-contributor-list]");
    const status = section.querySelector<HTMLElement>("[data-contributor-status]");
    const url = requestUrl(section.dataset.courseId, section.dataset.entityId);
    if (!list || !status) return;
    if (!url) { status.textContent = list.childElementCount ? "Published contributor credits" : "Contribution history is not connected on this deployment yet."; return; }
    load(url, signal).then((data) => {
      if (signal.aborted) return;
      const people = data.contributors.filter((person) => Array.isArray(person.contributions) && person.contributions.length);
      if (!people.length) {
        status.textContent = list.childElementCount ? "Published contributor credits" : "No merged contributions are recorded here yet.";
        return;
      }
      const manual = [...list.querySelectorAll<HTMLAnchorElement>("a[href*='github.com/']")].map((link) => link.href.toLowerCase());
      const dynamic = people.filter((person) => !manual.includes((person.profileUrl ?? "").toLowerCase()));
      if (dynamic.length) list.append(...dynamic.map((person) => createPerson(person, true)));
      status.textContent = data.syncedAt ? `Contribution history updated ${dateText(data.syncedAt)}.` : "Contribution history";
    }).catch(() => {
      if (!signal.aborted) status.textContent = list.childElementCount ? "Published contributor credits" : "Contribution history is temporarily unavailable.";
    });
  });

  document.querySelectorAll<HTMLElement>("[data-contributor-directory]").forEach((directory) => {
    const params = new URLSearchParams(window.location.search);
    const requestedCourse = params.get("courseId") ?? "";
    const courseId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(requestedCourse) ? requestedCourse : "";
    const url = requestUrl(courseId || undefined);
    const status = directory.querySelector<HTMLElement>("[data-contributor-directory-status]");
    const list = directory.querySelector<HTMLElement>("[data-contributor-directory-list]");
    const heading = directory.querySelector<HTMLElement>("[data-contributor-directory-heading]");
    const empty = directory.querySelector<HTMLElement>("[data-contributor-directory-empty]");
    if (!status || !list) return;
    if (courseId) {
      directory.querySelectorAll<HTMLElement>("[data-contributor-directory-fallback]").forEach((fallback) => { fallback.hidden = true; });
      if (heading) heading.textContent = `Contributors to ${titleFromCourseId(courseId)}`;
    }
    if (!url) {
      status.textContent = "GitHub contribution history is not connected on this deployment yet.";
      if (empty && courseId) empty.hidden = false;
      return;
    }
    load(url, signal).then((data) => {
      if (signal.aborted) return;
      if (!data.contributors.length) {
        status.textContent = courseId ? `No merged contributions are recorded for ${titleFromCourseId(courseId)} yet.` : "No merged contributions are recorded yet.";
        if (empty && courseId) empty.hidden = false;
        return;
      }
      const fragment = document.createDocumentFragment();
      for (const person of data.contributors) fragment.append(createPerson(person));
      list.replaceChildren(fragment);
      directory.querySelectorAll<HTMLElement>("[data-contributor-directory-fallback]").forEach((fallback) => { fallback.hidden = true; });
      if (empty) empty.hidden = true;
      status.textContent = courseId
        ? `${data.contributors.length} ${data.contributors.length === 1 ? "person has" : "people have"} contributed to this course.`
        : data.syncedAt ? `Showing GitHub contributions synced ${dateText(data.syncedAt)}.` : "Showing merged contributions from GitHub.";
    }).catch(() => {
      if (!signal.aborted) {
        status.textContent = "The automatic contribution history is temporarily unavailable.";
        if (empty && courseId) empty.hidden = false;
      }
    });
  });
});
