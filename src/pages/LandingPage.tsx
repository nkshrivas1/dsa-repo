import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Box, Play } from 'lucide-react';
import {
  ALL_TOPICS,
  getTopicPath,
  getTopicsForSubject,
  getUnitsForSubject,
  SUBJECTS,
  SUBJECTS_BY_ID,
  UNITS,
} from '../data/syllabus';
import { SubjectId } from '../types/syllabus';
import { Navbar } from '../components/layout/Navbar';
import { HeroScene3D } from '../components/visualization/HeroScene3D';
import { useAppStore } from '../store/useAppStore';
import { usePageSeo } from '../utils/seo';

const FEATURED_DEMOS = [
  {
    id: 'singly-linked-list-insertion',
    title: 'Linked List Pointer Rewiring',
    unit: 'Unit II',
    desc: 'Inspect 3D cuboid nodes with separate data & pointer sockets, heap addresses, and smooth arrows.',
  },
  {
    id: 'bubble-sort',
    title: 'Sorting Algorithms in 3D',
    unit: 'Unit I & IV',
    desc: 'Compare Bubble, Insertion, Selection, Merge, and Quick Sort with live C++ line sync.',
  },
  {
    id: 'expression-transformation',
    title: 'Infix → Postfix & Prefix Stack',
    unit: 'Unit III',
    desc: 'Enter custom arithmetic expressions and step through the 3D operator stack.',
  },
  {
    id: 'towers-of-hanoi',
    title: 'Recursive Towers of Hanoi',
    unit: 'Unit IV',
    desc: 'Adjust disk counts and watch all 2ⁿ - 1 optimal moves execute smoothly.',
  },
  {
    id: 'heap-sort',
    title: 'Heap Tree + Array View',
    unit: 'Unit V',
    desc: 'See Max/Min Heapify-Up, Heapify-Down, and HeapSort in synchronized tree and array views.',
  },
  {
    id: 'dijkstra-algorithm',
    title: "Dijkstra's & Bellman-Ford Graphs",
    unit: 'Unit VI',
    desc: 'Build custom 3D directed graphs, test negative weights, and trace shortest paths.',
  },
];

