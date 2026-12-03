import React, { useState } from 'react';
import { Code2, Lightbulb } from 'lucide-react';
import { TOPIC_RESOURCES } from '../../data/resources/dsaResources';
import { TOPICS_BY_ID } from '../../data/syllabus';
import { getOopTopicResource } from '../../data/resources/oopsResources';
import { GFGResourceCard } from './GFGResourceCard';
import { LeetCodeProblemList } from './LeetCodeProblemList';

export const ResourceLinks: React.FC<{ topicId: string }> = ({ topicId }) => {
  const [openHints, setOpenHints] = useState<Record<number, boolean>>({});
  const topic = TOPICS_BY_ID[topicId];
  const entry =
    TOPIC_RESOURCES[topicId] ??
    (topic?.subjectId === 'oops'
      ? getOopTopicResource(topic.id, topic.unitNumber, topic.title, topic.difficulty)
      : undefined);

  if (!entry) return null;

  return (
    <div className="space-y-3">
      <GFGResourceCard links={entry.gfgLinks} />

      {entry.customExercises && entry.customExercises.length > 0 && (
        <div className="clean-panel rounded-lg p-4">
          <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-white">
            <Code2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            C++ OOPS Design &amp; Debugging Exercises
          </div>
          <div className="space-y-2.5">
            {entry.customExercises.map((ex, i) => (
              <div
                key={ex.title}
                className="rounded-md border border-slate-200 bg-slate-50/70 p-3 text-xs dark:border-zinc-800 dark:bg-zinc-900/50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">{ex.title}</span>
                  <span className="rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700 dark:border-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
                    {ex.kind}
                  </span>
                </div>
                <p className="mt-1.5 text-slate-600 dark:text-slate-300">{ex.prompt}</p>
                <button
                  type="button"
                  onClick={() => setOpenHints((p) => ({ ...p, [i]: !p[i] }))}
                  className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-blue-600 hover:underline dark:text-blue-400"
                >
                  <Lightbulb className="h-3 w-3" />
                  {openHints[i] ? 'Hide Solution Hint' : 'Show Solution Hint'}
                </button>
                {openHints[i] && (
                  <p className="mt-1.5 rounded bg-white p-2 font-mono text-[11px] text-slate-700 dark:bg-zinc-800 dark:text-slate-200">
                    {ex.solutionHint}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <LeetCodeProblemList
        problems={entry.leetcodeProblems}
        conceptualNote={entry.customExercises?.length && !entry.leetcodeProblems.length ? undefined : entry.conceptualNote}
      />
    </div>
  );
};
