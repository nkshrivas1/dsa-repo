import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUp, Box, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/questions/quizzes';
import {
  getTopicPath,
  getUnitsForSubject,
  SUBJECTS,
  SUBJECTS_BY_ID,
} from '../data/syllabus';
import { SubjectId, UnitId } from '../types/syllabus';
import { Navbar } from '../components/layout/Navbar';
import { useAppStore } from '../store/useAppStore';

export const PracticePage: React.FC = () => {
  const { activeSubjectId, setActiveSubjectId, recordQuizScore, quizScores } = useAppStore();
  const fullKeyForSubject = (subj: SubjectId) => (subj === 'oops' ? 'oops-all' : 'all');
  const firstUnitForSubject = (subj: SubjectId) => getUnitsForSubject(subj)[0]?.id ?? 'unit-1';

  const [selectedScope, setSelectedScope] = useState<UnitId | 'all' | 'oops-all'>(() =>
    firstUnitForSubject(activeSubjectId)
  );
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [arrangedSteps, setArrangedSteps] = useState<Record<string, string[]>>({});
  const [submitted, setSubmitted] = useState(false);

  const subjectUnits = useMemo(() => getUnitsForSubject(activeSubjectId), [activeSubjectId]);
  const subjectQuestions = useMemo(
    () => QUIZ_QUESTIONS.filter((q) => (q.subjectId ?? 'dsa') === activeSubjectId),
    [activeSubjectId]
  );
  const activeFullKey = fullKeyForSubject(activeSubjectId);
  const activeSubject = SUBJECTS_BY_ID[activeSubjectId];

  useEffect(() => {
    const validScopes = new Set([...subjectUnits.map((u) => u.id), activeFullKey]);
    if (!validScopes.has(selectedScope)) {
      setSelectedScope(firstUnitForSubject(activeSubjectId));
      setAnswers({});
      setArrangedSteps({});
      setSubmitted(false);
    }
  }, [activeSubjectId, subjectUnits, activeFullKey, selectedScope]);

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

      <main className="mx-auto max-w-4xl space-y-5 px-4 py-8">
        {/* Subject Switcher */}
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 dark:border-zinc-800 dark:bg-[#181b22]">
          {SUBJECTS.map((subj) => {
            const active = subj.id === activeSubjectId;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => {
                  setActiveSubjectId(subj.id);
                  handleReset(firstUnitForSubject(subj.id));
                }}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {subj.title}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {activeSubject.title} Practice &amp; Assessment
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {activeSubject.sectionKind === 'module'
                ? 'Module-wise quizzes and complete 9-module OOPS Using C++ assessment.'
                : 'Unit-wise quizzes and complete 6-unit DSA syllabus assessment.'}
            </p>
          </div>
          {quizScores[selectedScope] && (
            <div className="rounded-md border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:border-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
              Best Score: {quizScores[selectedScope].score} / {quizScores[selectedScope].total}
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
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
              <div key={q.id} className="clean-panel rounded-lg p-4">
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
              </div>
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
      </main>
    </div>
  );
};