export const LandingPage: React.FC = () => {
  const { activeSubjectId, setActiveSubjectId, completedTopicIds, currentTopicBySubject } =
    useAppStore();
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>(activeSubjectId);

  usePageSeo({
    title: 'DSAverse — Interactive 3D DSA, OOPS & DAA Practice Platform',
    description:
      'Master Data Structures, Algorithms, OOPS in C++, and CSE 408 Design & Analysis of Algorithms (DAA) with interactive 3D visualizations, C++ code runner, and 180+ MCQs.',
    canonicalPath: '/',
  });

  const visibleSubject = SUBJECTS_BY_ID[selectedSubject];
  const visibleUnits = getUnitsForSubject(selectedSubject);
  const labTopicId =
    currentTopicBySubject[activeSubjectId] || SUBJECTS_BY_ID[activeSubjectId].defaultTopicId;

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-slate-900 dark:bg-[#111318] dark:text-slate-100">
      <Navbar />

      {/* Clean Studio Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white dark:border-zinc-800 dark:bg-[#161920]">
        <HeroScene3D />
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:py-28">
          <div className="max-w-xl rounded-xl border border-slate-200/80 bg-white/85 p-6 backdrop-blur-md dark:border-zinc-800 dark:bg-[#181b22]/85 sm:p-8">
            <div className="mb-3 inline-block rounded border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300">
              DSA Using C++ (6 Units) • OOPS Using C++ (9 Modules)
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Master C++ Systems &amp; DSA in 3D.
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              Learn Data Structures, Algorithms, and Object-Oriented Programming with C++ through
              interactive 3D models, step-by-step memory visualizations, and runnable C++ code.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/roadmap"
                className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Start Learning Roadmap
              </Link>
              <Link
                to={getTopicPath(labTopicId)}
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
              >
                <Box className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                Open {SUBJECTS_BY_ID[activeSubjectId].shortTitle} 3D Lab
              </Link>
            </div>
          </div>

          {/* Clean Compact Stats */}
          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Subjects', value: String(SUBJECTS.length) },
              { label: 'Units & Modules', value: String(UNITS.length) },
              { label: 'Interactive Topics', value: String(ALL_TOPICS.length) },
              { label: 'C++ Code Runner', value: 'Live' },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-lg border border-slate-200 bg-white/90 px-4 py-3 dark:border-zinc-800 dark:bg-[#181b22]/90"
              >
                <div className="text-lg font-bold text-slate-900 dark:text-white">{s.value}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subject Track Cards */}
      <section className="mx-auto max-w-6xl px-4 pt-12">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
              Choose Your Subject
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Independent structured tracks with dedicated progress tracking, roadmaps, and 3D scenes.
            </p>
          </div>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            Subject Dashboard <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {SUBJECTS.map((subj) => {
            const subjTopics = getTopicsForSubject(subj.id);
            const subjDone = subjTopics.filter((t) => completedTopicIds.includes(t.id)).length;
            const pct = Math.round((subjDone / Math.max(1, subjTopics.length)) * 100);
            const continueId = currentTopicBySubject[subj.id] || subj.defaultTopicId;
            return (
              <div
                key={subj.id}
                className="clean-panel flex flex-col justify-between rounded-lg p-5 transition hover:border-slate-400 dark:hover:border-zinc-600"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-semibold text-slate-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200">
                      {subj.sectionCount} {subj.sectionKind === 'module' ? 'Modules' : 'Units'} •{' '}
                      {subjTopics.length} Topics
                    </span>
                    <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                      {pct}% complete
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                    {subj.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {subj.description}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    to={getTopicPath(continueId)}
                    onClick={() => setActiveSubjectId(subj.id)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                  >
                    Continue Learning <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/roadmap"
                    onClick={() => setActiveSubjectId(subj.id)}
                    className="rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
                  >
                    View Roadmap
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dedicated DAA MCQ Practice Banner */}
        <div className="clean-panel mt-4 flex flex-wrap items-center justify-between gap-4 rounded-lg p-5">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded border border-blue-200 bg-blue-50 px-2 py-0.5 font-semibold text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-300">
                CSE 408 • Exam Question Bank
              </span>
              <span className="font-mono text-slate-500 dark:text-slate-400">
                6 Units • 36 Topics • 180 MCQs + 18 Numericals
              </span>
            </div>
            <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
              Design &amp; Analysis of Algorithms (DAA) Practice Bank
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Practice unit-wise MCQs and worked numerical problems covering Asymptotic Analysis,
              Recurrences, String Matching (KMP &amp; Rabin-Karp), Dynamic Programming, Graph
              Algorithms, Backtracking, Branch &amp; Bound, and Complexity Classes.
            </p>
          </div>
          <Link
            to="/practice/daa"
            className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
          >
            Practice 198 DAA Questions <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* Subject Syllabus Sections */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
              {visibleSubject.title} Syllabus
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {visibleSubject.sectionCount}{' '}
              {visibleSubject.sectionKind === 'module' ? 'modules' : 'units'} covering every topic
              in {visibleSubject.title}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-md border border-slate-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-[#181b22]">
              {SUBJECTS.map((subj) => (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => {
                    setSelectedSubject(subj.id);
                    setActiveSubjectId(subj.id);
                  }}
                  className={`rounded px-3 py-1 text-xs font-semibold transition ${
                    selectedSubject === subj.id
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {subj.title}
                </button>
              ))}
            </div>
            <Link
              to="/complexity"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              Complexity Lab <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {visibleUnits.map((unit) => {
            const label = unit.displayLabel ?? `Unit ${unit.roman}`;
            return (
              <Link
                key={unit.id}
                to={getTopicPath(unit.topicIds[0])}
                onClick={() => setActiveSubjectId(unit.subjectId)}
                className="clean-panel group flex flex-col justify-between rounded-lg p-5 transition hover:border-slate-400 dark:hover:border-zinc-600"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-blue-600 dark:text-blue-400">{label}</span>
                    <span className="font-mono text-slate-400">{unit.topicIds.length} topics</span>
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                    {unit.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {unit.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1 text-xs font-medium text-slate-700 group-hover:text-blue-600 dark:text-slate-300 dark:group-hover:text-blue-400">
                  Open {label} <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Interactive Demonstrations */}
      <section className="border-t border-slate-200 bg-white py-14 dark:border-zinc-800 dark:bg-[#161920]">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
            Featured 3D Demonstrations
          </h2>
          <p className="mt-1 mb-6 text-xs text-slate-500 dark:text-slate-400">
            Jump directly into interactive 3D visualizations.
          </p>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_DEMOS.map((demo) => (
              <Link
                key={demo.id}
                to={getTopicPath(demo.id)}
                className="clean-panel group rounded-lg p-4 transition hover:border-slate-400 dark:hover:border-zinc-600"
              >
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {demo.unit}
                </span>
                <h3 className="mt-1 text-sm font-bold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                  {demo.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {demo.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 py-8 text-xs text-slate-500 dark:border-zinc-800 dark:text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 sm:flex-row sm:items-center">
          <div>
            <span className="font-semibold text-slate-800 dark:text-slate-200">DSAverse</span> —
            Interactive 3D Data Structures &amp; Algorithms Learning Platform
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/roadmap" className="hover:text-slate-900 dark:hover:text-white">Roadmap</Link>
            <Link to="/dashboard" className="hover:text-slate-900 dark:hover:text-white">Dashboard</Link>
            <Link to="/tracker" className="hover:text-slate-900 dark:hover:text-white">Practice Tracker</Link>
            <Link to="/complexity" className="hover:text-slate-900 dark:hover:text-white">Complexity</Link>
            <Link to="/practice" className="hover:text-slate-900 dark:hover:text-white">Practice</Link>
            <Link to="/practice/daa" className="hover:text-slate-900 dark:hover:text-white">DAA MCQs</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
