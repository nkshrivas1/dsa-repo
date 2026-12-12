import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Info } from 'lucide-react';
import { ALL_CURATED_LEETCODE_PROBLEMS } from '../data/resources/dsaResources';
import { getOopTopicResource } from '../data/resources/oopsResources';
import {
  getTopicPath,
  getTopicsForSubject,
  getUnitsForSubject,
  SUBJECTS,
  TOPICS_BY_ID,
} from '../data/syllabus';
import { ProblemDifficulty, ProblemStatus, UnitId } from '../types/syllabus';
import { Navbar } from '../components/layout/Navbar';
import { ProblemDifficultyBadge } from '../components/learning/ProblemDifficultyBadge';
import { useAppStore } from '../store/useAppStore';
import { usePageSeo } from '../utils/seo';

export const PracticeTrackerPage: React.FC = () => {
  const {
    activeSubjectId,
    setActiveSubjectId,
    completedTopicIds,
    problemStatuses,
    setProblemStatus,
    quizScores,
  } = useAppStore();
  const [unitFilter, setUnitFilter] = useState<UnitId | 'all'>('all');
  const [diffFilter, setDiffFilter] = useState<ProblemDifficulty | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<ProblemStatus | 'all'>('all');

  usePageSeo({
    title: 'Personal Practice Tracker — LeetCode & OOPS Exercises | DSAverse',
    description:
      'Track solved LeetCode problems, revision status, and unit-wise assessment scores across DSA and OOPS Using C++.',
    canonicalPath: '/tracker',
  });

  const dsaUnits = useMemo(() => getUnitsForSubject('dsa'), []);
  const oopsModules = useMemo(() => getUnitsForSubject('oops'), []);
  const oopsTopics = useMemo(() => getTopicsForSubject('oops'), []);

  const stats = useMemo(() => {
    let attempted = 0;
    let solved = 0;
    let revision = 0;
    const byDiff = { Easy: 0, Medium: 0, Hard: 0 };

    ALL_CURATED_LEETCODE_PROBLEMS.forEach(({ problem }) => {
      const st = problemStatuses[problem.id] ?? 'not-started';
      if (st === 'attempted') attempted++;
      if (st === 'needs-revision') revision++;
      if (st === 'solved') {
        solved++;
        byDiff[problem.difficulty]++;
      }
    });

    const totalTouched = solved + attempted + revision;
    const accuracy = totalTouched ? Math.round((solved / totalTouched) * 100) : 0;
    return { attempted: totalTouched, solved, revision, byDiff, accuracy };
  }, [problemStatuses]);

  const filtered = useMemo(() => {
    return ALL_CURATED_LEETCODE_PROBLEMS.filter((item) => {
      const st = problemStatuses[item.problem.id] ?? 'not-started';
      if (unitFilter !== 'all' && item.unitId !== unitFilter) return false;
      if (diffFilter !== 'all' && item.problem.difficulty !== diffFilter) return false;
      if (statusFilter !== 'all' && st !== statusFilter) return false;
      return true;
    });
  }, [unitFilter, diffFilter, statusFilter, problemStatuses]);

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-slate-900 dark:bg-[#111318] dark:text-slate-100">
      <Navbar />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Personal Practice Tracker
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {activeSubjectId === 'dsa'
                ? 'Track your curated LeetCode problem progress across all six DSA units.'
                : 'Track C++ OOPS design/debugging exercises and Module 1–9 assessment progress.'}
            </p>
          </div>
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 dark:border-zinc-800 dark:bg-[#181b22]">
            {SUBJECTS.map((subj) => (
              <button
                key={subj.id}
                type="button"
                onClick={() => setActiveSubjectId(subj.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  activeSubjectId === subj.id
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {subj.title}
              </button>
            ))}
          </div>
        </div>

        {activeSubjectId === 'oops' ? (
          <div className="space-y-6">
            <div className="grid gap-3 sm:grid-cols-3">
              {oopsModules.map((mod) => {
                const modTopics = oopsTopics.filter((t) => t.unitId === mod.id);
                const done = modTopics.filter((t) => completedTopicIds.includes(t.id)).length;
                const q = quizScores[mod.id];
                const sampleRes = getOopTopicResource(
                  mod.topicIds[0],
                  mod.number,
                  mod.title,
                  'Intermediate'
                );
                const firstTopic = TOPICS_BY_ID[mod.topicIds[0]];
                return (
                  <div key={mod.id} className="clean-panel flex flex-col justify-between rounded-lg p-4 text-xs">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-blue-600 dark:text-blue-400">
                          {mod.displayLabel ?? `Module ${mod.number}`}
                        </span>
                        <span className="font-mono text-slate-500">
                          {done}/{modTopics.length} topics
                        </span>
                      </div>
                      <h2 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                        {mod.title}
                      </h2>
                      <div className="mt-2 space-y-1.5">
                        {(sampleRes.customExercises ?? []).map((ex) => (
                          <div
                            key={ex.title}
                            className="clean-subtle rounded px-2.5 py-1.5 text-[11px] text-slate-600 dark:text-slate-300"
                          >
                            <span className="font-semibold text-slate-800 dark:text-slate-100">
                              [{ex.kind}]
                            </span>{' '}
                            {ex.title}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 dark:border-zinc-800">
                      <span className="text-[11px] text-slate-500">
                        Quiz: {q ? `${q.score}/${q.total}` : 'Not taken'}
                      </span>
                      {firstTopic && (
                        <Link
                          to={getTopicPath(firstTopic)}
                          className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
                        >
                          Practice in 3D →
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <>

        {/* Self-reported Transparency Notice */}
        <div className="clean-panel flex items-start gap-2.5 rounded-lg p-3.5 text-xs text-slate-600 dark:text-slate-300">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
          <span>
            <strong>Note on Progress Tracking:</strong> Statuses (Not Started, Attempted, Solved,
            Needs Revision) are self-reported and stored locally in your browser—DSAverse does not
            automatically sync submissions from external LeetCode or GeeksforGeeks accounts.
          </span>
        </div>

        {/* KPI Cards */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="clean-panel rounded-lg p-4">
            <div className="text-xs text-slate-500">Problems Attempted</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {stats.attempted}
            </div>
          </div>
          <div className="clean-panel rounded-lg p-4">
            <div className="text-xs text-slate-500">Problems Solved</div>
            <div className="mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {stats.solved}{' '}
              <span className="text-xs font-normal text-slate-400">
                / {ALL_CURATED_LEETCODE_PROBLEMS.length}
              </span>
            </div>
          </div>
          <div className="clean-panel rounded-lg p-4">
            <div className="text-xs text-slate-500">Solved Breakdown</div>
            <div className="mt-1.5 flex gap-2 text-xs font-semibold">
              <span className="text-emerald-600">E: {stats.byDiff.Easy}</span>
              <span className="text-amber-600">M: {stats.byDiff.Medium}</span>
              <span className="text-rose-600">H: {stats.byDiff.Hard}</span>
            </div>
          </div>
          <div className="clean-panel rounded-lg p-4">
            <div className="text-xs text-slate-500">Solve Rate</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {stats.accuracy}%
            </div>
          </div>
          <div className="clean-panel rounded-lg p-4">
            <div className="text-xs text-slate-500">Needs Revision</div>
            <div className="mt-1 text-2xl font-bold text-amber-600 dark:text-amber-400">
              {stats.revision}
            </div>
          </div>
        </div>

        {/* Unit-Wise Practice & Quiz Summary */}
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {dsaUnits.map((u) => {
            const unitProbs = ALL_CURATED_LEETCODE_PROBLEMS.filter((p) => p.unitId === u.id);
            const unitSolved = unitProbs.filter(
              (p) => problemStatuses[p.problem.id] === 'solved'
            ).length;
            const q = quizScores[u.id];
            return (
              <div key={u.id} className="clean-panel rounded-lg p-3 text-xs">
                <div className="font-semibold text-blue-600 dark:text-blue-400">
                  {u.displayLabel ?? `Unit ${u.roman}`}
                </div>
                <div className="mt-1 font-mono text-slate-700 dark:text-slate-200">
                  LC: {unitSolved}/{unitProbs.length}
                </div>
                <div className="text-[11px] text-slate-500">
                  Quiz: {q ? `${q.score}/${q.total}` : 'Not taken'}
                </div>
              </div>
            );
          })}
        </div>

        {/* Filters */}
        <div className="clean-panel flex flex-wrap items-center gap-3 rounded-lg p-3 text-xs">
          <select
            value={unitFilter}
            onChange={(e) => setUnitFilter(e.target.value as UnitId | 'all')}
            aria-label="Filter by Unit"
            className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1.5 dark:border-zinc-700 dark:bg-zinc-900"
          >
            <option value="all">All Units</option>
            {dsaUnits.map((u) => (
              <option key={u.id} value={u.id}>
                {u.displayLabel ?? `Unit ${u.roman}`}
              </option>
            ))}
          </select>

          <select
            value={diffFilter}
            onChange={(e) => setDiffFilter(e.target.value as ProblemDifficulty | 'all')}
            aria-label="Filter by Difficulty"
            className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1.5 dark:border-zinc-700 dark:bg-zinc-900"
          >
            <option value="all">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as ProblemStatus | 'all')}
            aria-label="Filter by Status"
            className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1.5 dark:border-zinc-700 dark:bg-zinc-900"
          >
            <option value="all">All Statuses</option>
            <option value="not-started">Not Started</option>
            <option value="attempted">Attempted</option>
            <option value="solved">Solved</option>
            <option value="needs-revision">Needs Revision</option>
          </select>

          <span className="ml-auto font-mono text-slate-500">Showing {filtered.length} problems</span>
        </div>

        {/* Problem Table */}
        <div className="clean-panel overflow-hidden rounded-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500 dark:bg-zinc-900/70 dark:text-slate-400">
                <tr>
                  <th className="px-4 py-2.5">Problem</th>
                  <th className="px-4 py-2.5">Difficulty</th>
                  <th className="px-4 py-2.5">DSAverse Topic</th>
                  <th className="px-4 py-2.5">Relevance</th>
                  <th className="px-4 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
                {filtered.map(({ problem, topicId, topicTitle }) => {
                  const st = problemStatuses[problem.id] ?? 'not-started';
                  return (
                    <tr key={problem.id} className="hover:bg-slate-50/70 dark:hover:bg-zinc-900/40">
                      <td className="px-4 py-2.5 font-semibold">
                        <a
                          href={problem.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-slate-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
                        >
                          {problem.title}
                          <ExternalLink className="h-3 w-3 text-slate-400" />
                        </a>
                      </td>
                      <td className="px-4 py-2.5">
                        <ProblemDifficultyBadge difficulty={problem.difficulty} />
                      </td>
                      <td className="px-4 py-2.5">
                        <Link
                          to={getTopicPath(topicId)}
                          className="text-blue-600 hover:underline dark:text-blue-400"
                        >
                          {topicTitle}
                        </Link>
                      </td>
                      <td className="max-w-xs px-4 py-2.5 text-slate-600 dark:text-slate-400">
                        {problem.relevance}
                      </td>
                      <td className="px-4 py-2.5">
                        <select
                          value={st}
                          onChange={(e) =>
                            setProblemStatus(problem.id, e.target.value as ProblemStatus)
                          }
                          aria-label={`Status for ${problem.title}`}
                          className="rounded border border-slate-200 bg-white px-2 py-1 text-xs dark:border-zinc-700 dark:bg-zinc-800"
                        >
                          <option value="not-started">Not Started</option>
                          <option value="attempted">Attempted</option>
                          <option value="solved">Solved</option>
                          <option value="needs-revision">Needs Revision</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
          </>
        )}
      </main>
    </div>
  );
};
