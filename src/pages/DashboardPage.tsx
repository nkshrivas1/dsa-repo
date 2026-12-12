import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Circle, Search } from 'lucide-react';
import {
  ALL_TOPICS,
  getTopicPath,
  getTopicsForSubject,
  getUnitsForSubject,
  SUBJECTS,
  SUBJECTS_BY_ID,
  TOPICS_BY_ID,
  UNITS,
} from '../data/syllabus';
import { Navbar } from '../components/layout/Navbar';
import { useAppStore } from '../store/useAppStore';
import { usePageSeo } from '../utils/seo';

export const DashboardPage: React.FC = () => {
  const {
    activeSubjectId,
    setActiveSubjectId,
    completedTopicIds,
    recentTopicIds,
    currentTopicBySubject,
    quizScores,
  } = useAppStore();
  const [query, setQuery] = useState('');

  usePageSeo({
    title: 'Subject Dashboard — DSA & OOPS Using C++ | DSAverse',
    description:
      'Track your topic completion, practice assessments, and jump into DSA Using C++, OOPS Using C++, and CSE 408 DAA MCQs.',
    canonicalPath: '/dashboard',
  });

  const activeSubject = SUBJECTS_BY_ID[activeSubjectId];
  const subjectUnits = getUnitsForSubject(activeSubjectId);
  const subjectTopics = getTopicsForSubject(activeSubjectId);
  const subjectCompletedCount = subjectTopics.filter((t) =>
    completedTopicIds.includes(t.id)
  ).length;
  const overallPct = Math.round((subjectCompletedCount / Math.max(1, subjectTopics.length)) * 100);
  const nextRecommended =
    subjectTopics.find((t) => !completedTopicIds.includes(t.id)) ?? subjectTopics[0];
  const currentTopicIdForSubject = currentTopicBySubject[activeSubjectId] || activeSubject.defaultTopicId;
  const currentTopic = TOPICS_BY_ID[currentTopicIdForSubject] ?? subjectTopics[0];
  const currentUnit = subjectUnits.find((u) => u.id === currentTopic?.unitId) ?? subjectUnits[0];
  const subjectRecentTopics = recentTopicIds
    .map((id) => TOPICS_BY_ID[id])
    .filter((t): t is NonNullable<typeof t> => Boolean(t && t.subjectId === activeSubjectId));

  const sectionScopeIds = new Set(subjectUnits.map((u) => u.id));
  const fullAssessmentKey = activeSubjectId === 'oops' ? 'oops-all' : 'all';
  const subjectAssessmentsDone = Object.keys(quizScores).filter(
    (k) => sectionScopeIds.has(k) || k === fullAssessmentKey
  ).length;

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return ALL_TOPICS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.subtopics.some((s) => s.toLowerCase().includes(q))
    ).slice(0, 12);
  }, [query]);

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-slate-900 dark:bg-[#111318] dark:text-slate-100">
      <Navbar />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Subject Dashboard</h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Switch between DSA Using C++ and OOPS Using C++ with independent progress and roadmaps.
            </p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search DSA or OOPS topics (e.g. Inheritance, Dijkstra)..."
              className="w-full rounded-md border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-100"
            />
          </div>
        </div>

        {/* Independent Subject Overview Cards */}
        <div className="grid gap-4 md:grid-cols-2">
          {SUBJECTS.map((subj) => {
            const subjTopics = getTopicsForSubject(subj.id);
            const subjDone = subjTopics.filter((t) => completedTopicIds.includes(t.id)).length;
            const subjPct = Math.round((subjDone / Math.max(1, subjTopics.length)) * 100);
            const subjContinue =
              TOPICS_BY_ID[currentTopicBySubject[subj.id]] ??
              subjTopics.find((t) => !completedTopicIds.includes(t.id)) ??
              subjTopics[0];
            const isSelected = subj.id === activeSubjectId;
            return (
              <div
                key={subj.id}
                className={`clean-panel flex flex-col justify-between rounded-lg p-5 transition ${
                  isSelected ? 'ring-1 ring-blue-500 dark:ring-blue-400' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-semibold text-slate-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200">
                      {subj.sectionCount} {subj.sectionKind === 'module' ? 'Modules' : 'Units'} •{' '}
                      {subjTopics.length} Topics
                    </span>
                    <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                      {subjPct}% ({subjDone}/{subjTopics.length})
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveSubjectId(subj.id)}
                    className="mt-2.5 text-left"
                  >
                    <h2 className="text-base font-bold text-slate-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400">
                      {subj.title}
                    </h2>
                  </button>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {subj.description}
                  </p>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-zinc-800">
                    <div
                      className="h-full rounded-full bg-emerald-600 transition-all"
                      style={{ width: `${subjPct}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {subjContinue && (
                    <Link
                      to={getTopicPath(subjContinue)}
                      onClick={() => setActiveSubjectId(subj.id)}
                      className="rounded-md bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                    >
                      Continue Learning
                    </Link>
                  )}
                  <Link
                    to="/roadmap"
                    onClick={() => setActiveSubjectId(subj.id)}
                    className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
                  >
                    View Roadmap
                  </Link>
                  {!isSelected && (
                    <button
                      type="button"
                      onClick={() => setActiveSubjectId(subj.id)}
                      className="ml-auto text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Inspect Track
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {query.trim() && (
          <div className="clean-panel rounded-lg p-4">
            <h2 className="mb-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              Matching Topics ({searchResults.length})
            </h2>
            {searchResults.length === 0 ? (
              <p className="text-xs text-slate-500">No topics matched &ldquo;{query}&rdquo;.</p>
            ) : (
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {searchResults.map((t) => (
                  <Link
                    key={t.id}
                    to={getTopicPath(t)}
                    className="flex items-center justify-between rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs hover:border-blue-500 dark:border-zinc-700 dark:bg-zinc-800"
                  >
                    <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                      <span className="mr-1.5 font-mono text-[10px] text-slate-400">
                        [{SUBJECTS_BY_ID[t.subjectId ?? 'dsa'].shortTitle}]
                      </span>
                      {t.title}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Compact Progress Summary Strip */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="clean-panel rounded-lg p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {activeSubject.shortTitle} Progress
            </div>
            <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{overallPct}%</div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-zinc-800">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all"
                style={{ width: `${overallPct}%` }}
              />
            </div>
          </div>

          <div className="clean-panel rounded-lg p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">Completed Topics</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {subjectCompletedCount}
              <span className="text-sm font-normal text-slate-400"> / {subjectTopics.length}</span>
            </div>
          </div>

          <div className="clean-panel rounded-lg p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {activeSubject.sectionKind === 'module' ? 'Current Module' : 'Current Unit'}
            </div>
            <div className="mt-1 text-base font-bold text-slate-900 dark:text-white">
              {currentUnit?.displayLabel ?? `Unit ${currentUnit?.roman}`}
            </div>
            <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
              {currentUnit?.title}
            </p>
          </div>

          <div className="clean-panel rounded-lg p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">Assessments Completed</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {subjectAssessmentsDone}
              <span className="text-sm font-normal text-slate-400"> / {subjectUnits.length + 1}</span>
            </div>
            <Link to="/practice" className="mt-0.5 inline-block text-xs text-blue-600 hover:underline dark:text-blue-400">
              Practice &amp; DAA MCQs →
            </Link>
          </div>
        </div>

        {/* Recommended Next + Recently Explored */}
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="clean-panel rounded-lg p-5 lg:col-span-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Recommended Next ({activeSubject.shortTitle})
            </span>
            <h2 className="mt-1.5 text-lg font-bold text-slate-900 dark:text-white">
              {nextRecommended.title}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {nextRecommended.content.whatIsIt}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Link
                to={getTopicPath(nextRecommended)}
                className="rounded-md bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
              >
                Open 3D Lesson
              </Link>
              <Link
                to="/roadmap"
                className="rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
              >
                View Full Roadmap
              </Link>
              <span className="text-xs text-slate-500">
                {activeSubject.sectionKind === 'module' ? 'Module' : 'Unit'} {nextRecommended.unitNumber} •{' '}
                {nextRecommended.estimatedMinutes} min • {nextRecommended.difficulty}
              </span>
            </div>
          </div>

          <div className="clean-panel rounded-lg p-5">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Recently Explored ({activeSubject.shortTitle})
            </h2>
            <div className="space-y-1.5">
              {subjectRecentTopics.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  No recent {activeSubject.shortTitle} topics yet. Open any lesson below to begin.
                </p>
              ) : (
                subjectRecentTopics.map((t) => (
                  <Link
                    key={t.id}
                    to={getTopicPath(t)}
                    className="flex items-center justify-between rounded border border-slate-200 bg-slate-50 px-3 py-2 text-xs hover:border-slate-400 dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    <span className="truncate font-medium text-slate-700 dark:text-slate-200">
                      {t.shortTitle}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      {t.subjectId === 'oops' ? `M${t.unitNumber}` : `U${t.unitNumber}`}
                    </span>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Clean LeetCode-style Topic Table by Unit/Module */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {activeSubject.sectionKind === 'module'
              ? 'Module-Wise OOPS Using C++ Syllabus'
              : 'Unit-Wise DSA Using C++ Syllabus'}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {subjectUnits.map((unit) => {
              const unitTopics = subjectTopics.filter((t) => t.unitId === unit.id);
              const done = unitTopics.filter((t) => completedTopicIds.includes(t.id)).length;
              return (
                <div key={unit.id} className="clean-panel overflow-hidden rounded-lg">
                  <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900/60">
                    <div>
                      <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                        {unit.displayLabel ?? `Unit ${unit.roman}`}
                      </span>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">{unit.title}</h3>
                    </div>
                    <span className="font-mono text-xs text-slate-500">
                      {done}/{unitTopics.length}
                    </span>
                  </div>
                  <ul className="divide-y divide-slate-100 dark:divide-zinc-800/80">
                    {unitTopics.map((t) => {
                      const isDone = completedTopicIds.includes(t.id);
                      return (
                        <li key={t.id}>
                          <Link
                            to={getTopicPath(t)}
                            className="flex items-center justify-between px-4 py-2 text-xs hover:bg-slate-50 dark:hover:bg-zinc-800/40"
                          >
                            <span className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                              {isDone ? (
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                              ) : (
                                <Circle className="h-3.5 w-3.5 text-slate-300 dark:text-zinc-600" />
                              )}
                              {t.title}
                            </span>
                            <span
                              className={`text-[11px] font-medium ${
                                t.difficulty === 'Beginner'
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : t.difficulty === 'Intermediate'
                                  ? 'text-amber-600 dark:text-amber-400'
                                  : 'text-rose-600 dark:text-rose-400'
                              }`}
                            >
                              {t.difficulty}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};
