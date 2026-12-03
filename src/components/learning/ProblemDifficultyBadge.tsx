import React from 'react';
import { ProblemDifficulty } from '../../types/syllabus';

export const ProblemDifficultyBadge: React.FC<{ difficulty: ProblemDifficulty }> = ({ difficulty }) => {
  const cls =
    difficulty === 'Easy'
      ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300'
      : difficulty === 'Medium'
      ? 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-500/15 dark:text-amber-300'
      : 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-500/15 dark:text-rose-300';

  return (
    <span className={`inline-block rounded border px-1.5 py-0.5 text-[10px] font-semibold ${cls}`}>
      {difficulty}
    </span>
  );
};
