import React, { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Box,
  CheckCircle2,
  Circle,
  Code2,
  ListChecks,
  Maximize2,
  Minus,
  PanelLeftOpen,
  Target,
} from 'lucide-react';
import {
  ALL_TOPICS,
  getAdjacentTopics,
  getTopicPath,
  getTopicsForSubject,
  SUBJECTS_BY_ID,
  TOPICS_BY_ID,
  UNITS,
} from '../data/syllabus';
import { SubjectId } from '../types/syllabus';
import { DEFAULT_VIZ_INPUTS, VizInputs, generateStepsForTopic } from '../engine/stepGenerator';
import { useStepPlayer } from '../hooks/useStepPlayer';
import { useAppStore } from '../store/useAppStore';
import { Navbar } from '../components/layout/Navbar';
import { SyllabusSidebar } from '../components/navigation/SyllabusSidebar';
import { VisualizerStage } from '../components/visualization/VisualizerStage';
import { TopicRightPanel } from '../components/learning/TopicRightPanel';
import { PrerequisiteLinks } from '../components/learning/PrerequisiteLinks';
import { ResourceLinks } from '../components/learning/ResourceLinks';
import { usePageSeo } from '../utils/seo';

interface TopicLearnPageProps {
  expectedSubject?: SubjectId;
}

