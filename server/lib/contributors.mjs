import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import manualCreditManifest from "../data/contributor-credits.json" with { type: "json" };

const API = "https://api.github.com";
const API_VERSION = "2022-11-28";
const MAX_WEBHOOK_BYTES = 1024 * 1024;
const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const profileCache = new Map();
const indexCache = new WeakMap();

// Keep the hand-authored learning paths connected to their lesson files. The
// larger course library uses courseId in its source JSON and is mapped below.
const LESSON_COURSES = new Map([
  ["web-and-the-browser", "build-your-first-web-app"],
  ["semantic-html", "build-your-first-web-app"],
  ["css-layout", "build-your-first-web-app"],
  ["javascript-interaction", "build-your-first-web-app"],
  ["accessible-forms", "build-your-first-web-app"],
  ["git-and-debugging", "build-your-first-web-app"],
  ["python-first-steps", "python-and-data-foundations"],
  ["python-setup-and-running", "python-and-data-foundations"],
  ["python-variables-and-types", "python-and-data-foundations"],
  ["python-strings-and-input", "python-and-data-foundations"],
  ["python-conditionals", "python-and-data-foundations"],
  ["python-loops", "python-and-data-foundations"],
  ["python-functions", "python-and-data-foundations"],
  ["python-lists", "python-and-data-foundations"],
  ["python-dictionaries", "python-and-data-foundations"],
  ["python-errors-and-exceptions", "python-and-data-foundations"],
  ["python-files", "python-and-data-foundations"],
  ["python-modules", "python-and-data-foundations"],
  ["python-data-summary", "python-and-data-foundations"],
  ["what-ai-can-and-cannot-do", "ai-foundations-and-applications"],
]);
const LESSON_TITLES = new Map([
  ["accessible-forms", "Make forms easier to use"], ["css-layout", "Make a layout that adapts"],
  ["git-and-debugging", "Keep a trail of your work"], ["javascript-interaction", "Make a button do something"],
  ["python-conditionals", "Decisions with conditionals"], ["python-data-summary", "Build a small data summary"],
  ["python-dictionaries", "Dictionaries and tuples"], ["python-errors-and-exceptions", "Understand errors and exceptions"],
  ["python-files", "Read and write files"], ["python-first-steps", "Meet Python"],
  ["python-functions", "Functions and return values"], ["python-lists", "Work with lists"],
  ["python-loops", "Repeat work with loops"], ["python-modules", "Modules and the standard library"],
  ["python-setup-and-running", "Set up and run Python"], ["python-strings-and-input", "Strings and input"],
  ["python-variables-and-types", "Variables and data types"], ["semantic-html", "Give your content structure"],
  ["web-and-the-browser", "A page is a conversation"], ["what-ai-can-and-cannot-do", "A useful mental model for AI"],
]);
const GUIDE_TITLES = new Map([
  ["python", "Python: From First Program to Reliable Tools"], ["java", "Java: From Source Code to Reliable Applications"],
  ["cpp", "Modern C++: values, ownership, and reliable programs"], ["aws", "AWS from first principles"],
  ["system-design", "System design you can reason about"], ["oop", "Object-oriented design: clear models, reliable behavior"],
  ["computer-networks", "Computer networks, explained from the packet up"],
  ["operating-systems", "Operating systems, from processes to persistence"],
]);

const knownCourses = new Set([
  "python", "java", "cpp", "aws", "system-design", "oop", "computer-networks",
  "operating-systems", "dsa", "sql", "git-linux", "web-development", "security", "c",
  "javascript-typescript", "react", "nodejs", "rust", "go", "computer-architecture",
  "compilers", "containers-kubernetes", "devops-observability", "distributed-systems",
  "data-engineering", "machine-learning", "generative-ai", "software-testing", "software-history",
  "data-analysis", "ai-foundations-and-applications", "build-your-first-web-app",
  "python-and-data-foundations",
]);

function repository() {
  const value = process.env.CONTRIBUTOR_REPOSITORY_URL || process.env.PUBLIC_REPOSITORY_URL || "https://github.com/Ankit-Kotnala/OpenLearning";
  let url;
  try { url = new URL(value); } catch { throw new Error("Contributor repository URL is invalid"); }
  const match = url.hostname.toLowerCase() === "github.com" && url.pathname.match(/^\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\/?$/);
  if (!match) throw new Error("Contributor repository URL must point to one GitHub repository");
  return { owner: match[1], repo: match[2].replace(/\.git$/, ""), fullName: `${match[1]}/${match[2].replace(/\.git$/, "")}`, url: `https://github.com/${match[1]}/${match[2].replace(/\.git$/, "")}` };
}

function apiUrl(path, query = {}) {
  const url = new URL(`${API}/repos/${repository().owner}/${repository().repo}/${path.replace(/^\//, "")}`);
  for (const [key, value] of Object.entries(query)) if (value !== undefined && value !== null) url.searchParams.set(key, String(value));
  return url;
}

