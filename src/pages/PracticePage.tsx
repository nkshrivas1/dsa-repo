import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUp,
  BookMarked,
  Box,
  CheckCircle2,
  GraduationCap,
  Layers,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/questions/quizzes';
import { DAA_MCQS, DAA_UNITS } from '../data/questions/daaMcqs';
import {
  getTopicPath,
  getUnitsForSubject,
  SUBJECTS,
  SUBJECTS_BY_ID,
} from '../data/syllabus';
import { SubjectId, UnitId } from '../types/syllabus';
import { Navbar } from '../components/layout/Navbar';
import { DaaMcqSection } from '../components/practice/DaaMcqSection';
import { useAppStore } from '../store/useAppStore';
import { SITE_ORIGIN, usePageSeo } from '../utils/seo';

export type PracticeTrack = 'dsa' | 'oops' | 'daa';

interface PracticePageProps {
  initialTrack?: PracticeTrack;
}

export const PracticePage: React.FC<PracticePageProps> = ({ initialTrack }) => {
  const { unitSlug } = useParams<{ unitSlug?: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { activeSubjectId, setActiveSubjectId, recordQuizScore, quizScores } = useAppStore();

  const resolvedTrack: PracticeTrack = useMemo(() => {
    if (initialTrack) return initialTrack;
    if (location.pathname.startsWith('/practice/daa')) return 'daa';
    if (location.pathname.startsWith('/practice/oops')) return 'oops';
    if (location.pathname.startsWith('/practice/dsa')) return 'dsa';
    return activeSubjectId;
  }, [initialTrack, location.pathname, activeSubjectId]);

  useEffect(() => {
    if (resolvedTrack === 'dsa' || resolvedTrack === 'oops') {
      if (activeSubjectId !== resolvedTrack) {
        setActiveSubjectId(resolvedTrack);
      }
    }
  }, [resolvedTrack, activeSubjectId, setActiveSubjectId]);

  const currentSubject: SubjectId = resolvedTrack === 'oops' ? 'oops' : 'dsa';
  const fullKeyForSubject = (subj: SubjectId) => (subj === 'oops' ? 'oops-all' : 'all');
  const firstUnitForSubject = (subj: SubjectId) => getUnitsForSubject(subj)[0]?.id ?? 'unit-1';

  const [selectedScope, setSelectedScope] = useState<UnitId | 'all' | 'oops-all'>(() =>
    firstUnitForSubject(currentSubject)
  );
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [arrangedSteps, setArrangedSteps] = useState<Record<string, string[]>>({});
  const [submitted, setSubmitted] = useState(false);

  const subjectUnits = useMemo(() => getUnitsForSubject(currentSubject), [currentSubject]);
  const subjectQuestions = useMemo(
    () => QUIZ_QUESTIONS.filter((q) => (q.subjectId ?? 'dsa') === currentSubject),
    [currentSubject]
  );
  const activeFullKey = fullKeyForSubject(currentSubject);
  const activeSubject = SUBJECTS_BY_ID[currentSubject];

  useEffect(() => {
    const validScopes = new Set([...subjectUnits.map((u) => u.id), activeFullKey]);
    if (!validScopes.has(selectedScope)) {
      setSelectedScope(firstUnitForSubject(currentSubject));
      setAnswers({});
      setArrangedSteps({});
      setSubmitted(false);
    }
  }, [currentSubject, subjectUnits, activeFullKey, selectedScope]);

  // Dynamic SEO per Practice section & DAA Unit
  const activeDaaUnit = useMemo(() => {
    if (resolvedTrack !== 'daa' || !unitSlug) return null;
    const normalized = unitSlug.startsWith('daa-') ? unitSlug : `daa-${unitSlug}`;
    return DAA_UNITS.find((u) => u.id === normalized) ?? null;
  }, [resolvedTrack, unitSlug]);

  const seoConfig = useMemo(() => {
    if (resolvedTrack === 'daa') {
      const unitPart = activeDaaUnit
        ? `Unit ${activeDaaUnit.roman}: ${activeDaaUnit.title}`
        : `All 6 Units & 36 Topics (${DAA_MCQS.length} Questions)`;
      const path = activeDaaUnit
        ? `/practice/daa/unit-${activeDaaUnit.number}`
        : '/practice/daa';

      return {
        title: activeDaaUnit
          ? `DAA MCQs & Numericals Unit ${activeDaaUnit.roman}: ${activeDaaUnit.title} | CSE 408 | DSAverse`
          : `CSE 408 DAA MCQs & Numericals — ${DAA_MCQS.length} Questions | DSAverse`,
        description: activeDaaUnit
          ? `Practice 33 CSE 408 Design & Analysis of Algorithms (DAA) MCQs and numerical problems for ${unitPart} with step-by-step solutions.`
          : `Practice ${DAA_MCQS.length} high-yield CSE 408 Design & Analysis of Algorithms (DAA) MCQs and worked numerical problems across Asymptotic Analysis, Recurrences, String Matching, Dynamic Programming, Graph Algorithms, Backtracking, Branch & Bound, and NP-Completeness.`,
        canonicalPath: path,
        keywords:
          'DAA MCQs, DAA numerical problems, CSE 408 MCQ question bank, Design and Analysis of Algorithms quiz, 0/1 Knapsack numerical, Matrix Chain Multiplication numerical, Floyd-Warshall numerical, NP-complete MCQs',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Quiz',
            name: `CSE 408 Design and Analysis of Algorithms — ${unitPart}`,
            educationalLevel: 'Undergraduate Computer Science',
            about: {
              '@type': 'Thing',
              name: 'Design and Analysis of Algorithms (DAA)',
            },
            numberOfQuestions: activeDaaUnit
              ? DAA_MCQS.filter((q) => q.unitId === activeDaaUnit.id).length
              : DAA_MCQS.length,
            url: `${SITE_ORIGIN}${path}`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
              { '@type': 'ListItem', position: 2, name: 'Practice', item: `${SITE_ORIGIN}/practice` },
              { '@type': 'ListItem', position: 3, name: 'DAA MCQs', item: `${SITE_ORIGIN}/practice/daa` },
              ...(activeDaaUnit
                ? [
                    {
                      '@type': 'ListItem',
                      position: 4,
                      name: `Unit ${activeDaaUnit.roman}`,
                      item: `${SITE_ORIGIN}${path}`,
                    },
                  ]
                : []),
            ],
          },
        ],
      };
    }

    if (resolvedTrack === 'oops') {
      return {
        title: 'OOPS Using C++ Practice Quizzes & Assessments | DSAverse',
        description:
          'Test your Object-Oriented Programming in C++ skills across all 9 modules covering classes, pointers, file streams, constructors, operator overloading, inheritance, polymorphism, and STL.',
        canonicalPath: '/practice/oops',
        keywords: 'OOPS C++ quiz, C++ MCQ practice, virtual functions MCQ, STL quiz',
      };
    }

    return {
      title: 'DSA, OOPS & DAA Practice Quizzes and MCQs | DSAverse',
      description:
        'Practice Data Structures & Algorithms, OOPS Using C++, and 180 CSE 408 Design & Analysis of Algorithms (DAA) MCQs with detailed explanations.',
      canonicalPath: location.pathname.startsWith('/practice/dsa') ? '/practice/dsa' : '/practice',
      keywords:
        'DSA quiz, DAA MCQs, OOPS C++ assessment, data structures practice questions, algorithm complexity quiz',
    };
  }, [resolvedTrack, activeDaaUnit, location.pathname]);

  usePageSeo(seoConfig);

  const questions = useMemo(
    () =>
      selectedScope === 'all' || selectedScope === 'oops-all'
        ? subjectQuestions
        : subjectQuestions.filter((q) => q.unitId === selectedScope),
    [selectedScope, subjectQuestions]
  );

  const getOrder = (qId: string, initial?: string[]) => {
    if (arrangedSteps[qId]) return arrangedSteps[qId];
    if (!initial) return [];
    return [...initial].reverse();
  };

  const moveStep = (qId: string, initial: string[], idx: number, dir: -1 | 1) => {
    const cur = [...getOrder(qId, initial)];
    const target = idx + dir;
    if (target < 0 || target >= cur.length) return;
    [cur[idx], cur[target]] = [cur[target], cur[idx]];
    setArrangedSteps((p) => ({ ...p, [qId]: cur }));
    setAnswers((p) => ({ ...p, [qId]: cur.join(' -> ') }));
  };

  const computeScore = () => {
    let correct = 0;
    questions.forEach((q) => {
      const userAns =
        q.type === 'arrange-steps'
          ? answers[q.id] ?? getOrder(q.id, q.stepsToArrange).join(' -> ')
          : answers[q.id];
      if (userAns === q.correctAnswer) correct++;
    });
    return correct;
  };

  const handleSubmit = () => {
    setSubmitted(true);
    recordQuizScore(selectedScope, computeScore(), questions.length);
  };

  const handleReset = (scope: UnitId | 'all' | 'oops-all') => {
    setSelectedScope(scope);
    setAnswers({});
    setArrangedSteps({});
    setSubmitted(false);
  };

  const score = submitted ? computeScore() : 0;

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-slate-900 dark:bg-[#111318] dark:text-slate-100">
      <Navbar />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        {/* Top Practice Page Header + Un-jumbled Section Switcher */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Practice &amp; Assessment Hub
              </h1>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                Choose a track below: interactive DSA &amp; OOPS C++ quizzes or the{' '}
                {DAA_MCQS.length}-question CSE 408 DAA MCQ &amp; numerical bank.
              </p>
            </div>
          </div>

          {/* Clean 3-Card / Segmented Section Navigation */}
          <nav
            aria-label="Practice tracks"
            className="grid gap-2.5 sm:grid-cols-3"
          >
            {SUBJECTS.map((subj) => {
              const active = resolvedTrack === subj.id;
              const qCount = QUIZ_QUESTIONS.filter(
                (q) => (q.subjectId ?? 'dsa') === subj.id
              ).length;
              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => {
                    setActiveSubjectId(subj.id);
                    handleReset(firstUnitForSubject(subj.id));
                    navigate(`/practice/${subj.id}`);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition ${
                    active
                      ? 'border-slate-900 bg-slate-900 text-white shadow-xs dark:border-white dark:bg-white dark:text-slate-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 dark:border-zinc-800 dark:bg-[#181b22] dark:text-slate-200 dark:hover:border-zinc-600'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        active
                          ? 'bg-white/15 dark:bg-slate-900/10'
                          : 'bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-slate-300'
                      }`}
                    >
                      <Layers className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold">{subj.title}</div>
                      <div
                        className={`truncate text-[11px] ${
                          active
                            ? 'text-slate-200 dark:text-slate-600'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {subj.sectionCount} {subj.sectionPlural} • Interactive Quiz
                      </div>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
                      active
                        ? 'bg-white/20 text-white dark:bg-slate-900/15 dark:text-slate-900'
                        : 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-slate-300'
                    }`}
                  >
                    {qCount} Qs
                  </span>
                </button>
              );
            })}

            {/* New Dedicated DAA MCQs Section Card */}
            <Link
              to="/practice/daa"
              aria-current={resolvedTrack === 'daa' ? 'page' : undefined}
              className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition ${
                resolvedTrack === 'daa'
                  ? 'border-blue-600 bg-blue-600 text-white shadow-xs dark:border-blue-500 dark:bg-blue-600'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 dark:border-zinc-800 dark:bg-[#181b22] dark:text-slate-200 dark:hover:border-blue-500/60'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    resolvedTrack === 'daa'
                      ? 'bg-white/20 text-white'
                      : 'bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400'
                  }`}
                >
                  <GraduationCap className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-xs font-bold">DAA MCQs</span>
                    <span
                      className={`rounded px-1.5 py-0.2 text-[9px] font-bold uppercase tracking-wider ${
                        resolvedTrack === 'daa'
                          ? 'bg-white/20 text-white'
                          : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                      }`}
                    >
                      CSE 408
                    </span>
                  </div>
                  <div
                    className={`truncate text-[11px] ${
                      resolvedTrack === 'daa'
                        ? 'text-blue-100'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    6 Units • 36 Topics • MCQs + Numericals
                  </div>
                </div>
              </div>
              <span
                className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
                  resolvedTrack === 'daa'
                    ? 'bg-white/20 text-white'
                    : 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300'
                }`}
              >
                {DAA_MCQS.length} Qs
              </span>
            </Link>
          </nav>
        </header>

        {resolvedTrack === 'daa' ? (
          <DaaMcqSection unitSlug={unitSlug} />
        ) : (
          <section aria-labelledby="subject-quiz-heading" className="mx-auto max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2
                  id="subject-quiz-heading"
                  className="text-xl font-bold text-slate-900 dark:text-white"
                >
                  {activeSubject.title} Practice &amp; Assessment
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {activeSubject.sectionKind === 'module'
                    ? 'Module-wise quizzes and complete 9-module OOPS Using C++ assessment.'
                    : 'Unit-wise quizzes and complete 6-unit DSA syllabus assessment.'}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {quizScores[selectedScope] && (
                  <div className="rounded-md border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:border-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                    Best Score: {quizScores[selectedScope].score} / {quizScores[selectedScope].total}
                  </div>
                )}
                <Link
                  to="/practice/daa"
                  className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:border-blue-500/40 dark:bg-blue-500/15 dark:text-blue-300"
                >
                  <BookMarked className="h-3.5 w-3.5" />
                  Try {DAA_MCQS.length} DAA MCQs &amp; Numericals →
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Quiz scope selector">
              {subjectUnits.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => handleReset(u.id)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                    selectedScope === u.id
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300'
                  }`}
                >
                  {u.displayLabel ?? `Unit ${u.roman}`}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleReset(activeFullKey)}
                className={`rounded-md border px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedScope === activeFullKey
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-200 bg-white text-blue-600 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-blue-400'
                }`}
              >
                Final {activeSubject.shortTitle} Assessment ({subjectQuestions.length})
              </button>
            </div>

            <div className="space-y-3">
              {questions.map((q, qIdx) => {
                const userAns =
                  q.type === 'arrange-steps'
                    ? answers[q.id] ?? getOrder(q.id, q.stepsToArrange).join(' -> ')
                    : answers[q.id];
                const isCorrect = userAns === q.correctAnswer;

                return (
                  <article key={q.id} className="clean-panel rounded-lg p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold uppercase text-slate-500">
                        Q{qIdx + 1} • {q.type}
                      </span>
                      {q.relatedTopicId && (
                        <Link
                          to={getTopicPath(q.relatedTopicId)}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-600 hover:underline dark:text-blue-400"
                        >
                          <Box className="h-3 w-3" /> Open 3D Lab
                        </Link>
                      )}
                    </div>

                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{q.prompt}</p>

                    {q.codeSnippet && (
                      <pre className="clean-subtle mt-2.5 overflow-x-auto rounded-md p-3 font-mono text-xs text-slate-800 dark:text-slate-200">
                        {q.codeSnippet}
                      </pre>
                    )}

                    {q.type === 'arrange-steps' && q.stepsToArrange ? (
                      <div className="mt-3 space-y-1.5">
                        {getOrder(q.id, q.stepsToArrange).map((step, idx, arr) => (
                          <div
                            key={step}
                            className="clean-subtle flex items-center justify-between gap-2 rounded-md px-3 py-2 text-xs"
                          >
                            <span>
                              <span className="mr-2 font-mono font-semibold text-blue-600 dark:text-blue-400">
                                {idx + 1}.
                              </span>
                              {step}
                            </span>
                            <div className="flex gap-1">
                              <button
                                type="button"
                                disabled={submitted || idx === 0}
                                onClick={() => moveStep(q.id, q.stepsToArrange!, idx, -1)}
                                className="rounded border border-slate-300 bg-white p-1 disabled:opacity-30 dark:border-zinc-700 dark:bg-zinc-800"
                                aria-label="Move step up"
                              >
                                <ArrowUp className="h-3 w-3" />
                              </button>
                              <button
                                type="button"
                                disabled={submitted || idx === arr.length - 1}
                                onClick={() => moveStep(q.id, q.stepsToArrange!, idx, 1)}
                                className="rounded border border-slate-300 bg-white p-1 disabled:opacity-30 dark:border-zinc-700 dark:bg-zinc-800"
                                aria-label="Move step down"
                              >
                                <ArrowDown className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {q.options?.map((opt) => {
                          const chosen = userAns === opt;
                          const right = opt === q.correctAnswer;
                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={submitted}
                              onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt }))}
                              className={`rounded-md border px-3 py-2 text-left text-xs transition ${
                                !submitted
                                  ? chosen
                                    ? 'border-blue-600 bg-blue-50 font-medium text-blue-900 dark:bg-blue-500/20 dark:text-blue-200'
                                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200'
                                  : right
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300'
                                  : chosen
                                  ? 'border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                  : 'border-slate-200 bg-white/60 text-slate-400 dark:border-zinc-800 dark:bg-zinc-900'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {submitted && (
                      <div
                        className={`mt-3 flex items-start gap-2 rounded-md p-2.5 text-xs ${
                          isCorrect
                            ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200'
                            : 'bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-200'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        ) : (
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                        )}
                        <div>
                          <span className="font-semibold">
                            {isCorrect ? 'Correct. ' : `Correct Answer: ${q.correctAnswer}. `}
                          </span>
                          {q.explanation}
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            <div className="clean-panel flex flex-wrap items-center justify-between gap-4 rounded-lg p-4">
              {submitted ? (
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  Score: {score} / {questions.length} (
                  {Math.round((score / Math.max(1, questions.length)) * 100)}%)
                </div>
              ) : (
                <div className="text-xs text-slate-500">
                  Answer the questions above and submit to see explanations.
                </div>
              )}

              {submitted ? (
                <button
                  type="button"
                  onClick={() => handleReset(selectedScope)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Retry
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="rounded-md bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                >
                  Submit Answers
                </button>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
