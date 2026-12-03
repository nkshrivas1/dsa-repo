import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Code2, Play } from 'lucide-react';
import { ALL_TOPICS, TOPICS_BY_ID, UNITS } from '../data/syllabus';
import { ALL_CURATED_LEETCODE_PROBLEMS } from '../data/resources/dsaResources';
import { Navbar } from '../components/layout/Navbar';
import { TopicRoadmap } from '../components/roadmap/TopicRoadmap';
import { useAppStore } from '../store/useAppStore';

export const RoadmapPage: React.FC = () => {
  const { completedTopicIds, problemStatuses, quizScores, currentTopicId } = useAppStore();

  const totalTopics = ALL_TOPICS.length;
  const doneTopics = completedTopicIds.length;
  const pct = Math.round((doneTopics / Math.max(1, totalTopics)) * 100);

  const solvedProblems = ALL_CURATED_LEETCODE_PROBLEMS.filter(
    ({ problem }) => problemStatuses[problem.id] === 'solved'
  ).length;

  const continueTopic =
    TOPICS_BY_ID[currentTopicId] ??
    ALL_TOPICS.find((t) => !completedTopicIds.includes(t.id)) ??
    ALL_TOPICS[0];

  const weakTopicIds = Array.from(
    new Set(
      ALL_CURATED_LEETCODE_PROBLEMS.filter(
        ({ problem }) => problemStatuses[problem.id] === 'needs-revision'
      ).map((item) => item.topicId)
    )
  );

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-slate-900 dark:bg-[#111318] dark:text-slate-100">
      <Navbar />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        {/* Header + Continue Learning */}
        <div className="clean-panel flex flex-wrap items-center justify-between gap-4 rounded-lg p-5">
          <div className="max-w-2xl">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Structured DSA Learning Roadmap
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Follow the complete 6-unit B.Tech &amp; BCA curriculum sequentially:
              Not Started → Learning → Practice → Completed. Prerequisites are recommended, never locked.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to={`/learn/${continueTopic.id}`}
              className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Continue: {continueTopic.shortTitle}
            </Link>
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
              <span>LeetCode Solved</span>
              <Code2 className="h-4 w-4 text-amber-600" />
            </div>
            <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {solvedProblems}{' '}
              <span className="text-sm font-normal text-slate-400">
                / {ALL_CURATED_LEETCODE_PROBLEMS.length}
              </span>
            </div>
          </div>

          <div className="clean-panel rounded-lg p-4">
            <div className="text-xs text-slate-500">Unit Quizzes Recorded</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {Object.keys(quizScores).length} <span className="text-sm font-normal text-slate-400">/ 7</span>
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
                    to={`/learn/${tid}`}
                    className="inline-flex items-center gap-1 rounded border border-amber-300 bg-white px-2.5 py-1 text-xs font-medium text-amber-900 dark:border-amber-700 dark:bg-zinc-900 dark:text-amber-200"
                  >
                    {t.shortTitle} <ArrowRight className="h-3 w-3" />
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Six-Unit Sequential Roadmaps */}
        <div className="space-y-6">
          {UNITS.map((unit) => (
            <TopicRoadmap key={unit.id} unit={unit} />
          ))}
        </div>
      </main>
    </div>
  );
};
