import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { ALL_TOPICS, getTopicPath, TOPICS_BY_ID } from '../../data/syllabus';
import { TOPIC_RESOURCES } from '../../data/resources/dsaResources';
import { getOopTopicResource } from '../../data/resources/oopsResources';
import { TopicProgressStatus, UnitDefinition } from '../../types/syllabus';
import { useAppStore } from '../../store/useAppStore';

interface Props {
  unit: UnitDefinition;
}

const STAGE_LABEL: Record<TopicProgressStatus, { text: string; cls: string }> = {
  'not-started': {
    text: 'Not Started',
    cls: 'border-slate-200 bg-slate-50 text-slate-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-400',
  },
  learning: {
    text: 'Learning',
    cls: 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-500/15 dark:text-blue-300',
  },
  practice: {
    text: 'Practice',
    cls: 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  },
  completed: {
    text: 'Completed',
    cls: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
  },
};

export const TopicRoadmap: React.FC<Props> = ({ unit }) => {
  const {
    completedTopicIds,
    topicStages,
    setTopicStage,
    problemStatuses,
    setActiveSubjectId,
  } = useAppStore();
  const unitTopics = ALL_TOPICS.filter((t) => t.unitId === unit.id);
  const doneCount = unitTopics.filter((t) => completedTopicIds.includes(t.id)).length;
  const pct = Math.round((doneCount / Math.max(1, unitTopics.length)) * 100);
  const nextTopic = unitTopics.find((t) => !completedTopicIds.includes(t.id)) ?? unitTopics[0];
  const sectionLabel = unit.displayLabel ?? `Unit ${unit.roman}`;
  const sectionKindLabel = unit.subjectId === 'oops' ? 'Module' : 'Unit';

  const getStage = (id: string): TopicProgressStatus => {
    if (completedTopicIds.includes(id)) return 'completed';
    return topicStages[id] ?? 'not-started';
  };

  return (
    <div className="clean-panel overflow-hidden rounded-lg">
      {/* Unit Header */}
      <div className="border-b border-slate-200 bg-slate-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className={`rounded border px-2 py-0.5 font-semibold ${unit.badgeClass}`}>
                {sectionLabel}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                <Clock className="h-3.5 w-3.5" /> ~{unit.estimatedHours} hrs
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                • {doneCount}/{unitTopics.length} topics ({pct}%)
              </span>
            </div>
            <h2 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">{unit.title}</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {unit.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {nextTopic && (
              <Link
                to={getTopicPath(nextTopic)}
                className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
              >
                {doneCount === 0 ? `Start ${sectionKindLabel}` : `Continue ${sectionKindLabel}`}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
            <Link
              to="/practice"
              onClick={() => setActiveSubjectId(unit.subjectId)}
              className="rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
            >
              {sectionKindLabel} Assessment
            </Link>
          </div>
        </div>

        {/* Unit Objectives & Prerequisites */}
        <div className="mt-4 grid gap-4 border-t border-slate-200 pt-3 text-xs dark:border-zinc-800 md:grid-cols-3">
          <div>
            <div className="mb-1 font-semibold text-slate-800 dark:text-slate-200">Objectives</div>
            <ul className="space-y-0.5 text-slate-600 dark:text-slate-400">
              {unit.learningObjectives.slice(0, 3).map((obj, i) => (
                <li key={i}>• {obj}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="mb-1 font-semibold text-slate-800 dark:text-slate-200">Prerequisites</div>
            <ul className="space-y-0.5 text-slate-600 dark:text-slate-400">
              {unit.prerequisites.map((pre, i) => (
                <li key={i}>• {pre}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="mb-1 font-semibold text-slate-800 dark:text-slate-200">Practical Exercises</div>
            <ul className="space-y-0.5 text-slate-600 dark:text-slate-400">
              {unit.practicalExercises.slice(0, 3).map((ex, i) => (
                <li key={i}>• {ex}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Topic Sequence Table */}
      <div className="divide-y divide-slate-100 dark:divide-zinc-800">
        {unitTopics.map((topic, idx) => {
          const stage = getStage(topic.id);
          const stageInfo = STAGE_LABEL[stage];
          const res = TOPIC_RESOURCES[topic.id];
          const oopsRes =
            topic.subjectId === 'oops'
              ? getOopTopicResource(topic.id, topic.unitNumber, topic.title, topic.difficulty)
              : undefined;
          const lcSolved = (res?.leetcodeProblems ?? []).filter(
            (p) => problemStatuses[p.id] === 'solved'
          ).length;
          const lcTotal = res?.leetcodeProblems.length ?? 0;
          const customCount = oopsRes?.customExercises?.length ?? 0;

          return (
            <div
              key={topic.id}
              className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-xs hover:bg-slate-50/70 dark:hover:bg-zinc-900/40"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-slate-400">
                    {unit.number}.{idx + 1}
                  </span>
                  <Link
                    to={getTopicPath(topic)}
                    className="font-semibold text-slate-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
                  >
                    {topic.title}
                  </Link>
                  {stage === 'completed' && (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  )}
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                  <span>{topic.estimatedMinutes} min</span>
                  <span>•</span>
                  <span>{topic.difficulty}</span>
                  {(topic.prerequisites?.length ?? 0) > 0 && (
                    <>
                      <span>•</span>
                      <span>
                        Requires:{' '}
                        {topic.prerequisites
                          ?.map((pid) => TOPICS_BY_ID[pid]?.shortTitle ?? pid)
                          .join(', ')}
                      </span>
                    </>
                  )}
                  {lcTotal > 0 && (
                    <>
                      <span>•</span>
                      <span className="font-mono text-amber-700 dark:text-amber-400">
                        LeetCode: {lcSolved}/{lcTotal}
                      </span>
                    </>
                  )}
                  {customCount > 0 && (
                    <>
                      <span>•</span>
                      <span className="font-mono text-emerald-700 dark:text-emerald-400">
                        {customCount} C++ Exercises
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={stage}
                  onChange={(e) => setTopicStage(topic.id, e.target.value as TopicProgressStatus)}
                  aria-label={`Progress stage for ${topic.title}`}
                  className={`rounded border px-2 py-1 text-[11px] font-medium ${stageInfo.cls}`}
                >
                  <option value="not-started">Not Started</option>
                  <option value="learning">Learning</option>
                  <option value="practice">Practice</option>
                  <option value="completed">Completed</option>
                </select>

                <Link
                  to={getTopicPath(topic)}
                  className="rounded border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:border-blue-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
                >
                  Study
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
