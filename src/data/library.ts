import curriculumData from '../../content-library/curriculum.json';
import draftData from '../../content-library/lesson-drafts.json';
import resourceData from '../../content-library/resources.json';
import guideData from '../../content-library/study-guides.json';
import questionData from '../../content-library/questions.json';
import questionExpansionData from '../../content-library/question-expansions.json';
import privateRelease from 'virtual:openlearning-private-content';
import { expandQuestionPacks, type QuestionPack } from '../utils/question-bank.mjs';
import type { PracticeQuestion } from '../utils/practice-model';
import type { Lesson } from './learning';
import type { NoteBlock } from './note-blocks';

export type CurriculumLesson = { id: string; title: string; objectives: string[]; practice: string; referenceUrls: string[]; status: 'planned' };
export type CurriculumDomain = { id: string; title: string; category: string; level: string; description: string; prerequisites: string[]; outcomes: string[]; modules: { id: string; title: string; lessons: CurriculumLesson[] }[] };
// Historical JSON schema names these subject areas "courses". Keep that type as an
// input compatibility alias, and use TopicDomain in product code.
export type CurriculumCourse = CurriculumDomain;
export type TopicDomain = CurriculumDomain;
type ReadingSection = { heading: string; paragraphs: string[]; notes?: NoteBlock[]; code?: { language: string; source: string; label?: string; output?: string } };
// A heading reuses the corresponding standalone explanation in the guided sequence.
type GuidedReading = Required<Pick<Lesson, 'duration' | 'prerequisite' | 'objectives' | 'check' | 'exercise'>> & {
  recap?: string[];
  sources?: Lesson['sources'];
  title?: string;
  summary?: string;
  sections: (string | ReadingSection)[];
};
export type StarterChapter = { course?: GuidedReading; id: string; courseId: string; title: string; summary: string; objectives: string[]; sections: ReadingSection[]; recap?: string[]; exercise: { prompt: string; solution: string }; references: { label: string; url: string }[]; status: 'draft'; publication?: { source: 'private'; rightsNotice: string }; contributors?: { name: string; github: string }[] };
export type LearningResource = { id: string; title: string; provider: string; url: string; courseIds: string[]; kind: string; rightsNote: string; redistribution: string; licenseUrl?: string };
export type StudyGuide = {
  id: string; courseId: string; title: string; description: string; href?: string; pages?: number; license: string;
  htmlHref?: string; sourcePath?: string; codeLicense?: string; edition?: string; reviewedAt?: string;
  chapters?: number; words?: number; diagrams?: number; workedExamples?: number; exercises?: number;
  assessmentQuestions?: number; glossaryTerms?: number; references?: number; bytes?: number;
  publication?: { source: 'private'; rightsNotice: string };
};
export type PrivateStudyGuide = Omit<StudyGuide, 'references'> & { htmlHref: string; publication: { source: 'private'; rightsNotice: string }; sections: StarterChapter['sections']; references: { label: string; url: string }[]; contributors: { name: string; github: string }[] };

const records = <T>(value: unknown, key: string): T[] => Array.isArray(value) ? value as T[] : (value as Record<string, T[]>)[key];
export const topicDomains: TopicDomain[] = records<TopicDomain>(curriculumData, 'courses');
export const starterChapters = [...records<StarterChapter>(draftData, 'lessons'), ...privateRelease.topics as StarterChapter[]];
// A starter chapter is an authored, self-contained note. It remains attached to
// its subject for browsing, but is not part of a required chapter sequence.
export type TopicNote = StarterChapter & {
  domainId: string;
  curriculumLesson?: CurriculumLesson;
  moduleTitle?: string;
};
export const topicNotes: TopicNote[] = starterChapters.flatMap(note => {
  const domain = topicDomains.find(item => item.id === note.courseId);
  if (!domain) return [];
  const module = domain.modules.find(item => item.lessons.some(lesson => lesson.id === note.id));
  const curriculumLesson = module?.lessons.find(lesson => lesson.id === note.id);
  return [{ ...note, domainId: domain.id, curriculumLesson, moduleTitle: module?.title }];
});
export const learningResources = records<LearningResource>(resourceData, 'resources');
export const privateStudyGuides = privateRelease.guides as PrivateStudyGuide[];
export const studyGuides: StudyGuide[] = [...records<StudyGuide>(guideData, 'guides'), ...privateStudyGuides.map(({ references: _references, ...guide }) => guide)];
if (new Set(studyGuides.map(guide => guide.id)).size !== studyGuides.length) throw new Error('Public and private study guides must have distinct IDs.');
// JSON imports widen nested arrays, so restore the reviewed tuple contract here.
// scripts/library-data.mjs validates the source data before production builds.
const expandedQuestionPacks = questionExpansionData.questionPacks as unknown as QuestionPack[];
export const questionBank = [
  ...records<PracticeQuestion>(questionData, 'questions'),
  ...expandQuestionPacks(expandedQuestionPacks),
  ...privateRelease.questions as PracticeQuestion[],
];
if (new Set(questionBank.map(question => question.id)).size !== questionBank.length) throw new Error('Public and private practice questions must have distinct IDs.');
export const questionsForDomain = (domainId: string) => questionBank.filter(question => question.courseId === domainId);