export const TopicLearnPage: React.FC<TopicLearnPageProps> = ({ expectedSubject }) => {
  const { topicId } = useParams<{ topicId: string }>();
  const {
    completedTopicIds,
    currentTopicBySubject,
    toggleTopicCompleted,
    visitTopic,
  } = useAppStore();

  const matchedTopic = topicId ? TOPICS_BY_ID[topicId] : undefined;
  const redirectTarget =
    matchedTopic && (!expectedSubject || matchedTopic.subjectId !== expectedSubject)
      ? getTopicPath(matchedTopic)
      : null;

  const fallbackSubject: SubjectId = expectedSubject ?? 'dsa';
  const subjectDefaultTopic =
    TOPICS_BY_ID[currentTopicBySubject[fallbackSubject]] ??
    getTopicsForSubject(fallbackSubject)[0] ??
    ALL_TOPICS[0];

  const topic =
    matchedTopic && (!expectedSubject || matchedTopic.subjectId === expectedSubject)
      ? matchedTopic
      : subjectDefaultTopic;
  const topicSubjectId = topic.subjectId ?? 'dsa';
  const subject = SUBJECTS_BY_ID[topicSubjectId];
  const unit = UNITS.find((u) => u.id === topic.unitId) ?? UNITS[0];
  const { prev, next } = getAdjacentTopics(topic.id);

  usePageSeo({
    title: `${topic.title} — ${subject.shortTitle} 3D Visualizer | DSAverse`,
    description: topic.content.whatIsIt,
    canonicalPath: getTopicPath(topic),
  });

  const isCompleted = completedTopicIds.includes(topic.id);

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [readingMode, setReadingMode] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<'visual' | 'concept' | 'code' | 'practice'>('visual');
  const [rightTab, setRightTab] = useState<'concept' | 'code' | 'complexity' | 'practice'>('concept');
  const [inputs, setInputs] = useState<VizInputs>(DEFAULT_VIZ_INPUTS);

  // Minimize & Maximize section controls
  const [syllabusMin, setSyllabusMin] = useState(false);
  const [objectivesMin, setObjectivesMin] = useState(false);
  const [vizMin, setVizMin] = useState(false);
  const [theoryMin, setTheoryMin] = useState(false);
  const [maximized, setMaximized] = useState<'none' | 'viz' | 'theory'>('none');

  useEffect(() => {
    if (!redirectTarget) {
      visitTopic(topic.id, topicSubjectId);
      setMobilePanel('visual');
    }
  }, [topic.id, topicSubjectId, redirectTarget, visitTopic]);

  const steps = useMemo(() => generateStepsForTopic(topic, inputs), [topic, inputs]);
  const player = useStepPlayer(steps, topic.id);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'Escape' && maximized !== 'none') {
        setMaximized('none');
      } else if (e.key === 'ArrowRight') {
        player.next();
      } else if (e.key === 'ArrowLeft') {
        player.prev();
      } else if (e.key === ' ') {
        e.preventDefault();
        player.togglePlay();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [player, maximized]);

  const toggleMaximize = (target: 'viz' | 'theory') => {
    setMaximized((cur) => {
      if (cur === target) return 'none';
      if (target === 'viz') setVizMin(false);
      if (target === 'theory') setTheoryMin(false);
      return target;
    });
  };

  const minimizeViz = () => {
    if (maximized === 'viz') setMaximized('none');
    setVizMin(true);
    if (theoryMin) setTheoryMin(false);
  };

  const minimizeTheory = () => {
    if (maximized === 'theory') setMaximized('none');
    setTheoryMin(true);
    if (vizMin) setVizMin(false);
  };

  const c = topic.content;

  if (redirectTarget) {
    return <Navigate to={redirectTarget} replace />;
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#f7f8fa] text-slate-900 dark:bg-[#111318] dark:text-slate-100">
      <Navbar showSyllabusToggle onToggleSyllabus={() => setMobileSidebarOpen(true)} />

      <div className="flex min-h-0 flex-1 overflow-hidden">
        {maximized === 'none' && (
          <SyllabusSidebar
            activeTopicId={topic.id}
            mobileOpen={mobileSidebarOpen}
            onCloseMobile={() => setMobileSidebarOpen(false)}
            minimized={syllabusMin}
            onToggleMinimize={() => setSyllabusMin((v) => !v)}
          />
        )}

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          {/* Header Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2 dark:border-zinc-800 dark:bg-[#181b22]">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <span className="font-medium text-slate-500 dark:text-slate-400">
                  {subject.shortTitle}
                </span>
                <span className="text-slate-400">/</span>
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  {unit.displayLabel ?? `Unit ${unit.roman}`}
                </span>
                <span className="text-slate-400">•</span>
                <span
                  className={`font-medium ${
                    topic.difficulty === 'Beginner'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : topic.difficulty === 'Intermediate'
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {topic.difficulty}
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-500 dark:text-slate-400">{topic.estimatedMinutes} min</span>
              </div>
              <h1 className="truncate text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                {topic.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setReadingMode((v) => !v);
                  setMaximized('none');
                }}
                className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                  readingMode
                    ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300'
                }`}
              >
                {readingMode ? <Box className="h-3.5 w-3.5" /> : <BookOpen className="h-3.5 w-3.5" />}
                {readingMode ? '3D Lab Mode' : 'Reading Mode'}
              </button>

              <button
                type="button"
                onClick={() => toggleTopicCompleted(topic.id)}
                className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                  isCompleted
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Circle className="h-3.5 w-3.5 text-slate-400" />
                )}
                {isCompleted ? 'Completed' : 'Mark Complete'}
              </button>

              {prev && (
                <Link
                  to={getTopicPath(prev)}
                  className="hidden items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-600 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300 sm:inline-flex"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Prev
                </Link>
              )}
              {next && (
                <Link
                  to={getTopicPath(next)}
                  className="hidden items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-600 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300 sm:inline-flex"
                >
                  Next
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>

          {readingMode ? (
            /* Full-Page Reading Mode */
            <div className="flex-1 overflow-y-auto px-4 py-6">
              <article className="mx-auto max-w-3xl space-y-6 text-sm leading-relaxed">
                <div className="clean-panel rounded-lg p-6 space-y-4">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    1. Introduction &amp; Motivation
                  </h2>
                  {c.definition && (
                    <div className="clean-subtle rounded-md p-3.5 text-xs">
                      <strong>Formal Definition:</strong> {c.definition}
                    </div>
                  )}
                  <p className="text-slate-700 dark:text-slate-300">{c.whatIsIt}</p>
                  <p className="text-slate-700 dark:text-slate-300">{c.whyNeedIt}</p>
                  <div className="clean-subtle rounded-md p-3.5 text-xs">
                    <strong>Analogy:</strong> {c.realWorldAnalogy}
                  </div>
                  {c.syntax && (
                    <div>
                      <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Syntax
                      </h3>
                      <pre className="clean-subtle overflow-x-auto rounded-md p-3.5 font-mono text-xs text-slate-800 dark:text-slate-200">
                        {c.syntax}
                      </pre>
                    </div>
                  )}
                  {c.diagramNote && (
                    <div className="clean-subtle rounded-md p-3.5 text-xs">
                      <strong>Memory / Structure Model:</strong> {c.diagramNote}
                    </div>
                  )}
                </div>

                <PrerequisiteLinks
                  prerequisiteIds={topic.prerequisites ?? []}
                  relatedIds={topic.relatedTopicIds ?? []}
                />

                <div className="clean-panel rounded-lg p-6 space-y-3">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    2. Detailed Explanation &amp; Pseudocode
                  </h2>
                  <ul className="list-disc space-y-1.5 pl-5 text-slate-700 dark:text-slate-300">
                    {(c.detailedExplanation ?? c.howItWorks).map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                  {c.pseudocode && (
                    <pre className="clean-subtle overflow-x-auto rounded-md p-3.5 font-mono text-xs text-slate-800 dark:text-slate-200">
                      {c.pseudocode}
                    </pre>
                  )}
                </div>

                {c.dryRun && (
                  <div className="clean-panel rounded-lg p-6 space-y-3">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      3. Dry Run ({c.dryRun.sampleInput})
                    </h2>
                    <div className="overflow-x-auto rounded-md border border-slate-200 dark:border-zinc-800">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-50 text-slate-500 dark:bg-zinc-900">
                          <tr>
                            <th className="px-3 py-2">Step</th>
                            <th className="px-3 py-2">Variables</th>
                            <th className="px-3 py-2">State</th>
                            <th className="px-3 py-2">Explanation</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
                          {c.dryRun.steps.map((s, i) => (
                            <tr key={i}>
                              <td className="px-3 py-2 font-mono font-semibold">{s.step}</td>
                              <td className="px-3 py-2 font-mono text-blue-600 dark:text-blue-400">{s.variables}</td>
                              <td className="px-3 py-2 font-mono">{s.state}</td>
                              <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{s.note}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      Final Output: {c.dryRun.finalOutput}
                    </p>
                  </div>
                )}

                <div className="clean-panel rounded-lg p-6 space-y-3">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    4. C++ Implementation &amp; Complexity
                  </h2>
                  <pre className="clean-subtle overflow-x-auto rounded-md p-3.5 font-mono text-xs text-slate-800 dark:text-slate-200">
                    {c.cppCode}
                  </pre>
                  {c.codeExplanations && c.codeExplanations.length > 0 && (
                    <ul className="list-disc space-y-1 pl-5 text-xs text-slate-700 dark:text-slate-300">
                      {c.codeExplanations.map((line, i) => (
                        <li key={i}>
                          <code className="font-mono font-semibold text-slate-900 dark:text-white">
                            {line.statement}
                          </code>{' '}
                          — {line.detail}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="grid gap-3 text-xs sm:grid-cols-2">
                    <div className="clean-subtle rounded-md p-3">
                      <strong>Time:</strong> Best {c.timeComplexity.best} • Avg {c.timeComplexity.average} • Worst{' '}
                      {c.timeComplexity.worst}
                      <p className="mt-1 text-slate-600 dark:text-slate-300">{c.timeComplexity.explanation}</p>
                    </div>
                    <div className="clean-subtle rounded-md p-3">
                      <strong>Space:</strong> {c.spaceComplexity.auxiliary}
                      <p className="mt-1 text-slate-600 dark:text-slate-300">{c.spaceComplexity.explanation}</p>
                    </div>
                  </div>
                </div>

                {(c.revisionNotes || c.interviewQuestions) && (
                  <div className="clean-panel rounded-lg p-6 space-y-4 text-xs">
                    {c.revisionNotes && c.revisionNotes.length > 0 && (
                      <div>
                        <h3 className="mb-1.5 text-sm font-bold text-slate-900 dark:text-white">
                          5. Key Revision Notes
                        </h3>
                        <ul className="list-disc space-y-1 pl-5 text-slate-700 dark:text-slate-300">
                          {c.revisionNotes.map((rn, i) => (
                            <li key={i}>{rn}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {c.interviewQuestions && c.interviewQuestions.length > 0 && (
                      <div>
                        <h3 className="mb-2 text-sm font-bold text-slate-900 dark:text-white">
                          6. Interview &amp; Exam Questions
                        </h3>
                        <div className="space-y-2">
                          {c.interviewQuestions.map((iq, i) => (
                            <div key={i} className="clean-subtle rounded-md p-3">
                              <div className="font-semibold text-slate-900 dark:text-white">
                                {iq.question}
                              </div>
                              <div className="mt-1 text-slate-600 dark:text-slate-300">{iq.answer}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <ResourceLinks topicId={topic.id} />
              </article>
            </div>
          ) : (
            <>
              {/* Mobile / Tablet Panel Switcher (hidden when maximized) */}
              {maximized === 'none' && (
                <div className="grid grid-cols-4 border-b border-slate-200 bg-white p-1 dark:border-zinc-800 dark:bg-[#181b22] xl:hidden">
                  {[
                    { id: 'visual', label: '3D View', icon: Box },
                    { id: 'concept', label: 'Theory', icon: Target },
                    { id: 'code', label: 'C++', icon: Code2 },
                    { id: 'practice', label: 'Practice', icon: ListChecks },
                  ].map((item) => {
                    const Icon = item.icon;
                    const active = mobilePanel === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setMobilePanel(item.id as typeof mobilePanel);
                          if (item.id === 'visual') setVizMin(false);
                          if (item.id === 'concept' || item.id === 'code' || item.id === 'practice') {
                            setTheoryMin(false);
                            setRightTab(item.id);
                          }
                        }}
                        className={`flex items-center justify-center gap-1 rounded py-1.5 text-xs font-medium transition ${
                          active
                            ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Flexible Collapsible & Maximizable Split Workspace */}
              <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-3 xl:flex-row xl:overflow-hidden">
                {/* 1. Objectives & Prerequisites Section (Desktop) */}
                {maximized === 'none' && (
                  objectivesMin ? (
                    <div className="clean-panel hidden w-10 shrink-0 flex-col items-center rounded-lg py-3 xl:flex">
                      <button
                        type="button"
                        onClick={() => setObjectivesMin(false)}
                        aria-label="Expand objectives section"
                        title="Expand Objectives"
                        className="flex h-7 w-7 items-center justify-center rounded border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-zinc-700 dark:text-slate-300 dark:hover:bg-zinc-800"
                      >
                        <PanelLeftOpen className="h-3.5 w-3.5" />
                      </button>
                      <span className="mt-4 select-none text-[11px] font-semibold tracking-wider text-slate-400 [writing-mode:vertical-rl]">
                        OBJECTIVES
                      </span>
                    </div>
                  ) : (
                    <div className="hidden w-52 shrink-0 flex-col gap-3 overflow-y-auto xl:flex">
                      <div className="clean-panel rounded-lg p-3">
                        <div className="mb-2 flex items-center justify-between">
                          <h2 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Objectives
                          </h2>
                          <button
                            type="button"
                            onClick={() => setObjectivesMin(true)}
                            aria-label="Minimize objectives section"
                            title="Minimize Objectives"
                            className="flex h-5 w-5 items-center justify-center rounded border border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-zinc-700 dark:text-slate-400 dark:hover:bg-zinc-800"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                        </div>
                        <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                          {topic.learningObjectives.map((obj, idx) => (
                            <li key={idx} className="flex gap-1.5 leading-snug">
                              <span className="text-blue-600 dark:text-blue-400">•</span>
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <PrerequisiteLinks
                        prerequisiteIds={topic.prerequisites ?? []}
                        relatedIds={topic.relatedTopicIds ?? []}
                      />

                      <div className="mt-auto space-y-1.5">
                        {prev && (
                          <Link
                            to={getTopicPath(prev)}
                            className="clean-panel flex items-center gap-2 rounded-md p-2.5 text-xs hover:border-slate-400 dark:hover:border-zinc-600"
                          >
                            <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                            <span className="truncate text-slate-700 dark:text-slate-200">{prev.shortTitle}</span>
                          </Link>
                        )}
                        {next && (
                          <Link
                            to={getTopicPath(next)}
                            className="clean-panel flex items-center justify-between gap-2 rounded-md p-2.5 text-xs font-medium hover:border-slate-400 dark:hover:border-zinc-600"
                          >
                            <span className="truncate text-slate-900 dark:text-white">{next.shortTitle}</span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
                          </Link>
                        )}
                      </div>
                    </div>
                  )
                )}

                {/* 2. 3D Visualization Section */}
                {maximized !== 'theory' && (
                  vizMin ? (
                    <div
                      className={`clean-panel items-center justify-between rounded-lg p-2.5 xl:w-10 xl:shrink-0 xl:flex-col xl:justify-start xl:py-3 ${
                        mobilePanel === 'visual' ? 'flex' : 'hidden xl:flex'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setVizMin(false)}
                        aria-label="Restore 3D visualization section"
                        title="Expand 3D Section"
                        className="flex h-7 w-7 items-center justify-center rounded border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-zinc-700 dark:text-slate-300 dark:hover:bg-zinc-800"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 xl:mt-4 xl:select-none xl:text-[11px] xl:tracking-wider xl:text-slate-400 xl:[writing-mode:vertical-rl]">
                        3D VISUALIZATION
                      </span>
                      <button
                        type="button"
                        onClick={() => setVizMin(false)}
                        className="rounded border border-slate-200 px-2 py-1 text-xs font-medium text-slate-700 dark:border-zinc-700 dark:text-slate-200 xl:hidden"
                      >
                        Expand
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`min-h-[460px] flex-col xl:min-h-0 ${
                        maximized === 'viz' ? 'flex flex-1 min-w-0' : 'flex-[3] min-w-0'
                      } ${mobilePanel === 'visual' || maximized === 'viz' ? 'flex' : 'hidden xl:flex'}`}
                    >
                      <VisualizerStage
                        topic={topic}
                        currentStep={player.currentStep}
                        currentStepIdx={player.currentStepIdx}
                        totalSteps={player.totalSteps}
                        isPlaying={player.isPlaying}
                        speed={player.speed}
                        onTogglePlay={player.togglePlay}
                        onPrev={player.prev}
                        onNext={player.next}
                        onReset={player.reset}
                        onSeek={player.goTo}
                        onSpeedChange={player.setSpeed}
                        inputs={inputs}
                        setInputs={setInputs}
                        isMaximized={maximized === 'viz'}
                        onToggleMaximize={() => toggleMaximize('viz')}
                        onMinimize={minimizeViz}
                      />
                    </div>
                  )
                )}

                {/* 3. Theory, C++ & Practice Section */}
                {maximized !== 'viz' && (
                  theoryMin ? (
                    <div
                      className={`clean-panel items-center justify-between rounded-lg p-2.5 xl:w-10 xl:shrink-0 xl:flex-col xl:justify-start xl:py-3 ${
                        mobilePanel !== 'visual' ? 'flex' : 'hidden xl:flex'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setTheoryMin(false)}
                        aria-label="Restore theory section"
                        title="Expand Theory Section"
                        className="flex h-7 w-7 items-center justify-center rounded border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-zinc-700 dark:text-slate-300 dark:hover:bg-zinc-800"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 xl:mt-4 xl:select-none xl:text-[11px] xl:tracking-wider xl:text-slate-400 xl:[writing-mode:vertical-rl]">
                        THEORY &amp; CODE
                      </span>
                      <button
                        type="button"
                        onClick={() => setTheoryMin(false)}
                        className="rounded border border-slate-200 px-2 py-1 text-xs font-medium text-slate-700 dark:border-zinc-700 dark:text-slate-200 xl:hidden"
                      >
                        Expand
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`min-h-0 flex-col ${
                        maximized === 'theory' ? 'flex flex-1 min-w-0' : 'flex-[2] min-w-0'
                      } ${mobilePanel !== 'visual' || maximized === 'theory' ? 'flex' : 'hidden xl:flex'}`}
                    >
                      <TopicRightPanel
                        topic={topic}
                        currentStep={player.currentStep}
                        activeTab={rightTab}
                        onTabChange={setRightTab}
                        isMaximized={maximized === 'theory'}
                        onToggleMaximize={() => toggleMaximize('theory')}
                        onMinimize={minimizeTheory}
                      />
                    </div>
                  )
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
