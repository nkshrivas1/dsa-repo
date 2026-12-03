import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Minus,
  PanelLeftOpen,
  Search,
  X,
} from 'lucide-react';
import {
  getTopicPath,
  getTopicsForSubject,
  getUnitsForSubject,
  SUBJECTS,
  SUBJECTS_BY_ID,
  TOPICS_BY_ID,
} from '../../data/syllabus';
import { SubjectId } from '../../types/syllabus';
import { useAppStore } from '../../store/useAppStore';

interface SyllabusSidebarProps {
  activeTopicId?: string;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
  minimized?: boolean;
  onToggleMinimize?: () => void;
}

export const SyllabusSidebar: React.FC<SyllabusSidebarProps> = ({
  activeTopicId,
  mobileOpen = false,
  onCloseMobile,
  minimized = false,
  onToggleMinimize,
}) => {
  const {
    activeSubjectId,
    setActiveSubjectId,
    completedTopicIds,
    expandedUnits,
    toggleUnitExpanded,
    searchQuery,
    setSearchQuery,
  } = useAppStore();
  const [filterMode, setFilterMode] = useState<'all' | 'pending' | 'done'>('all');
  const topicSubject = activeTopicId ? TOPICS_BY_ID[activeTopicId]?.subjectId : undefined;
  const [sidebarSubject, setSidebarSubject] = useState<SubjectId>(topicSubject ?? activeSubjectId);

  useEffect(() => {
    if (topicSubject) {
      setSidebarSubject(topicSubject);
    }
  }, [topicSubject]);

  const subjectTopics = useMemo(() => getTopicsForSubject(sidebarSubject), [sidebarSubject]);
  const subjectDoneCount = useMemo(
    () => subjectTopics.filter((t) => completedTopicIds.includes(t.id)).length,
    [subjectTopics, completedTopicIds]
  );

  const filteredByUnit = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return getUnitsForSubject(sidebarSubject).map((unit) => {
      const topicsInUnit = subjectTopics.filter((t) => t.unitId === unit.id);
      const topics = topicsInUnit.filter((t) => {
        const matchesQuery =
          !q ||
          t.title.toLowerCase().includes(q) ||
          t.subtopics.some((s) => s.toLowerCase().includes(q));
        const isDone = completedTopicIds.includes(t.id);
        const matchesStatus =
          filterMode === 'all' || (filterMode === 'done' ? isDone : !isDone);
        return matchesQuery && matchesStatus;
      });
      const totalInUnit = topicsInUnit.length;
      const doneInUnit = topicsInUnit.filter((t) => completedTopicIds.includes(t.id)).length;
      return { unit, topics, totalInUnit, doneInUnit };
    });
  }, [searchQuery, filterMode, completedTopicIds, sidebarSubject, subjectTopics]);

  const content = (
    <div className="flex h-full flex-col bg-white dark:bg-[#181b22]">
      <div className="flex items-center justify-between border-b border-slate-200 px-3.5 py-2.5 dark:border-zinc-800">
        <div>
          <h2 className="text-xs font-semibold text-slate-900 dark:text-white">
            {SUBJECTS_BY_ID[sidebarSubject].shortTitle} Syllabus
          </h2>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {subjectDoneCount} / {subjectTopics.length} completed
          </p>
        </div>
        <div className="flex items-center gap-1">
          {onToggleMinimize && (
            <button
              type="button"
              onClick={onToggleMinimize}
              className="hidden rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-zinc-800 dark:hover:text-white lg:inline-flex"
              aria-label="Minimize syllabus sidebar"
              title="Minimize Syllabus"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
          )}
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="rounded p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-zinc-800 lg:hidden"
              aria-label="Close syllabus sidebar"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="space-y-2 border-b border-slate-200 p-2.5 dark:border-zinc-800">
        <div className="grid grid-cols-2 gap-1 rounded-md border border-slate-200 bg-slate-50 p-0.5 dark:border-zinc-700 dark:bg-zinc-900">
          {SUBJECTS.map((subj) => {
            const active = subj.id === sidebarSubject;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => {
                  setSidebarSubject(subj.id);
                  setActiveSubjectId(subj.id);
                }}
                className={`rounded py-1 text-[11px] font-semibold transition ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-zinc-700 dark:text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {subj.shortTitle}
              </button>
            );
          })}
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter topics..."
            className="w-full rounded-md border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-100"
          />
        </div>
        <div className="grid grid-cols-3 gap-1">
          {(['all', 'pending', 'done'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setFilterMode(m)}
              className={`rounded py-1 text-[11px] font-medium capitalize transition ${
                filterMode === m
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-zinc-800 dark:text-slate-400'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-2" aria-label="Course syllabus navigation">
        {filteredByUnit.map(({ unit, topics, totalInUnit, doneInUnit }) => {
          const isOpen = Boolean(expandedUnits[unit.id] || searchQuery.trim().length > 0);
          if (searchQuery.trim() && topics.length === 0) return null;

          return (
            <div key={unit.id} className="rounded-md border border-slate-200 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => toggleUnitExpanded(unit.id)}
                className="flex w-full items-center justify-between gap-2 px-2.5 py-2 text-left hover:bg-slate-50 dark:hover:bg-zinc-800/50"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">
                      {unit.displayLabel ?? `Unit ${unit.roman}`}
                    </span>
                    <span className="font-mono text-slate-400">
                      {doneInUnit}/{totalInUnit}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs font-medium text-slate-800 dark:text-slate-200">
                    {unit.title}
                  </p>
                </div>
                {isOpen ? (
                  <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                )}
              </button>

              {isOpen && (
                <ul className="space-y-0.5 border-t border-slate-100 px-1.5 py-1.5 dark:border-zinc-800">
                  {topics.map((topic) => {
                    const isActive = topic.id === activeTopicId;
                    const isDone = completedTopicIds.includes(topic.id);
                    return (
                      <li key={topic.id}>
                        <Link
                          to={getTopicPath(topic)}
                          onClick={() => onCloseMobile?.()}
                          className={`flex items-center gap-2 rounded px-2 py-1.5 text-xs transition ${
                            isActive
                              ? 'bg-blue-50 font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300'
                              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-zinc-800'
                          }`}
                        >
                          {isDone ? (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Circle className="h-3.5 w-3.5 shrink-0 text-slate-300 dark:text-zinc-600" />
                          )}
                          <span className="truncate">{topic.shortTitle}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {minimized ? (
        <aside className="hidden h-full w-10 shrink-0 flex-col items-center border-r border-slate-200 bg-white py-3 dark:border-zinc-800 dark:bg-[#181b22] lg:flex">
          <button
            type="button"
            onClick={onToggleMinimize}
            className="flex h-7 w-7 items-center justify-center rounded border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:border-zinc-700 dark:text-slate-300 dark:hover:bg-zinc-800"
            aria-label="Expand syllabus sidebar"
            title="Expand Syllabus"
          >
            <PanelLeftOpen className="h-3.5 w-3.5" />
          </button>
          <span className="mt-4 select-none text-[11px] font-semibold tracking-wider text-slate-400 [writing-mode:vertical-rl]">
            SYLLABUS
          </span>
        </aside>
      ) : (
        <aside className="hidden h-full w-64 shrink-0 border-r border-slate-200 dark:border-zinc-800 lg:block">
          {content}
        </aside>
      )}

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/40" onClick={onCloseMobile} />
          <div className="relative z-10 h-full w-72 max-w-[85vw] border-r border-slate-200 dark:border-zinc-800">
            {content}
          </div>
        </div>
      )}
    </>
  );
};
