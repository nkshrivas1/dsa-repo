import React from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import { GFGResource } from '../../types/syllabus';

export const GFGResourceCard: React.FC<{ links: GFGResource[] }> = ({ links }) => {
  if (!links.length) return null;

  return (
    <section className="clean-panel rounded-lg p-3.5">
      <div className="mb-2 flex items-center gap-1.5">
        <BookOpen className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
        <h4 className="text-xs font-semibold text-slate-900 dark:text-white">
          Learn More – GeeksforGeeks
        </h4>
      </div>
      <div className="space-y-1.5">
        {links.map((item) => (
          <a
            key={item.url + item.title}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs transition hover:border-emerald-400 hover:bg-white dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-emerald-600"
          >
            <div className="min-w-0">
              <div className="truncate font-medium text-slate-800 dark:text-slate-200">
                {item.title}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">{item.kind}</div>
            </div>
            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          </a>
        ))}
      </div>
    </section>
  );
};
