import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Activity,
  Award,
  Box,
  CheckSquare,
  Compass,
  LayoutDashboard,
  Map,
  Menu,
  Moon,
  PanelLeft,
  Sun,
  X,
} from 'lucide-react';
import { getTopicPath, getTopicsForSubject, SUBJECTS, SUBJECTS_BY_ID } from '../../data/syllabus';
import { useAppStore } from '../../store/useAppStore';

interface NavbarProps {
  onToggleSyllabus?: () => void;
  showSyllabusToggle?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onToggleSyllabus,
  showSyllabusToggle = false,
}) => {
  const location = useLocation();
  const [mobileMenu, setMobileMenu] = useState(false);
  const {
    activeSubjectId,
    setActiveSubjectId,
    completedTopicIds,
    currentTopicBySubject,
    theme,
    toggleTheme,
  } = useAppStore();

  const activeSubject = SUBJECTS_BY_ID[activeSubjectId];
  const subjectTopics = getTopicsForSubject(activeSubjectId);
  const subjectSolvedCount = subjectTopics.filter((t) =>
    completedTopicIds.includes(t.id)
  ).length;
  const activeLabTopicId =
    currentTopicBySubject[activeSubjectId] || activeSubject.defaultTopicId;

  const navItems = [
    { to: '/', label: 'Explore', icon: Compass },
    { to: '/roadmap', label: 'Roadmap', icon: Map },
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: getTopicPath(activeLabTopicId), label: '3D Lab', icon: Box },
    { to: '/tracker', label: 'Tracker', icon: CheckSquare },
    { to: '/complexity', label: 'Complexity', icon: Activity },
    { to: '/practice', label: 'Practice', icon: Award },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-zinc-800 dark:bg-[#181b22]/95">
      <div className="mx-auto flex h-12 max-w-[1600px] items-center justify-between gap-2 px-4">
        <div className="flex min-w-0 items-center gap-2 lg:gap-3">
          {showSyllabusToggle && onToggleSyllabus && (
            <button
              type="button"
              onClick={onToggleSyllabus}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300 lg:hidden"
              aria-label="Open syllabus navigation"
            >
              <PanelLeft className="h-4 w-4" />
            </button>
          )}
          <Link to="/" className="flex shrink-0 items-center gap-2 whitespace-nowrap">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-900 font-mono text-[11px] font-bold text-white dark:bg-white dark:text-slate-900">
              3D
            </div>
            <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              DSAverse
            </span>
          </Link>

          {/* Compact LeetCode-style inline nav */}
          <nav
            aria-label="Primary navigation"
            className="ml-2 hidden items-center gap-0.5 md:flex lg:ml-4 lg:gap-1"
          >
            {navItems.map((item) => {
              const active =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to.split('/').slice(0, 2).join('/'));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition lg:px-3 ${
                    active
                      ? 'bg-slate-100 text-slate-900 dark:bg-zinc-800 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {/* Subject Switcher */}
          <div
            className="hidden items-center rounded-md border border-slate-200 bg-slate-50 p-0.5 dark:border-zinc-700 dark:bg-zinc-800/80 sm:flex"
            role="group"
            aria-label="Active subject switcher"
          >
            {SUBJECTS.map((subj) => {
              const isSelected = subj.id === activeSubjectId;
              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => setActiveSubjectId(subj.id)}
                  className={`whitespace-nowrap rounded px-2 py-0.5 text-[11px] font-medium transition ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-zinc-700 dark:text-white'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  <span className="xl:hidden">{subj.code}</span>
                  <span className="hidden xl:inline">{subj.shortTitle}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs dark:border-zinc-700 dark:bg-zinc-800/70 xl:flex">
            <span className="text-slate-500 dark:text-slate-400">{activeSubject.shortTitle}</span>
            <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
              {subjectSolvedCount}/{subjectTopics.length}
            </span>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300 dark:hover:bg-zinc-700"
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          >
            {theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenu((v) => !v)}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300 md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenu && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white p-2.5 dark:border-zinc-800 dark:bg-[#181b22] md:hidden"
        >
          <div className="mb-2 flex items-center gap-1.5">
            {SUBJECTS.map((subj) => {
              const isSelected = subj.id === activeSubjectId;
              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => setActiveSubjectId(subj.id)}
                  className={`flex-1 rounded-md border px-2.5 py-1.5 text-xs font-medium ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-500/60 dark:bg-blue-500/15 dark:text-blue-300'
                      : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300'
                  }`}
                >
                  {subj.title}
                </button>
              );
            })}
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenu(false)}
                  className="flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
                >
                  <Icon className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/practice/daa"
              onClick={() => setMobileMenu(false)}
              className="flex items-center gap-2 rounded-md border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 dark:border-blue-500/40 dark:bg-blue-500/15 dark:text-blue-300"
            >
              <Award className="h-3.5 w-3.5" />
              DAA MCQs
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};