async function githubFetch(url) {
  const headers = { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": API_VERSION, "User-Agent": "OpenLearning-contributor-sync" };
  if (process.env.GITHUB_CONTRIBUTOR_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_CONTRIBUTOR_TOKEN}`;
  const response = await fetch(url, { headers });
  if (!response.ok) {
    const error = new Error(`GitHub API returned ${response.status}`);
    error.status = response.status;
    error.retryAfter = response.headers.get("retry-after");
    throw error;
  }
  return response;
}

async function githubJson(url) {
  return (await githubFetch(url)).json();
}

function nextLink(linkHeader) {
  for (const part of (linkHeader ?? "").split(",")) {
    const match = part.match(/<([^>]+)>;\s*rel="([^"]+)"/);
    if (match?.[2] === "next") return match[1];
  }
  return null;
}

async function* githubPages(firstUrl) {
  let url = new URL(firstUrl);
  while (url) {
    const response = await githubFetch(url);
    const body = await response.json();
    if (!Array.isArray(body)) throw new Error("GitHub returned an unexpected paginated response");
    for (const item of body) yield item;
    const next = nextLink(response.headers.get("link"));
    url = next ? new URL(next) : null;
  }
}

function validId(value) { return typeof value === "string" && ID_PATTERN.test(value); }

function entity(type, id, label, courseIds = [], confidence = "path") {
  if (!validId(id)) return null;
  const courses = [...new Set(courseIds.filter((value) => typeof value === "string" && validId(value)))];
  return { entityType: type, entityId: id, label: String(label || id).slice(0, 180), courseIds: courses, confidence };
}

function platformEntity(confidence = "direct") {
  return entity("platform", "openlearning", "OpenLearning platform", [], confidence);
}

function changedJsonTargets(patch, filename) {
  if (!patch) return [];
  const found = new Map();
  let courseId = "";
  let targetId = "";
  let targetTitle = "";
  let inCourseIds = false;
  let curriculumCourse = "";
  const accept = (id, course, label = id) => {
    if (!validId(id) || !validId(course)) return;
    let item;
    if (filename.endsWith("lesson-drafts.json")) item = entity("chapter", id, label, [course], "diff");
    else if (filename.endsWith("questions.json")) item = entity("question", id, label, [course], "diff");
    else if (filename.endsWith("resources.json")) item = entity("resource", id, label, [course], "diff");
    else if (filename.endsWith("study-guides.json")) item = entity("study-guide", id, label, [course], "diff");
    else if (filename.endsWith("curriculum.json")) item = entity(id === course ? "course" : "chapter", id, label, [course], "diff");
    if (item) found.set(`${item.entityType}:${item.entityId}`, item);
  };
  for (const raw of patch.split("\n")) {
    if (raw.startsWith("@@")) { courseId = ""; targetId = ""; targetTitle = ""; inCourseIds = false; curriculumCourse = ""; continue; }
    if (!/^[ +\-]/.test(raw) || raw.startsWith("+++") || raw.startsWith("---")) continue;
    const line = raw.slice(1).trim();
    const course = line.match(/^"courseId"\s*:\s*"([a-z0-9-]+)"/);
    if (course) { courseId = course[1]; inCourseIds = false; if (targetId) accept(targetId, courseId, targetTitle || targetId); continue; }
    if (/^"courseIds"\s*:/.test(line)) { inCourseIds = true; continue; }
    if (inCourseIds) {
      if (/^\]/.test(line)) { inCourseIds = false; continue; }
      const courseEntry = line.match(/^"([a-z0-9-]+)"\s*,?$/);
      if (courseEntry && targetId) { accept(targetId, courseEntry[1], targetTitle || targetId); continue; }
      inCourseIds = false;
    }
    const id = line.match(/^"id"\s*:\s*"([a-z0-9-]+)"/);
    if (id) {
      targetId = id[1]; targetTitle = targetId; courseId = ""; inCourseIds = false;
      if (filename.endsWith("curriculum.json")) {
        if (knownCourses.has(targetId)) curriculumCourse = targetId;
        if (targetId === curriculumCourse) accept(targetId, targetId, targetId);
        else if (curriculumCourse && !new RegExp(`^${curriculumCourse}-\\d+-`).test(targetId)) accept(targetId, curriculumCourse, targetId);
      }
      continue;
    }
    const title = line.match(/^"(?:title|name|topic)"\s*:\s*"(.{1,180})"/);
    if (title && targetId) {
      targetTitle = title[1];
      if (courseId) accept(targetId, courseId, targetTitle);
      else if (filename.endsWith("curriculum.json") && curriculumCourse && (targetId === curriculumCourse || !new RegExp(`^${curriculumCourse}-\\d+-`).test(targetId))) accept(targetId, curriculumCourse, targetTitle);
    }
  }
  return [...found.values()];
}

function entitiesForFile(filename, patch = "") {
  const path = filename.replaceAll("\\", "/");
  let match = path.match(/^src\/content\/lessons\/([a-z0-9-]+)\.ts$/);
  if (match) {
    const slug = match[1], course = LESSON_COURSES.get(slug);
    return [entity("lesson", slug, LESSON_TITLES.get(slug) ?? slug.replaceAll("-", " "), course ? [course] : [], course ? "path" : "unmapped") ?? platformEntity("unmapped")];
  }
  match = path.match(/^study-guides\/books\/([a-z0-9-]+)\.json$/);
  if (match && knownCourses.has(match[1])) return [entity("study-guide", `${match[1]}-study-guide`, GUIDE_TITLES.get(match[1]) ?? `${match[1]} study guide`, [match[1]], "path")];
  if (path === "study-guides/guides.json") {
    const courses = new Set([...patch.matchAll(/^[ +\-]\s*"courseId"\s*:\s*"([a-z0-9-]+)"/gm)].map((item) => item[1]).filter((id) => knownCourses.has(id)));
    return courses.size ? [...courses].map((course) => entity("study-guide", `${course}-study-guide`, GUIDE_TITLES.get(course) ?? `${course} study guide`, [course], "diff")) : [platformEntity("unmapped")];
  }
  match = path.match(/^content-library\/([^/]+\.json)$/);
  if (match && ["lesson-drafts.json", "questions.json", "question-expansions.json", "resources.json", "study-guides.json", "curriculum.json"].includes(match[1])) {
    if (match[1] === "question-expansions.json") {
      const courses = new Set();
      for (const found of patch.matchAll(/^[ +\-]\s*"courseId"\s*:\s*"([a-z0-9-]+)"/gm)) if (validId(found[1])) courses.add(found[1]);
      return courses.size ? [...courses].map((course) => entity("practice", course, "Practice questions", [course], "diff")) : [platformEntity("unmapped")];
    }
    const targets = changedJsonTargets(patch, match[1]);
    return targets.length ? targets : [platformEntity("unmapped")];
  }
  if (/^(?:dist|public\/study-guides)\//.test(path) || /^study-guides\/[a-z0-9-]+\.html$/.test(path)) return [];
  // Only files tied to an individual course receive course credit. Shared
  // application, design, documentation, and build changes are platform work.
  return [platformEntity(path.startsWith("content-library/") ? "unmapped" : "direct")];
}

function sourceUrl(type, numberOrSha, repo = repository()) {
  return type === "pull_request" ? `${repo.url}/pull/${numberOrSha}` : `${repo.url}/commit/${numberOrSha}`;
}

function sourceTitle(type, number, title) {
  if (type === "pull_request") return `#${number} ${String(title || "Merged pull request").slice(0, 150)}`;
  return String(title || "Commit").slice(0, 180);
}

function actorFrom(user) {
  if (!user || !Number.isSafeInteger(user.id) || user.id <= 0 || typeof user.login !== "string") return null;
  if (!/^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(user.login) || user.login.includes("--")) return null;
  return { id: `github:${user.id}`, githubId: user.id, login: user.login, name: typeof user.name === "string" && user.name.trim() ? user.name.trim().slice(0, 120) : user.login, avatarUrl: typeof user.avatar_url === "string" && user.avatar_url.startsWith("https://") ? user.avatar_url : "", profileUrl: `https://github.com/${user.login}`, type: user.type === "Bot" ? "bot" : "user" };
}

async function enrichActor(actor) {
  const key = actor.login.toLowerCase();
  const cached = profileCache.get(key);
  if (!cached || Date.now() - cached.cachedAt > 6 * 60 * 60 * 1000) {
    const promise = githubJson(new URL(`${API}/users/${encodeURIComponent(actor.login)}`)).then((profile) => ({
      ...actor,
      name: typeof profile.name === "string" && profile.name.trim() ? profile.name.trim().slice(0, 120) : actor.login,
      avatarUrl: typeof profile.avatar_url === "string" && profile.avatar_url.startsWith("https://") ? profile.avatar_url : actor.avatarUrl,
    })).catch(() => actor);
    profileCache.set(key, { cachedAt: Date.now(), promise });
    if (profileCache.size > 2000) profileCache.delete(profileCache.keys().next().value);
  }
  return profileCache.get(key).promise;
}

function contributionKey(record) {
  return createHash("sha256").update([record.sourceType, record.sourceId, record.contributorId, record.entityType, record.entityId].join("\u0000")).digest("hex");
}

export async function ensureContributorIndexes(db) {
  const existing = indexCache.get(db);
  if (existing) return existing;
  const pending = Promise.all([
    db.collection("contributors").createIndex({ githubId: 1 }, { unique: true }),
    db.collection("contributions").createIndex({ contributorId: 1, occurredAt: -1 }),
    db.collection("contributions").createIndex({ occurredAt: -1 }),
    db.collection("contributions").createIndex({ entityType: 1, entityId: 1, occurredAt: -1 }),
    db.collection("contributions").createIndex({ courseIds: 1, occurredAt: -1 }),
    db.collection("github_deliveries").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
  ]);
  indexCache.set(db, pending);
  try { await pending; }
  catch (error) { indexCache.delete(db); throw error; }
}

async function writeAttribution(db, { actors, entities, sourceType, sourceId, sourceTitle: title, sourceUrl: url, occurredAt, method, dryRun = false }) {
  const contributors = new Map();
  const contributions = new Set();
  const contributionOps = [];
  for (const actorRecord of actors) {
    const sourceActor = actorRecord.actor;
    if (!sourceActor || !entities.length) continue;
    const actor = dryRun ? sourceActor : await enrichActor(sourceActor);
    contributors.set(actor.id, actor);
    for (const target of entities) {
      if (!target) continue;
      const record = {
        _id: contributionKey({ sourceType, sourceId, contributorId: actor.id, entityType: target.entityType, entityId: target.entityId }),
        contributorId: actor.id,
        sourceType,
        sourceId: String(sourceId),
        sourceTitle: title,
        sourceUrl: url,
        entityType: target.entityType,
        entityId: target.entityId,
        entityLabel: target.label,
        courseIds: target.courseIds,
        role: actorRecord.role,
        commitCount: actorRecord.commitCount ?? 0,
        reviewCount: actorRecord.reviewCount ?? 0,
        confidence: target.confidence,
        method,
        occurredAt: occurredAt ? new Date(occurredAt) : new Date(),
        updatedAt: new Date(),
      };
      contributions.add(record._id);
      const { _id, ...fields } = record;
      contributionOps.push({ updateOne: { filter: { _id }, update: { $set: fields, $setOnInsert: { _id } }, upsert: true } });
    }
  }
  if (!dryRun) {
    if (contributionOps.length) await db.collection("contributions").bulkWrite(contributionOps, { ordered: false });
    const contributorOps = [...contributors.values()].map((actor) => ({
      updateOne: {
        filter: { _id: actor.id },
        update: { $set: { githubId: actor.githubId, login: actor.login, name: actor.name, avatarUrl: actor.avatarUrl, profileUrl: actor.profileUrl, type: actor.type, fetchedAt: new Date() }, $setOnInsert: { createdAt: new Date() } },
        upsert: true,
      },
    }));
    if (contributorOps.length) await db.collection("contributors").bulkWrite(contributorOps, { ordered: false });
  }
  return { contributors: contributors.size, contributorIds: [...contributors.keys()], contributions: contributions.size };
}

async function pullFiles(number) {
  const entities = new Map();
  for await (const file of githubPages(apiUrl(`pulls/${number}/files`, { per_page: 100 }))) {
    for (const target of entitiesForFile(file.filename, file.patch ?? "")) if (target) entities.set(`${target.entityType}:${target.entityId}`, target);
  }
  return [...entities.values()];
}

async function pullActors(number, author) {
  const actors = new Map();
  const add = (user, role) => {
    const actor = actorFrom(user);
    if (!actor) return;
    const current = actors.get(actor.id) ?? { actor, role, reviewCount: 0 };
    if (role === "author") current.role = "pull-request-author";
    else if (role === "reviewer") { current.reviewCount += 1; if (current.role !== "pull-request-author") current.role = "reviewer"; }
    actors.set(actor.id, current);
  };
  add(author, "author");
  const commits = [];
  for await (const commit of githubPages(apiUrl(`pulls/${number}/commits`, { per_page: 100 }))) {
    commits.push(commit.sha);
  }
  for await (const review of githubPages(apiUrl(`pulls/${number}/reviews`, { per_page: 100 }))) {
    if (["APPROVED", "CHANGES_REQUESTED", "COMMENTED"].includes(review.state)) add(review.user, "reviewer");
  }
  return { actors: [...actors.values()], commits };
}

async function pullAttribution(db, pull, { dryRun = false } = {}) {
  if (!pull?.merged_at || !pull.number) return { contributors: 0, contributorIds: [], contributions: 0, commitCount: 0, commits: [] };
  const [entities, actorData] = await Promise.all([pullFiles(pull.number), pullActors(pull.number, pull.user)]);
  const pullSummary = await writeAttribution(db, {
    actors: actorData.actors,
    entities,
    sourceType: "pull_request",
    sourceId: pull.number,
    sourceTitle: sourceTitle("pull_request", pull.number, pull.title),
    sourceUrl: sourceUrl("pull_request", pull.number),
    occurredAt: pull.merged_at,
    method: "merged-pr-author-and-reviewers",
    dryRun,
  });
  const contributorIds = new Set(pullSummary.contributorIds);
  const totals = { contributions: pullSummary.contributions, commitCount: 0 };
  for (const sha of actorData.commits) {
    const summary = await commitAttribution(db, sha, { dryRun, method: "merged-pull-request-commit-author" });
    totals.contributions += summary.contributions;
    for (const id of summary.contributorIds) contributorIds.add(id);
    totals.commitCount += 1;
  }
  return { ...totals, contributors: contributorIds.size, contributorIds: [...contributorIds], commits: actorData.commits };
}

async function commitAttribution(db, sha, { dryRun = false, commitData, method = "default-branch-commit-author" } = {}) {
  const detail = commitData ?? await githubJson(apiUrl(`commits/${encodeURIComponent(sha)}`));
  const author = actorFrom(detail.author);
  if (!author) return { contributors: 0, contributorIds: [], contributions: 0 };
  const entities = new Map();
  for (const file of detail.files ?? []) for (const target of entitiesForFile(file.filename, file.patch ?? "")) if (target) entities.set(`${target.entityType}:${target.entityId}`, target);
  const message = detail.commit?.message?.split("\n")[0] ?? "Commit";
  return writeAttribution(db, {
    actors: [{ actor: author, role: "commit-author", commitCount: 1 }],
    entities: [...entities.values()],
    sourceType: "commit",
    sourceId: sha,
    sourceTitle: sourceTitle("commit", sha, message),
    sourceUrl: sourceUrl("commit", sha),
    occurredAt: detail.commit?.author?.date ?? detail.commit?.committer?.date,
    method,
    dryRun,
  });
}

async function associatedPullRequests(sha) {
  const pulls = [];
  for await (const pull of githubPages(apiUrl(`commits/${encodeURIComponent(sha)}/pulls`, { per_page: 100 }))) pulls.push(pull);
  return pulls;
}

async function repositoryInfo() {
  const repo = await githubJson(new URL(`${API}/repos/${repository().owner}/${repository().repo}`));
  if (!repo.default_branch) throw new Error("GitHub repository has no default branch");
  return repo;
}

function requireToken() {
  if (!process.env.GITHUB_CONTRIBUTOR_TOKEN) throw new Error("Set GITHUB_CONTRIBUTOR_TOKEN to run contributor sync");
}

async function applyManualCredits(db, { dryRun = false } = {}) {
  const manifest = manualCreditManifest;
  if (manifest?.schemaVersion !== 1 || !Array.isArray(manifest.credits)) throw new Error("Contributor credit manifest has an unsupported format");
  const repo = repository();
  const totals = { contributors: new Set(), contributions: 0 };
  const ids = new Set();
  for (const entry of manifest.credits) {
    const login = entry?.github;
    const githubId = typeof login === "string" && /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(login) && !login.includes("--");
    const source = typeof entry?.sourceUrl === "string" ? new URL(entry.sourceUrl) : null;
    const sourceIsInRepo = source?.protocol === "https:" && source.hostname === "github.com" && source.pathname.toLowerCase().startsWith(`/${repo.fullName.toLowerCase()}/`) && /\/(?:pull\/\d+|commit\/[a-f0-9]{7,40})$/i.test(source.pathname);
    const courseIds = Array.isArray(entry?.courseIds) ? entry.courseIds : [];
    const target = entity(entry?.entityType, entry?.entityId, entry?.label, courseIds, "manual");
    const at = new Date(entry?.occurredAt);
    if (!validId(entry?.id) || ids.has(entry.id) || !githubId || !target || !["lesson", "course", "chapter", "practice", "question", "resource", "study-guide", "platform"].includes(entry.entityType) || typeof entry.label !== "string" || !entry.label.trim() || !sourceIsInRepo || !Number.isFinite(at.getTime()) || !["manual-author", "manual-editor", "manual-reviewer"].includes(entry.role) || courseIds.some((id) => !knownCourses.has(id)) || (entry.entityType !== "platform" && courseIds.length === 0) || (entry.entityType === "course" && !courseIds.includes(entry.entityId))) {
      throw new Error(`Invalid manual contributor credit entry: ${String(entry?.id ?? "unknown")}`);
    }
    ids.add(entry.id);
    let actor = null;
    const key = login.toLowerCase();
    const cached = profileCache.get(key);
    if (cached && Date.now() - cached.cachedAt <= 6 * 60 * 60 * 1000) actor = await cached.promise;
    else {
      const profile = await githubJson(new URL(`${API}/users/${encodeURIComponent(login)}`));
      actor = actorFrom(profile);
      if (actor) profileCache.set(key, { cachedAt: Date.now(), promise: Promise.resolve(actor) });
    }
    if (!actor) throw new Error(`Could not resolve manual credit account: ${login}`);
    const result = await writeAttribution(db, {
      actors: [{ actor, role: entry.role }],
      entities: [target],
      sourceType: "manual",
      sourceId: entry.id,
      sourceTitle: String(entry.sourceTitle || entry.label).slice(0, 180),
      sourceUrl: source.href,
      occurredAt: at,
      method: "manual-curation",
      dryRun,
    });
    for (const contributorId of result.contributorIds) totals.contributors.add(contributorId);
    totals.contributions += result.contributions;
  }
  return { contributors: totals.contributors.size, contributorIds: [...totals.contributors], contributions: totals.contributions };
}

async function runBackfill(db, { apply = false } = {}) {
  requireToken();
  const repo = repository();
  const info = await repositoryInfo();
  if (apply) await ensureContributorIndexes(db);
  const mergedCommitShas = new Set();
  const processedPulls = new Set();
  const contributorIds = new Set();
  const totals = { pullRequests: 0, commits: 0, contributions: 0 };
  for await (const pull of githubPages(apiUrl("pulls", { state: "closed", sort: "updated", direction: "desc", per_page: 100 }))) {
    if (!pull.merged_at) continue;
    const result = await pullAttribution(db, pull, { dryRun: !apply });
    processedPulls.add(pull.number);
    totals.pullRequests += 1;
    totals.commits += result.commitCount;
    for (const id of result.contributorIds) contributorIds.add(id);
    totals.contributions += result.contributions;
    for (const sha of result.commits) mergedCommitShas.add(sha);
  }
  for await (const commit of githubPages(apiUrl("commits", { sha: info.default_branch, per_page: 100 }))) {
    if (mergedCommitShas.has(commit.sha)) continue;
    // A squash or rebase merge may not share commit SHAs with the PR commits.
    const associated = await associatedPullRequests(commit.sha);
    const mergedPull = associated.find((pull) => pull.merged_at);
    if (mergedPull) {
      if (!processedPulls.has(mergedPull.number)) {
        const result = await pullAttribution(db, mergedPull, { dryRun: !apply });
        processedPulls.add(mergedPull.number);
        totals.commits += result.commitCount;
        for (const id of result.contributorIds) contributorIds.add(id);
        totals.contributions += result.contributions;
        for (const sha of result.commits) mergedCommitShas.add(sha);
      }
      mergedCommitShas.add(commit.sha);
      continue;
    }
    const result = await commitAttribution(db, commit.sha, { dryRun: !apply });
    totals.commits += 1;
    for (const id of result.contributorIds) contributorIds.add(id);
    totals.contributions += result.contributions;
  }
  const manual = await applyManualCredits(db, { dryRun: !apply });
  totals.contributions += manual.contributions;
  for (const id of manual.contributorIds) contributorIds.add(id);
  if (apply) {
    await db.collection("contributor_sync_state").updateOne(
      { _id: repo.fullName },
      { $set: { repo: repo.fullName, defaultBranch: info.default_branch, lastFullSyncAt: new Date(), lastSuccessfulSyncAt: new Date(), updatedAt: new Date(), status: "ready" } },
      { upsert: true },
    );
  }
  return { mode: apply ? "applied" : "dry-run", ...totals, contributors: contributorIds.size };
}

async function runIncremental(db) {
  requireToken();
  const repo = repository();
  await ensureContributorIndexes(db);
  const state = await db.collection("contributor_sync_state").findOne({ _id: repo.fullName });
  if (!state?.lastFullSyncAt) throw new Error("Run the initial contributor backfill before enabling incremental sync");
  const info = await repositoryInfo();
  const since = new Date(new Date(state.lastSuccessfulSyncAt ?? state.lastFullSyncAt).getTime() - 60 * 60 * 1000).toISOString();
  const contributorIds = new Set();
  const totals = { pullRequests: 0, commits: 0, contributions: 0 };
  const processedPulls = new Set();
  for await (const pull of githubPages(apiUrl("pulls", { state: "closed", sort: "updated", direction: "desc", per_page: 100 }))) {
    if (new Date(pull.updated_at).getTime() < new Date(since).getTime()) break;
    if (!pull.merged_at) continue;
    const result = await pullAttribution(db, pull);
    processedPulls.add(pull.number);
    totals.pullRequests += 1;
    totals.commits += result.commitCount;
    for (const id of result.contributorIds) contributorIds.add(id);
    totals.contributions += result.contributions;
  }
  for await (const commit of githubPages(apiUrl("commits", { sha: info.default_branch, since, per_page: 100 }))) {
    const pulls = await associatedPullRequests(commit.sha);
    const mergedPull = pulls.find((pull) => pull.merged_at);
    if (mergedPull) {
      if (!processedPulls.has(mergedPull.number)) {
        const result = await pullAttribution(db, mergedPull);
        processedPulls.add(mergedPull.number);
        totals.pullRequests += 1;
        totals.commits += result.commitCount;
        for (const id of result.contributorIds) contributorIds.add(id);
        totals.contributions += result.contributions;
      }
      continue;
    }
    const result = await commitAttribution(db, commit.sha);
    totals.commits += 1;
    for (const id of result.contributorIds) contributorIds.add(id);
    totals.contributions += result.contributions;
  }
  const manual = await applyManualCredits(db);
  totals.contributions += manual.contributions;
  for (const id of manual.contributorIds) contributorIds.add(id);
  const now = new Date();
  await db.collection("contributor_sync_state").updateOne(
    { _id: repo.fullName },
    { $set: { repo: repo.fullName, defaultBranch: info.default_branch, lastSuccessfulSyncAt: now, updatedAt: now, status: "ready" } },
    { upsert: true },
  );
  return { ...totals, contributors: contributorIds.size };
}

export async function backfillContributors(db, options) { return runBackfill(db, options); }
export async function syncContributors(db) { return runIncremental(db); }

async function contributorGroups(db, filter) {
  try {
    return await db.collection("contributions").aggregate([
      { $match: filter },
      { $group: {
        _id: "$contributorId",
        contributionCount: { $sum: 1 },
        contributions: { $topN: { n: 50, sortBy: { occurredAt: -1 }, output: {
          entityType: "$entityType", entityId: "$entityId", label: "$entityLabel", courseIds: "$courseIds",
          role: "$role", confidence: "$confidence", sourceType: "$sourceType", sourceId: "$sourceId",
          sourceTitle: "$sourceTitle", sourceUrl: "$sourceUrl", occurredAt: "$occurredAt",
        } } },
      } },
      { $sort: { contributionCount: -1, _id: 1 } },
    ], { allowDiskUse: true }).toArray();
  } catch (error) {
    if (!String(error?.message ?? "").includes("$topN")) throw error;
    const groups = new Map();
    const projection = { contributorId: 1, entityType: 1, entityId: 1, entityLabel: 1, courseIds: 1, role: 1, confidence: 1, sourceType: 1, sourceId: 1, sourceTitle: 1, sourceUrl: 1, occurredAt: 1 };
    for await (const record of db.collection("contributions").find(filter, { projection }).sort({ occurredAt: -1 })) {
      const group = groups.get(record.contributorId) ?? { _id: record.contributorId, contributionCount: 0, contributions: [] };
      group.contributionCount += 1;
      if (group.contributions.length < 50) group.contributions.push({ entityType: record.entityType, entityId: record.entityId, label: record.entityLabel, courseIds: record.courseIds ?? [], role: record.role, confidence: record.confidence, sourceType: record.sourceType, sourceId: record.sourceId, sourceTitle: record.sourceTitle, sourceUrl: record.sourceUrl, occurredAt: record.occurredAt });
      groups.set(record.contributorId, group);
    }
    return [...groups.values()].sort((a, b) => b.contributionCount - a.contributionCount || a._id.localeCompare(b._id));
  }
}

function response(body, status, headers = {}) {
  return new Response(body == null ? null : JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers } });
}

