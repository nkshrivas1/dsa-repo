import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, GitCommitHorizontal } from 'lucide-react';
import { getTopicPath, TOPICS_BY_ID } from '../../data/syllabus';
import { useAppStore } from '../../store/useAppStore';

export const PrerequisiteLinks: React.FC<{
  prerequisiteIds: string[];
  relatedIds?: string[];
}> = ({ prerequisiteIds, relatedIds = [] }) => {
  const completedTopicIds = useAppStore((s) => s.completedTopicIds);

  if (!prerequisiteIds.length && !relatedIds.length) return null;

  return (
    <div className="space-y-2.5">
      {prerequisiteIds.length > 0 && (
        <div className="clean-panel rounded-lg p-3">
          <h3 className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <GitCommitHorizontal className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            Prerequisites
          </h3>
          <div className="space-y-1">
            {prerequisiteIds.map((pid) => {
              const t = TOPICS_BY_ID[pid];
              if (!t) return null;
              const done = completedTopicIds.includes(pid);
              return (
                <Link
                  key={pid}
                  to={getTopicPath(t)}
                  className="flex items-center gap-1.5 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] text-slate-700 hover:border-blue-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-200"
                >
                  {done ? (
                    <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-600" />
                  ) : (
                    <Circle className="h-3 w-3 shrink-0 text-slate-400" />
                  )}
                  <span className="truncate">{t.shortTitle}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {relatedIds.length > 0 && (
        <div className="clean-panel rounded-lg p-3">
          <h3 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Related Topics
          </h3>
          <div className="flex flex-wrap gap-1">
            {relatedIds.map((rid) => {
              const t = TOPICS_BY_ID[rid];
              if (!t) return null;
              return (
                <Link
                  key={rid}
                  to={getTopicPath(t)}
                  className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] text-slate-600 hover:border-blue-400 hover:text-blue-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-300"
                >
                  {t.shortTitle}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
