import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Circle, Search } from 'lucide-react';
import { ALL_TOPICS, TOPICS_BY_ID, UNITS } from '../data/syllabus';
import { Navbar } from '../components/layout/Navbar';
import { useAppStore } from '../store/useAppStore';

export const DashboardPage: React.FC = () => {
  const { completedTopicIds, recentTopicIds, currentTopicId, quizScores } = useAppStore();
  const [query, setQuery] = useState('');

  const overallPct = Math.round((completedTopicIds.length / ALL_TOPICS.length) * 100);
  const nextRecommended =
    ALL_TOPICS.find((t) => !completedTopicIds.includes(t.id)) ?? ALL_TOPICS[0];
  const currentTopic = TOPICS_BY_ID[currentTopicId] ?? ALL_TOPICS[0];
  const currentUnit = UNITS.find((u) => u.id === currentTopic.unitId) ?? UNITS[0];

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
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Learning Dashboard</h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Track progress across all six units and jump directly into any 3D visualization.
            </p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topics (e.g. Linked List, Dijkstra)..."
              className="w-full rounded-md border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-100"
            />
          </div>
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
                    to={`/learn/${t.id}`}
                    className="flex items-center justify-between rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs hover:border-blue-500 dark:border-zinc-700 dark:bg-zinc-800"
                  >
                    <span className="font-medium text-slate-800 dark:text-slate-200">{t.title}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Compact Progress Summary Strip */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="clean-panel rounded-lg p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">Overall Progress</div>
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
              {completedTopicIds.length}
              <span className="text-sm font-normal text-slate-400"> / {ALL_TOPICS.length}</span>
            </div>
          </div>

          <div className="clean-panel rounded-lg p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">Current Unit</div>
            <div className="mt-1 text-base font-bold text-slate-900 dark:text-white">
              Unit {currentUnit.roman}
            </div>
            <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">{currentUnit.title}</p>
          </div>

          <div className="clean-panel rounded-lg p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">Assessments Completed</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {Object.keys(quizScores).length}
            </div>
            <Link to="/practice" className="mt-0.5 inline-block text-xs text-blue-600 hover:underline dark:text-blue-400">
              Go to Quizzes →
            </Link>
          </div>
        </div>

        {/* Recommended Next + Recently Explored */}
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="clean-panel rounded-lg p-5 lg:col-span-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Recommended Next
            </span>
            <h2 className="mt-1.5 text-lg font-bold text-slate-900 dark:text-white">
              {nextRecommended.title}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {nextRecommended.content.whatIsIt}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Link
                to={`/learn/${nextRecommended.id}`}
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
                Unit {nextRecommended.unitNumber} • {nextRecommended.estimatedMinutes} min •{' '}
                {nextRecommended.difficulty}
              </span>
            </div>
          </div>

          <div className="clean-panel rounded-lg p-5">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Recently Explored
            </h2>
            <div className="space-y-1.5">
              {recentTopicIds.map((id) => {
                const t = TOPICS_BY_ID[id];
                if (!t) return null;
                return (
                  <Link
                    key={id}
                    to={`/learn/${id}`}
                    className="flex items-center justify-between rounded border border-slate-200 bg-slate-50 px-3 py-2 text-xs hover:border-slate-400 dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    <span className="truncate font-medium text-slate-700 dark:text-slate-200">
                      {t.shortTitle}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">U{t.unitNumber}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Clean LeetCode-style Problem/Topic Table by Unit */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Unit-Wise Syllabus</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {UNITS.map((unit) => {
              const unitTopics = ALL_TOPICS.filter((t) => t.unitId === unit.id);
              const done = unitTopics.filter((t) => completedTopicIds.includes(t.id)).length;
              return (
                <div key={unit.id} className="clean-panel overflow-hidden rounded-lg">
                  <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900/60">
                    <div>
                      <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                        Unit {unit.roman}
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
                            to={`/learn/${t.id}`}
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