function corsFor(request) {
  const origin = request.headers.get("origin");
  const allowed = (process.env.ALLOWED_ORIGINS ?? "").split(",").map((item) => item.trim()).filter(Boolean);
  if (origin && !allowed.includes(origin)) return { error: true, headers: { Vary: "Origin" } };
  return { error: false, headers: { ...(origin ? { "Access-Control-Allow-Origin": origin } : {}), "Access-Control-Allow-Methods": "GET, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", Vary: "Origin" } };
}

export async function handleContributorRead(request, getDb) {
  const cors = corsFor(request);
  if (cors.error) return response({ error: "Origin not allowed." }, 403, cors.headers);
  if (request.method === "OPTIONS") return response(null, 204, cors.headers);
  if (request.method !== "GET") return response({ error: "Method not allowed." }, 405, { ...cors.headers, Allow: "GET, OPTIONS" });
  const url = new URL(request.url);
  const entityId = url.searchParams.get("entityId");
  const courseId = url.searchParams.get("courseId");
  if ((entityId && !validId(entityId)) || (courseId && !validId(courseId))) return response({ error: "The contributor filter is invalid." }, 400, cors.headers);
  const db = await getDb();
  await ensureContributorIndexes(db);
  const filter = {};
  if (entityId) filter.entityId = entityId;
  if (courseId) filter.courseIds = courseId;
  const groups = await contributorGroups(db, filter);
  const contributorIds = groups.map((group) => group._id);
  const people = contributorIds.length ? await db.collection("contributors").find({ _id: { $in: contributorIds } }, { projection: { login: 1, name: 1, avatarUrl: 1, profileUrl: 1, type: 1 } }).toArray() : [];
  const byId = new Map(people.map((person) => [person._id, person]));
  const contributors = groups.flatMap((group) => {
    const person = byId.get(group._id);
    return person ? [{ login: person.login, name: person.name || person.login, avatarUrl: person.avatarUrl || "", profileUrl: person.profileUrl, type: person.type || "user", contributionCount: group.contributionCount, contributions: group.contributions }] : [];
  }).sort((a, b) => b.contributionCount - a.contributionCount || a.name.localeCompare(b.name));
  const state = await db.collection("contributor_sync_state").findOne({ _id: repository().fullName }, { projection: { lastSuccessfulSyncAt: 1, lastFullSyncAt: 1, lastWebhookAt: 1 } });
  const syncedAt = [state?.lastSuccessfulSyncAt, state?.lastFullSyncAt, state?.lastWebhookAt].filter(Boolean).sort((a, b) => new Date(b).getTime() - new Date(a).getTime())[0] ?? null;
  return response({ contributors, syncedAt }, 200, { ...cors.headers, "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=3600" });
}

