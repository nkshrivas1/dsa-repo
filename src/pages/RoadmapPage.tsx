import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Code2, Play } from 'lucide-react';
import {
  getTopicPath,
  getTopicsForSubject,
  getUnitsForSubject,
  SUBJECTS,
  SUBJECTS_BY_ID,
  TOPICS_BY_ID,
} from '../data/syllabus';
import { ALL_CURATED_LEETCODE_PROBLEMS } from '../data/resources/dsaResources';
import { getOopTopicResource } from '../data/resources/oopsResources';
import { Navbar } from '../components/layout/Navbar';
import { TopicRoadmap } from '../components/roadmap/TopicRoadmap';
import { useAppStore } from '../store/useAppStore';
import { usePageSeo } from '../utils/seo';

export const RoadmapPage: React.FC = () => {
  const {
    activeSubjectId,
    setActiveSubjectId,
    completedTopicIds,
    problemStatuses,
    quizScores,
    currentTopicBySubject,
  } = useAppStore();

  const subject = SUBJECTS_BY_ID[activeSubjectId];

  usePageSeo({
    title: `${subject.title} Learning Roadmap | DSAverse`,
    description: `Follow the structured ${subject.sectionCount}-${subject.sectionKind} ${subject.title} curriculum roadmap with 3D lessons, practice problems, and quizzes.`,
    canonicalPath: '/roadmap',
  });
  const subjectUnits = getUnitsForSubject(activeSubjectId);
  const subjectTopics = getTopicsForSubject(activeSubjectId);

  const totalTopics = subjectTopics.length;
  const doneTopics = subjectTopics.filter((t) => completedTopicIds.includes(t.id)).length;
  const pct = Math.round((doneTopics / Math.max(1, totalTopics)) * 100);

  const solvedProblems = ALL_CURATED_LEETCODE_PROBLEMS.filter(
    ({ problem }) => problemStatuses[problem.id] === 'solved'
  ).length;

  const oopsExerciseCount = subjectTopics.reduce(
    (sum, t) =>
      sum +
      (getOopTopicResource(t.id, t.unitNumber, t.title, t.difficulty).customExercises?.length ?? 0),
    0
  );

  const sectionScopeIds = new Set(subjectUnits.map((u) => u.id));
  const fullAssessmentKey = activeSubjectId === 'oops' ? 'oops-all' : 'all';
  const subjectQuizzesDone = Object.keys(quizScores).filter(
    (k) => sectionScopeIds.has(k) || k === fullAssessmentKey
  ).length;
  const subjectQuizzesTotal = subjectUnits.length + 1;

  const continueTopic =
    TOPICS_BY_ID[currentTopicBySubject[activeSubjectId]] ??
    subjectTopics.find((t) => !completedTopicIds.includes(t.id)) ??
    subjectTopics[0];

  const weakTopicIds =
    activeSubjectId === 'dsa'
      ? Array.from(
          new Set(
            ALL_CURATED_LEETCODE_PROBLEMS.filter(
              ({ problem }) => problemStatuses[problem.id] === 'needs-revision'
            ).map((item) => item.topicId)
          )
        )
      : [];

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-slate-900 dark:bg-[#111318] dark:text-slate-100">
      <Navbar />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        {/* Subject Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 dark:border-zinc-800 dark:bg-[#181b22]">
            {SUBJECTS.map((subj) => {
              const selected = subj.id === activeSubjectId;
              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => setActiveSubjectId(subj.id)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
                    selected
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {subj.title} ({subj.sectionCount} {subj.sectionKind === 'module' ? 'Modules' : 'Units'})
                </button>
              );
            })}
          </div>
          <Link
            to="/dashboard"
            className="text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Subject Dashboard →
          </Link>
        </div>

        {/* Header + Continue Learning */}
        <div className="clean-panel flex flex-wrap items-center justify-between gap-4 rounded-lg p-5">
          <div className="max-w-2xl">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Structured {subject.title} Roadmap
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Follow the complete {subject.sectionCount}-{subject.sectionKind} {subject.shortTitle}{' '}
              curriculum sequentially: Not Started → Learning → Practice → Completed. Prerequisites are
              recommended, never locked.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {continueTopic && (
              <Link
                to={getTopicPath(continueTopic)}
                className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Continue: {continueTopic.shortTitle}
              </Link>
            )}
            <Link
              to="/tracker"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
            >
              <Code2 className="h-3.5 w-3.5" />
              Practice Tracker
            </Link>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="clean-panel rounded-lg p-4">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Syllabus Completion</span>
              <BookOpen className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{pct}%</div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-zinc-800">
              <div className="h-full rounded-full bg-blue-600" style={{ width: `${pct}%` }} />
            </div>
          </div>

          <div className="clean-panel rounded-lg p-4">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Topics Mastered</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {doneTopics} <span className="text-sm font-normal text-slate-400">/ {totalTopics}</span>
            </div>
          </div>

          <div className="clean-panel rounded-lg p-4">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{activeSubjectId === 'dsa' ? 'LeetCode Solved' : 'OOPS C++ Exercises'}</span>
              <Code2 className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {activeSubjectId === 'dsa' ? (
                <>
                  {solvedProblems}{' '}
                  <span className="text-sm font-normal text-slate-400">
                    / {ALL_CURATED_LEETCODE_PROBLEMS.length}
                  </span>
                </>
              ) : (
                <>
                  {oopsExerciseCount}{' '}
                  <span className="text-sm font-normal text-slate-400">design &amp; debug</span>
                </>
              )}
            </div>
          </div>

          <div className="clean-panel rounded-lg p-4">
            <div className="text-xs text-slate-500">
              {subject.sectionKind === 'module' ? 'Module Quizzes Recorded' : 'Unit Quizzes Recorded'}
            </div>
            <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {subjectQuizzesDone}{' '}
              <span className="text-sm font-normal text-slate-400">/ {subjectQuizzesTotal}</span>
            </div>
            <Link to="/practice" className="text-xs text-blue-600 hover:underline dark:text-blue-400">
              View Assessments →
            </Link>
          </div>
        </div>

        {/* Weak / Needs Revision Topics */}
        {weakTopicIds.length > 0 && (
          <div className="clean-panel rounded-lg border-amber-300 bg-amber-50/50 p-4 dark:border-amber-800 dark:bg-amber-500/10">
            <h2 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              Topics Marked Needs Revision
            </h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {weakTopicIds.map((tid) => {
                const t = TOPICS_BY_ID[tid];
                if (!t) return null;
                return (
                  <Link
                    key={tid}
                    to={getTopicPath(t)}
                    className="inline-flex items-center gap-1 rounded border border-amber-300 bg-white px-2.5 py-1 text-xs font-medium text-amber-900 dark:border-amber-700 dark:bg-zinc-900 dark:text-amber-200"
                  >
                    {t.shortTitle} <ArrowRight className="h-3 w-3" />
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Sequential Subject Sections */}
        <div className="space-y-6">
          {subjectUnits.map((unit) => (
            <TopicRoadmap key={unit.id} unit={unit} />
          ))}
        </div>
      </main>
    </div>
  );
};
