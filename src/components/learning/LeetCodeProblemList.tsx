import React from 'react';
import { Code2, ExternalLink } from 'lucide-react';
import { LeetCodeProblem, ProblemDifficulty, ProblemStatus } from '../../types/syllabus';
import { useAppStore } from '../../store/useAppStore';
import { ProblemDifficultyBadge } from './ProblemDifficultyBadge';

interface Props {
  problems: LeetCodeProblem[];
  conceptualNote?: string;
}

const ORDER: ProblemDifficulty[] = ['Easy', 'Medium', 'Hard'];

export const LeetCodeProblemList: React.FC<Props> = ({ problems, conceptualNote }) => {
  const { problemStatuses, setProblemStatus } = useAppStore();

  return (
    <section className="clean-panel rounded-lg p-3.5">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Code2 className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
          <h4 className="text-xs font-semibold text-slate-900 dark:text-white">
            Practice on LeetCode
          </h4>
        </div>
        <span className="text-[10px] text-slate-400">Self-reported tracker</span>
      </div>

      {problems.length === 0 ? (
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {conceptualNote ||
            'This is a foundational theoretical concept without a direct standalone LeetCode problem. Review the GeeksforGeeks tutorial and complete the Knowledge Check above.'}
        </p>
      ) : (
        <div className="mt-2 space-y-3">
          {ORDER.map((diff) => {
            const group = problems.filter((p) => p.difficulty === diff);
            if (!group.length) return null;
            return (
              <div key={diff} className="space-y-1.5">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  {diff} ({group.length})
                </div>
                {group.map((prob) => {
                  const status: ProblemStatus = problemStatuses[prob.id] ?? 'not-started';
                  return (
                    <div
                      key={prob.id}
                      className="rounded-md border border-slate-200 bg-slate-50 p-2.5 text-xs dark:border-zinc-700 dark:bg-zinc-900"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <a
                          href={prob.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-slate-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
                        >
                          {prob.title}
                          <ExternalLink className="h-3 w-3 text-slate-400" />
                        </a>
                        <ProblemDifficultyBadge difficulty={prob.difficulty} />
                      </div>
                      <div className="mt-1 text-[11px] font-medium text-blue-700 dark:text-blue-300">
                        Concept: {prob.relatedConcept}
                      </div>
                      <p className="mt-0.5 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                        {prob.relevance}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2 border-t border-slate-200/80 pt-1.5 dark:border-zinc-800">
                        <span className="text-[10px] text-slate-500">Status:</span>
                        <select
                          value={status}
                          onChange={(e) => setProblemStatus(prob.id, e.target.value as ProblemStatus)}
                          aria-label={`Status for ${prob.title}`}
                          className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[11px] text-slate-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
                        >
                          <option value="not-started">Not Started</option>
                          <option value="attempted">Attempted</option>
                          <option value="solved">Solved</option>
                          <option value="needs-revision">Needs Revision</option>
                        </select>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
