import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Box,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Eye,
  EyeOff,
  RotateCcw,
  Search,
  X,
  XCircle,
} from 'lucide-react';
import {
  DAA_COURSE_TITLE,
  DAA_MCQS,
  DAA_NUMERICAL_QUESTIONS,
  DAA_UNITS,
} from '../../data/questions/daaMcqs';
import { getTopicPath } from '../../data/syllabus';
import { useAppStore } from '../../store/useAppStore';
import { DaaMcqQuestion } from '../../types/assessment';

interface DaaMcqSectionProps {
  unitSlug?: string;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
const PAGE_SIZE = 30;

export const DaaMcqSection: React.FC<DaaMcqSectionProps> = ({ unitSlug }) => {
  const navigate = useNavigate();
  const { quizScores, recordQuizScore } = useAppStore();

  const resolvedUnitId = useMemo(() => {
    if (!unitSlug) return 'all';
    const normalized = unitSlug.startsWith('daa-') ? unitSlug : `daa-${unitSlug}`;
    return DAA_UNITS.some((u) => u.id === normalized) ? normalized : 'all';
  }, [unitSlug]);

  const [selectedTopicCode, setSelectedTopicCode] = useState<string>('all');
  const [formatFilter, setFormatFilter] = useState<'all' | 'mcq' | 'numerical'>('all');
  const [expandedUnits, setExpandedUnits] = useState<Record<string, boolean>>(() => ({
    'daa-unit-1': true,
    'daa-unit-2': false,
    'daa-unit-3': false,
    'daa-unit-4': false,
    'daa-unit-5': false,
    'daa-unit-6': false,
  }));
  const [mode, setMode] = useState<'study' | 'test'>('study');
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [numericalInputs, setNumericalInputs] = useState<Record<string, string>>({});
  const [checkedNumerical, setCheckedNumerical] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setSelectedTopicCode('all');
    setPage(1);
    setSubmitted(false);
    if (resolvedUnitId !== 'all') {
      setExpandedUnits((prev) => ({ ...prev, [resolvedUnitId]: true }));
    }
  }, [resolvedUnitId]);

  useEffect(() => {
    setPage(1);
  }, [selectedTopicCode, formatFilter, searchQuery]);

  const activeUnit = useMemo(
    () => DAA_UNITS.find((u) => u.id === resolvedUnitId) ?? null,
    [resolvedUnitId]
  );

  const activeTopic = useMemo(() => {
    if (selectedTopicCode === 'all' || !activeUnit) return null;
    return activeUnit.topics.find((t) => t.code === selectedTopicCode) ?? null;
  }, [activeUnit, selectedTopicCode]);

  const scopeQuestions = useMemo(() => {
    return DAA_MCQS.filter((item) => {
      if (resolvedUnitId !== 'all' && item.unitId !== resolvedUnitId) return false;
      if (selectedTopicCode !== 'all' && item.topicCode !== selectedTopicCode) return false;
      return true;
    });
  }, [resolvedUnitId, selectedTopicCode]);

  const scopeFormatCounts = useMemo(() => {
    let mcq = 0;
    let numerical = 0;
    scopeQuestions.forEach((q) => {
      if (q.questionFormat === 'numerical') numerical++;
      else mcq++;
    });
    return { all: scopeQuestions.length, mcq, numerical };
  }, [scopeQuestions]);

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return scopeQuestions.filter((item) => {
      const fmt = item.questionFormat ?? 'mcq';
      if (formatFilter !== 'all' && fmt !== formatFilter) return false;
      if (!q) return true;
      return (
        `q${item.number}`.includes(q) ||
        String(item.number) === q ||
        item.prompt.toLowerCase().includes(q) ||
        item.topicTitle.toLowerCase().includes(q) ||
        item.explanation.toLowerCase().includes(q) ||
        (item.options?.some((opt) => opt.toLowerCase().includes(q)) ?? false)
      );
    });
  }, [scopeQuestions, formatFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleQuestions = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredQuestions.slice(start, start + PAGE_SIZE);
  }, [filteredQuestions, safePage]);

  const isQuestionAnswered = (q: DaaMcqQuestion): boolean => {
    if (q.questionFormat === 'numerical') {
      const hasInput = (numericalInputs[q.id] ?? '').trim() !== '';
      return mode === 'study' ? Boolean(checkedNumerical[q.id]) && hasInput : hasInput;
    }
    return answers[q.id] !== undefined;
  };

  const isQuestionCorrect = (q: DaaMcqQuestion): boolean => {
    if (q.questionFormat === 'numerical') {
      const raw = (numericalInputs[q.id] ?? '').trim();
      if (!raw) return false;
      const parsed = Number(raw);
      return !Number.isNaN(parsed) && Math.abs(parsed - (q.numericalAnswer ?? 0)) < 1e-6;
    }
    return answers[q.id] === q.correctIndex;
  };

  const scopeKey =
    formatFilter === 'numerical' && resolvedUnitId === 'all'
      ? 'daa-numerical-all'
      : selectedTopicCode !== 'all'
      ? `daa-topic-${selectedTopicCode}`
      : resolvedUnitId !== 'all'
      ? resolvedUnitId
      : 'daa-all';

  const scoreCount = useMemo(
    () => filteredQuestions.reduce((acc, q) => acc + (isQuestionCorrect(q) ? 1 : 0), 0),
    [filteredQuestions, answers, numericalInputs]
  );

  const answeredInScope = useMemo(
    () => filteredQuestions.filter((q) => isQuestionAnswered(q)).length,
    [filteredQuestions, answers, numericalInputs, checkedNumerical, mode]
  );

  const handleSelectUnit = (unitId: string, nextFormat?: 'all' | 'mcq' | 'numerical') => {
    setSelectedTopicCode('all');
    setSubmitted(false);
    if (nextFormat) setFormatFilter(nextFormat);
    if (unitId === 'all') {
      navigate('/practice/daa');
    } else {
      const slug = unitId.replace(/^daa-/, '');
      navigate(`/practice/daa/${slug}`);
    }
  };

  const handleSelectTopic = (unitId: string, topicCode: string) => {
    setSubmitted(false);
    if (resolvedUnitId !== unitId) {
      const slug = unitId.replace(/^daa-/, '');
      navigate(`/practice/daa/${slug}`);
    }
    setSelectedTopicCode(topicCode);
  };

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (mode === 'test' && submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleNumericalChange = (questionId: string, val: string) => {
    if (mode === 'test' && submitted) return;
    setNumericalInputs((prev) => ({ ...prev, [questionId]: val }));
    if (checkedNumerical[questionId]) {
      setCheckedNumerical((prev) => ({ ...prev, [questionId]: false }));
    }
  };

  const handleCheckNumerical = (questionId: string) => {
    if ((numericalInputs[questionId] ?? '').trim() === '') return;
    setCheckedNumerical((prev) => ({ ...prev, [questionId]: true }));
  };

  const handleSubmitTest = () => {
    setSubmitted(true);
    recordQuizScore(scopeKey, scoreCount, filteredQuestions.length);
  };

  const handleResetScope = () => {
    const nextAns = { ...answers };
    const nextNum = { ...numericalInputs };
    const nextChk = { ...checkedNumerical };
    filteredQuestions.forEach((q) => {
      delete nextAns[q.id];
      delete nextNum[q.id];
      delete nextChk[q.id];
    });
    setAnswers(nextAns);
    setNumericalInputs(nextNum);
    setCheckedNumerical(nextChk);
    setSubmitted(false);
    setShowAllAnswers(false);
  };

  const scrollToQuestion = (qNumber: number) => {
    const targetIdx = filteredQuestions.findIndex((q) => q.number === qNumber);
    if (targetIdx !== -1) {
      const targetPage = Math.floor(targetIdx / PAGE_SIZE) + 1;
      if (targetPage !== safePage) {
        setPage(targetPage);
      }
    }
    requestAnimationFrame(() => {
      const el = document.getElementById(`daa-q-${qNumber}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const nextUnit = useMemo(() => {
    if (!activeUnit) return null;
    return DAA_UNITS.find((u) => u.number === activeUnit.number + 1) ?? null;
  }, [activeUnit]);

  const unitCounts = useMemo(() => {
    const map: Record<string, number> = {};
    DAA_MCQS.forEach((q) => {
      map[q.unitId] = (map[q.unitId] ?? 0) + 1;
    });
    return map;
  }, []);

  const topicCounts = useMemo(() => {
    const map: Record<string, number> = {};
    DAA_MCQS.forEach((q) => {
      map[q.topicCode] = (map[q.topicCode] ?? 0) + 1;
    });
    return map;
  }, []);

  return (
    <section aria-labelledby="daa-section-heading" className="space-y-5">
      {/* Header Banner */}
      <div className="clean-panel rounded-xl p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-300">
              {DAA_COURSE_TITLE}
            </div>
            <h2
              id="daa-section-heading"
              className="mt-2 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl"
            >
              DAA Unit-Wise MCQs &amp; Numerical Problems
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {DAA_MCQS.length} curated questions (180 MCQs + {DAA_NUMERICAL_QUESTIONS.length}{' '}
              worked numerical problems) across all 6 units and 36 syllabus topics. Switch between
              Study Mode for instant verification or Test Mode for graded practice.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-right dark:border-zinc-700 dark:bg-zinc-900">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Progress in Scope</div>
              <div className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                {answeredInScope} / {filteredQuestions.length}
              </div>
            </div>
            {quizScores[scopeKey] && (
              <div className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-right dark:border-emerald-700 dark:bg-emerald-500/15">
                <div className="text-[11px] text-emerald-700 dark:text-emerald-300">Best Test</div>
                <div className="font-mono text-sm font-bold text-emerald-800 dark:text-emerald-200">
                  {quizScores[scopeKey].score} / {quizScores[scopeKey].total}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Compact Unit & Topic Selector */}
      <div className="clean-panel space-y-3 rounded-xl p-4 lg:hidden">
        <div className="grid gap-2.5 sm:grid-cols-2">
          <label className="block text-xs">
            <span className="mb-1 block font-semibold text-slate-600 dark:text-slate-300">
              Select Unit / Set
            </span>
            <select
              value={
                resolvedUnitId === 'all' && formatFilter === 'numerical'
                  ? 'numerical-only'
                  : resolvedUnitId
              }
              onChange={(e) => {
                if (e.target.value === 'numerical-only') {
                  handleSelectUnit('all', 'numerical');
                } else {
                  handleSelectUnit(e.target.value, 'all');
                }
              }}
              aria-label="Select DAA Unit"
              className="w-full rounded-md border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
            >
              <option value="all">All 6 Units ({DAA_MCQS.length} Questions)</option>
              <option value="numerical-only">
                Numerical Problems Only ({DAA_NUMERICAL_QUESTIONS.length} Questions)
              </option>
              {DAA_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  Unit {u.roman}: {u.title} ({unitCounts[u.id] ?? 30} Qs)
                </option>
              ))}
            </select>
          </label>

          <label className="block text-xs">
            <span className="mb-1 block font-semibold text-slate-600 dark:text-slate-300">
              Filter by Topic
            </span>
            <select
              value={selectedTopicCode}
              disabled={!activeUnit}
              onChange={(e) => setSelectedTopicCode(e.target.value)}
              aria-label="Filter DAA Topic"
              className="w-full rounded-md border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-900 disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
            >
              <option value="all">
                {activeUnit
                  ? `All Unit ${activeUnit.roman} Topics (${unitCounts[activeUnit.id] ?? 30} Qs)`
                  : 'Select a unit first'}
              </option>
              {activeUnit?.topics.map((t) => (
                <option key={t.code} value={t.code}>
                  {t.code}: {t.title} ({topicCounts[t.code] ?? 5} Qs)
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Clean Two-Column Desktop Layout */}
      <div className="grid items-start gap-5 lg:grid-cols-[290px_minmax(0,1fr)]">
        {/* Left Sticky Unit & Topic Navigation Sidebar */}
        <aside className="clean-panel hidden rounded-xl p-3 lg:sticky lg:top-16 lg:block">
          <div className="mb-2.5 flex items-center justify-between px-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Navigate Units &amp; Topics
            </h3>
            <span className="font-mono text-[11px] text-slate-400">{DAA_MCQS.length} Qs</span>
          </div>

          <nav
            aria-label="DAA Units and Topics"
            className="max-h-[calc(100vh-9rem)] space-y-1.5 overflow-y-auto pr-1"
          >
            <button
              type="button"
              onClick={() => handleSelectUnit('all', 'all')}
              className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-semibold transition ${
                resolvedUnitId === 'all' && formatFilter !== 'numerical'
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-slate-200 dark:hover:bg-zinc-800'
              }`}
            >
              <span>All 6 Units Combined</span>
              <span className="font-mono text-[11px] opacity-80">{DAA_MCQS.length}</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectUnit('all', 'numerical')}
              className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-semibold transition ${
                resolvedUnitId === 'all' && formatFilter === 'numerical'
                  ? 'border-amber-600 bg-amber-600 text-white dark:border-amber-500 dark:bg-amber-500 dark:text-slate-950'
                  : 'border-amber-200 bg-amber-50/70 text-amber-800 hover:bg-amber-100/80 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20'
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <Calculator className="h-3.5 w-3.5" />
                Numerical Problems
              </span>
              <span className="font-mono text-[11px] opacity-90">
                {DAA_NUMERICAL_QUESTIONS.length}
              </span>
            </button>

            {DAA_UNITS.map((unit) => {
              const isUnitSelected = resolvedUnitId === unit.id;
              const isExpanded = Boolean(expandedUnits[unit.id] || isUnitSelected);
              const unitBest = quizScores[unit.id];
              const totalInUnit = unitCounts[unit.id] ?? 30;

              return (
                <div
                  key={unit.id}
                  className={`rounded-lg border transition ${
                    isUnitSelected
                      ? 'border-blue-300 bg-blue-50/40 dark:border-blue-500/40 dark:bg-blue-500/5'
                      : 'border-slate-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/40'
                  }`}
                >
                  <div className="flex items-center">
                    <button
                      type="button"
                      onClick={() => handleSelectUnit(unit.id)}
                      className="min-w-0 flex-1 px-3 py-2 text-left"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-bold uppercase tracking-wide ${
                            isUnitSelected
                              ? 'text-blue-700 dark:text-blue-400'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          Unit {unit.roman}
                        </span>
                        <span className="font-mono text-[10px] text-slate-400">
                          {unitBest ? `${unitBest.score}/${unitBest.total}` : `${totalInUnit} Qs`}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-xs font-semibold text-slate-800 dark:text-slate-100">
                        {unit.title}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedUnits((prev) => ({ ...prev, [unit.id]: !isExpanded }))
                      }
                      aria-label={`Toggle topics for Unit ${unit.roman}`}
                      className="mr-1.5 rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-zinc-800 dark:hover:text-slate-200"
                    >
                      {isExpanded ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  {isExpanded && (
                    <ul className="space-y-0.5 border-t border-slate-200/80 px-2 py-1.5 dark:border-zinc-800">
                      <li>
                        <button
                          type="button"
                          onClick={() => handleSelectTopic(unit.id, 'all')}
                          className={`flex w-full items-center justify-between rounded px-2 py-1.5 text-left text-[11px] transition ${
                            isUnitSelected && selectedTopicCode === 'all'
                              ? 'bg-blue-600 font-semibold text-white'
                              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-zinc-800'
                          }`}
                        >
                          <span>All Unit {unit.roman} Questions</span>
                          <span className="font-mono text-[10px] opacity-80">{totalInUnit}</span>
                        </button>
                      </li>
                      {unit.topics.map((topic) => {
                        const isTopicActive = isUnitSelected && selectedTopicCode === topic.code;
                        return (
                          <li key={topic.code}>
                            <button
                              type="button"
                              onClick={() => handleSelectTopic(unit.id, topic.code)}
                              className={`flex w-full items-start justify-between gap-2 rounded px-2 py-1.5 text-left text-[11px] transition ${
                                isTopicActive
                                  ? 'bg-blue-600 font-semibold text-white'
                                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-zinc-800'
                              }`}
                            >
                              <span className="line-clamp-2">
                                <span className="mr-1 font-mono opacity-75">{topic.code}</span>
                                {topic.title}
                              </span>
                              <span className="shrink-0 font-mono text-[10px] opacity-75">
                                {topicCounts[topic.code] ?? 5}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Right Main Question Workspace */}
        <div className="min-w-0 space-y-4">
          {/* Scope Title, Mode Controls & Search */}
          <div className="clean-panel space-y-3 rounded-xl p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                  <span>DAA Practice</span>
                  <span>/</span>
                  <span className="font-semibold text-blue-600 dark:text-blue-400">
                    {activeUnit
                      ? `Unit ${activeUnit.roman}`
                      : formatFilter === 'numerical'
                      ? 'Numerical Problems'
                      : 'All 6 Units'}
                  </span>
                  {activeTopic && (
                    <>
                      <span>/</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-200">
                        Topic {activeTopic.code}
                      </span>
                    </>
                  )}
                </div>
                <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                  {activeTopic
                    ? `${activeTopic.code}: ${activeTopic.title}`
                    : activeUnit
                    ? `Unit ${activeUnit.roman}: ${activeUnit.title}`
                    : formatFilter === 'numerical'
                    ? 'DAA Numerical-Based Problems (Units I–VI)'
                    : 'Complete CSE 408 DAA Question Bank'}
                </h3>
                {activeUnit && !activeTopic && (
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {activeUnit.subtitle}
                  </p>
                )}
              </div>

              {/* Study vs Test Mode Switcher */}
              <div className="flex flex-wrap items-center gap-2">
                <div
                  className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-zinc-700 dark:bg-zinc-900"
                  role="group"
                  aria-label="Practice mode"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setMode('study');
                      setSubmitted(false);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${
                      mode === 'study'
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-zinc-700 dark:text-white'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Study
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('test');
                      setShowAllAnswers(false);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${
                      mode === 'test'
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-zinc-700 dark:text-white'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    <ClipboardCheck className="h-3.5 w-3.5" />
                    Test
                  </button>
                </div>

                {mode === 'study' && (
                  <button
                    type="button"
                    onClick={() => setShowAllAnswers((v) => !v)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                      showAllAnswers
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300'
                    }`}
                  >
                    {showAllAnswers ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" /> Hide Answers
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" /> Reveal Answers
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Format Filter + Search */}
            <div className="flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-3 dark:border-zinc-800">
              <div
                className="inline-flex rounded-md border border-slate-200 bg-slate-50 p-0.5 dark:border-zinc-700 dark:bg-zinc-900"
                role="group"
                aria-label="Filter by question format"
              >
                {(
                  [
                    { id: 'all', label: `All (${scopeFormatCounts.all})` },
                    { id: 'mcq', label: `MCQs (${scopeFormatCounts.mcq})` },
                    { id: 'numerical', label: `Numerical (${scopeFormatCounts.numerical})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFormatFilter(tab.id)}
                    className={`whitespace-nowrap rounded px-2.5 py-1 text-[11px] font-semibold transition ${
                      formatFilter === tab.id
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-zinc-700 dark:text-white'
                        : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="relative min-w-[200px] flex-1">
                <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search DAA questions, algorithms, or Q# (e.g. KMP, Knapsack, Q181)..."
                  className="w-full rounded-md border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-100"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear question search"
                    className="absolute right-2 top-1.5 rounded p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Showing {visibleQuestions.length} of {filteredQuestions.length}
              </span>
            </div>

            {/* Compact Question Jump Strip (for <= 35 questions in current view) */}
            {visibleQuestions.length > 1 && visibleQuestions.length <= 35 && (
              <div className="flex flex-wrap gap-1 border-t border-slate-100 pt-2.5 dark:border-zinc-800">
                {visibleQuestions.map((q) => {
                  const answered = isQuestionAnswered(q);
                  const reveal =
                    showAllAnswers ||
                    (mode === 'study' && answered) ||
                    (mode === 'test' && submitted);
                  const isCorrect = isQuestionCorrect(q);
                  const isNum = q.questionFormat === 'numerical';

                  let pillClass = isNum
                    ? 'border-amber-200 bg-amber-50/70 text-amber-800 hover:border-amber-400 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-300';
                  if (reveal && answered) {
                    pillClass = isCorrect
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                      : 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-700 dark:bg-rose-500/20 dark:text-rose-300';
                  } else if (answered) {
                    pillClass =
                      'border-blue-300 bg-blue-50 text-blue-700 dark:border-blue-600 dark:bg-blue-500/20 dark:text-blue-300';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => scrollToQuestion(q.number)}
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold transition ${pillClass}`}
                      title={`Jump to Q${q.number}${isNum ? ' (Numerical)' : ''}`}
                    >
                      Q{q.number}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Pagination Top (when > 30 questions) */}
          {totalPages > 1 && (
            <div className="clean-panel flex flex-wrap items-center justify-between gap-2 rounded-lg px-4 py-2.5 text-xs">
              <span className="text-slate-500 dark:text-slate-400">
                Page {safePage} of {totalPages}
              </span>
              <div className="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
                >
                  <ArrowLeft className="h-3 w-3" /> Prev
                </button>
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pNum) => (
                  <button
                    key={pNum}
                    type="button"
                    onClick={() => setPage(pNum)}
                    className={`rounded border px-2.5 py-1 font-mono font-semibold ${
                      safePage === pNum
                        ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                        : 'border-slate-200 bg-white text-slate-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300'
                    }`}
                  >
                    {pNum}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
                >
                  Next <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          )}

          {/* Question List */}
          {visibleQuestions.length === 0 ? (
            <div className="clean-panel rounded-xl p-8 text-center text-xs text-slate-500 dark:text-slate-400">
              No questions matched your current filter.{' '}
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setFormatFilter('all');
                }}
                className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {visibleQuestions.map((q) => {
                const isNumerical = q.questionFormat === 'numerical';
                const answered = isQuestionAnswered(q);
                const isRevealed =
                  showAllAnswers ||
                  (mode === 'study' && answered) ||
                  (mode === 'test' && submitted);
                const isCorrect = isQuestionCorrect(q);
                const chosen = answers[q.id];
                const rawNumInput = numericalInputs[q.id] ?? '';

                return (
                  <article
                    key={q.id}
                    id={`daa-q-${q.number}`}
                    className="clean-panel scroll-mt-16 rounded-xl p-4"
                  >
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="rounded bg-blue-50 px-2 py-0.5 font-mono font-bold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                          Q{q.number}
                        </span>
                        {isNumerical && (
                          <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-2 py-0.5 font-mono font-bold uppercase text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                            <Calculator className="h-3 w-3" />
                            Numerical
                          </span>
                        )}
                        <span className="font-mono font-semibold text-slate-500 dark:text-slate-400">
                          Topic {q.topicCode}
                        </span>
                        <span className="text-slate-400">•</span>
                        <span className="font-medium text-slate-600 dark:text-slate-300">
                          {q.topicTitle}
                        </span>
                      </div>

                      {q.relatedTopicId && (
                        <Link
                          to={getTopicPath(q.relatedTopicId)}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-600 hover:underline dark:text-blue-400"
                        >
                          <Box className="h-3 w-3" /> Open 3D Lab
                        </Link>
                      )}
                    </div>

                    <p className="text-sm font-semibold leading-snug text-slate-900 dark:text-white">
                      {q.prompt}
                    </p>

                    {isNumerical ? (
                      <div className="mt-3 flex flex-wrap items-center gap-2.5">
                        <div className="flex items-center gap-2">
                          <label htmlFor={`input-${q.id}`} className="sr-only">
                            Numerical answer for Question {q.number}
                          </label>
                          <input
                            id={`input-${q.id}`}
                            type="text"
                            inputMode="decimal"
                            disabled={mode === 'test' && submitted}
                            value={rawNumInput}
                            onChange={(e) => handleNumericalChange(q.id, e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && mode === 'study') {
                                handleCheckNumerical(q.id);
                              }
                            }}
                            placeholder="Enter exact value..."
                            className={`w-48 rounded-lg border px-3 py-2 font-mono text-xs font-semibold focus:outline-none ${
                              isRevealed && answered
                                ? isCorrect
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-200'
                                  : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-500/15 dark:text-rose-200'
                                : 'border-slate-300 bg-white text-slate-900 focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white'
                            }`}
                          />
                          {q.answerUnit && (
                            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                              {q.answerUnit}
                            </span>
                          )}
                        </div>

                        {mode === 'study' && (
                          <button
                            type="button"
                            disabled={rawNumInput.trim() === ''}
                            onClick={() => handleCheckNumerical(q.id)}
                            className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-40 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                          >
                            Check Answer
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {q.options?.map((opt, idx) => {
                          const isChosen = chosen === idx;
                          const isRight = idx === q.correctIndex;
                          const letter = OPTION_LETTERS[idx];

                          let btnClass =
                            'border-slate-200 bg-white text-slate-700 hover:border-slate-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200';
                          if (!isRevealed) {
                            if (isChosen) {
                              btnClass =
                                'border-blue-600 bg-blue-50 font-medium text-blue-900 dark:bg-blue-500/20 dark:text-blue-200';
                            }
                          } else if (isRight) {
                            btnClass =
                              'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-200';
                          } else if (isChosen) {
                            btnClass =
                              'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-500/15 dark:text-rose-200';
                          } else {
                            btnClass =
                              'border-slate-200 bg-white/60 text-slate-400 dark:border-zinc-800 dark:bg-zinc-900';
                          }

                          return (
                            <button
                              key={`${q.id}-${letter}`}
                              type="button"
                              disabled={mode === 'test' && submitted}
                              aria-pressed={isChosen}
                              onClick={() => handleSelectOption(q.id, idx)}
                              className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-left text-xs transition ${btnClass}`}
                            >
                              <span className="mt-0.5 shrink-0 font-mono font-bold opacity-80">
                                ({letter})
                              </span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {isRevealed && (
                      <div
                        className={`mt-3 flex items-start gap-2 rounded-lg p-2.5 text-xs ${
                          !answered || isCorrect
                            ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-200'
                            : 'bg-rose-50 text-rose-900 dark:bg-rose-500/15 dark:text-rose-200'
                        }`}
                      >
                        {!answered || isCorrect ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                        )}
                        <div>
                          <span className="font-semibold">
                            {isNumerical
                              ? `Answer: ${q.numericalAnswer}${q.answerUnit ? ` ${q.answerUnit}` : ''} — `
                              : `Answer: (${OPTION_LETTERS[q.correctIndex ?? 0]}) — `}
                          </span>
                          {q.explanation}
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {/* Action & Unit Navigation Footer */}
          <div className="clean-panel flex flex-wrap items-center justify-between gap-3 rounded-xl p-4">
            {mode === 'test' ? (
              <>
                {submitted ? (
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    Score: {scoreCount} / {filteredQuestions.length} (
                    {Math.round((scoreCount / Math.max(1, filteredQuestions.length)) * 100)}%)
                  </div>
                ) : (
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {answeredInScope} of {filteredQuestions.length} answered in current scope.
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-2">
                  {submitted ? (
                    <button
                      type="button"
                      onClick={handleResetScope}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Retry Scope
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmitTest}
                      className="rounded-md bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                    >
                      Submit Answers
                    </button>
                  )}
                  {nextUnit && (
                    <button
                      type="button"
                      onClick={() => handleSelectUnit(nextUnit.id)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:border-blue-500/40 dark:bg-blue-500/15 dark:text-blue-300"
                    >
                      Next: Unit {nextUnit.roman}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Study Mode: click any option or check a numerical answer for instant explanation.
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {answeredInScope > 0 && (
                    <button
                      type="button"
                      onClick={handleResetScope}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Reset Selections
                    </button>
                  )}
                  {nextUnit && (
                    <button
                      type="button"
                      onClick={() => handleSelectUnit(nextUnit.id)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                    >
                      Next: Unit {nextUnit.roman}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