async function readRawBody(request, limit) {
  if (!request.body) return new Uint8Array();
  const reader = request.body.getReader();
  const chunks = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) { await reader.cancel(); throw new Error("Webhook body too large"); }
    chunks.push(value);
  }
  const body = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { body.set(chunk, offset); offset += chunk.byteLength; }
  return body;
}

function validSignature(body, supplied, secret) {
  if (!secret || !/^sha256=[a-f0-9]{64}$/i.test(supplied ?? "")) return false;
  const expected = `sha256=${createHmac("sha256", secret).update(body).digest("hex")}`;
  const left = Buffer.from(expected);
  const right = Buffer.from(supplied);
  return left.length === right.length && timingSafeEqual(left, right);
}

export async function handleContributorWebhook(request, getDb) {
  if (request.method !== "POST") return response({ error: "Method not allowed." }, 405, { Allow: "POST" });
  if (!process.env.GITHUB_WEBHOOK_SECRET || !process.env.GITHUB_CONTRIBUTOR_TOKEN) return response({ error: "Contributor webhook is not configured." }, 503);
  let body;
  try { body = await readRawBody(request, MAX_WEBHOOK_BYTES); }
  catch { return response({ error: "Webhook payload is too large." }, 413); }
  if (!validSignature(body, request.headers.get("x-hub-signature-256"), process.env.GITHUB_WEBHOOK_SECRET)) return response({ error: "Invalid webhook signature." }, 401);
  let payload;
  try { payload = JSON.parse(new TextDecoder().decode(body)); }
  catch { return response({ error: "Invalid webhook payload." }, 400); }
  const repo = repository();
  if (`${payload.repository?.owner?.login}/${payload.repository?.name}`.toLowerCase() !== repo.fullName.toLowerCase()) return response({ error: "Repository not allowed." }, 403);
  const event = request.headers.get("x-github-event");
  const deliveryId = request.headers.get("x-github-delivery");
  if (!deliveryId || deliveryId.length > 120) return response({ error: "Missing delivery identifier." }, 400);
  const db = await getDb();
  await ensureContributorIndexes(db);
  try { await db.collection("github_deliveries").insertOne({ _id: deliveryId, event, receivedAt: new Date(), expiresAt: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000) }); }
  catch (error) { if (error?.code === 11000) return response({ received: true, duplicate: true }, 202); throw error; }
  try {
    if (event === "pull_request" && payload.action === "closed" && payload.pull_request?.merged_at) {
      const result = await pullAttribution(db, payload.pull_request);
      await db.collection("contributor_sync_state").updateOne({ _id: repo.fullName }, { $set: { repo: repo.fullName, lastWebhookAt: new Date(), updatedAt: new Date() }, $setOnInsert: { status: "needs-backfill" } }, { upsert: true });
      return response({ received: true, pullRequest: payload.pull_request.number, contributors: result.contributors, contributions: result.contributions, commits: result.commitCount }, 202);
    }
    if (event === "push" && payload.ref === `refs/heads/${payload.repository.default_branch}`) {
      const commits = Array.isArray(payload.commits) ? payload.commits.slice(0, 100) : [];
      let count = 0;
      for (const item of commits) {
        if (!/^[a-f0-9]{40}$/i.test(item.id ?? "")) continue;
        const pulls = await associatedPullRequests(item.id);
        const mergedPull = pulls.find((pull) => pull.merged_at);
        if (mergedPull) await pullAttribution(db, mergedPull);
        else await commitAttribution(db, item.id);
        count += 1;
      }
      await db.collection("contributor_sync_state").updateOne({ _id: repo.fullName }, { $set: { repo: repo.fullName, lastWebhookAt: new Date(), updatedAt: new Date() }, $setOnInsert: { status: "needs-backfill" } }, { upsert: true });
      return response({ received: true, commits: count }, 202);
    }
    return response({ received: true, ignored: true }, 202);
  } catch (error) {
    await db.collection("github_deliveries").deleteOne({ _id: deliveryId });
    throw error;
  }
}

export async function handleContributorSync(request, getDb) {
  if (request.method !== "GET" && request.method !== "POST") return response({ error: "Method not allowed." }, 405, { Allow: "GET, POST" });
  const secret = process.env.CONTRIBUTOR_CRON_SECRET || process.env.CRON_SECRET;
  if (!secret) return response({ error: "Contributor sync is not configured." }, 503);
  const authorization = request.headers.get("authorization") ?? "";
  if (authorization !== `Bearer ${secret}`) return response({ error: "Unauthorized." }, 401);
  const db = await getDb();
  const result = await runIncremental(db);
  return response({ synced: true, ...result }, 200);
}
