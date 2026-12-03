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
import { ALL_TOPICS } from '../../data/syllabus';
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
  const { completedTopicIds, currentTopicId, theme, toggleTheme } = useAppStore();

  const navItems = [
    { to: '/', label: 'Explore', icon: Compass },
    { to: '/roadmap', label: 'Roadmap', icon: Map },
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: `/learn/${currentTopicId || 'singly-linked-list-insertion'}`, label: '3D Lab', icon: Box },
    { to: '/tracker', label: 'Tracker', icon: CheckSquare },
    { to: '/complexity', label: 'Complexity', icon: Activity },
    { to: '/practice', label: 'Quiz', icon: Award },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-zinc-800 dark:bg-[#181b22]/95">
      <div className="mx-auto flex h-12 max-w-[1600px] items-center justify-between px-4">
        <div className="flex items-center gap-3">
          {showSyllabusToggle && onToggleSyllabus && (
            <button
              type="button"
              onClick={onToggleSyllabus}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300 lg:hidden"
              aria-label="Open syllabus navigation"
            >
              <PanelLeft className="h-4 w-4" />
            </button>
          )}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-900 font-mono text-[11px] font-bold text-white dark:bg-white dark:text-slate-900">
              3D
            </div>
            <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              DSAverse
            </span>
          </Link>

          {/* Compact LeetCode-style inline nav */}
          <nav className="ml-4 hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const active =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to.split('/').slice(0, 2).join('/'));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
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

        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs dark:border-zinc-700 dark:bg-zinc-800/70 sm:flex">
            <span className="text-slate-500 dark:text-slate-400">Solved</span>
            <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
              {completedTopicIds.length}/{ALL_TOPICS.length}
            </span>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300 dark:hover:bg-zinc-700"
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          >
            {theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenu((v) => !v)}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300 md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenu && (
        <nav className="border-t border-slate-200 bg-white p-2.5 dark:border-zinc-800 dark:bg-[#181b22] md:hidden">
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
          </div>
        </nav>
      )}
    </header>
  );
};
