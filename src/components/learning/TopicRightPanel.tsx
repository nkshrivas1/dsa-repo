import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Code2,
  ExternalLink,
  HelpCircle,
  Maximize2,
  Minimize2,
  Minus,
  Timer,
} from 'lucide-react';
import { TopicDefinition } from '../../types/syllabus';
import { AnyVizState, VisualizationStep } from '../../types/visualization';
import { CppCodePanel } from '../code-editor/CppCodePanel';
import { ResourceLinks } from './ResourceLinks';
import { PrerequisiteLinks } from './PrerequisiteLinks';
import { useAppStore } from '../../store/useAppStore';

interface TopicRightPanelProps {
  topic: TopicDefinition;
  currentStep: VisualizationStep<AnyVizState>;
  activeTab?: 'concept' | 'code' | 'complexity' | 'practice';
  onTabChange?: (tab: 'concept' | 'code' | 'complexity' | 'practice') => void;
  isMaximized?: boolean;
  onToggleMaximize?: () => void;
  onMinimize?: () => void;
}

export const TopicRightPanel: React.FC<TopicRightPanelProps> = ({
  topic,
  currentStep,
  activeTab: controlledTab,
  onTabChange,
  isMaximized = false,
  onToggleMaximize,
  onMinimize,
}) => {
  const [internalTab, setInternalTab] = useState<'concept' | 'code' | 'complexity' | 'practice'>('concept');
  const tab = controlledTab ?? internalTab;
  const setTab = onTabChange ?? setInternalTab;

  const { markKnowledgeChecked } = useAppStore();
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const c = topic.content;

  return (
    <div className="clean-panel flex h-full flex-col rounded-lg p-3.5">
      {/* Panel Header Controls (Minimize / Maximize Theory) */}
      {(onMinimize || onToggleMaximize) && (
        <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-2 dark:border-zinc-800">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Theory, C++ &amp; Practice
          </span>
          <div className="flex items-center gap-1.5">
            {onMinimize && (
              <button
                type="button"
                onClick={onMinimize}
                aria-label="Minimize theory section"
                title="Minimize Theory Section"
                className="flex h-6 w-6 items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
            )}
            {onToggleMaximize && (
              <button
                type="button"
                onClick={onToggleMaximize}
                aria-label={isMaximized ? 'Restore theory section size' : 'Maximize theory section'}
                title={isMaximized ? 'Restore Theory Size (Esc)' : 'Maximize Theory Section'}
                className={`flex h-6 items-center gap-1 rounded border px-2 text-[11px] font-medium ${
                  isMaximized
                    ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300'
                }`}
              >
                {isMaximized ? <Minimize2 className="h-3 w-3" /> : <Maximize2 className="h-3 w-3" />}
                <span>{isMaximized ? 'Restore' : 'Maximize'}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Live Step Callout */}
      <div className="clean-subtle mb-3 rounded-md p-3">
        <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
          <span>Step {currentStep.stepIndex + 1}</span>
          <span className="font-mono text-blue-600 dark:text-blue-400">Line {currentStep.codeLine}</span>
        </div>
        <h3 className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">{currentStep.title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{currentStep.explanation}</p>
      </div>

      {/* Tabs */}
      <div className="mb-3 grid grid-cols-4 border-b border-slate-200 dark:border-zinc-800">
        {[
          { id: 'concept', label: 'Theory', icon: BookOpen },
          { id: 'code', label: 'C++ & Dry Run', icon: Code2 },
          { id: 'complexity', label: 'Complexity', icon: Timer },
          { id: 'practice', label: 'Practice & Links', icon: ExternalLink },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as typeof tab)}
              className={`flex items-center justify-center gap-1 border-b-2 py-2 text-[11px] font-medium transition ${
                active
                  ? 'border-slate-900 text-slate-900 dark:border-white dark:text-white'
                  : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto pr-1 text-xs leading-relaxed">
        {tab === 'concept' && (
          <div className="space-y-4">
            <PrerequisiteLinks
              prerequisiteIds={topic.prerequisites ?? []}
              relatedIds={topic.relatedTopicIds ?? []}
            />

            <section>
              <h4 className="mb-1 text-xs font-semibold text-slate-900 dark:text-white">1. Introduction</h4>
              {c.definition && (
                <div className="clean-subtle mb-2 rounded-md p-2.5 text-slate-700 dark:text-slate-200">
                  <strong>Definition:</strong> {c.definition}
                </div>
              )}
              <p className="text-slate-600 dark:text-slate-300">{c.whatIsIt}</p>
              <p className="mt-1.5 text-slate-600 dark:text-slate-300">{c.whyNeedIt}</p>
            </section>

            {c.syntax && (
              <section>
                <h4 className="mb-1 text-xs font-semibold text-slate-900 dark:text-white">Syntax</h4>
                <pre className="clean-subtle overflow-x-auto rounded-md p-2.5 font-mono text-[11px] text-slate-800 dark:text-slate-200">
                  {c.syntax}
                </pre>
              </section>
            )}

            {c.diagramNote && (
              <section className="clean-subtle rounded-md p-3">
                <h4 className="mb-1 text-xs font-semibold text-slate-900 dark:text-white">
                  Architecture &amp; Memory Note
                </h4>
                <p className="text-slate-600 dark:text-slate-300">{c.diagramNote}</p>
              </section>
            )}

            {c.whereUsed && c.whereUsed.length > 0 && (
              <section>
                <h4 className="mb-1 text-xs font-semibold text-slate-900 dark:text-white">Where It Is Used</h4>
                <ul className="space-y-1 text-slate-600 dark:text-slate-300">
                  {c.whereUsed.map((w, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-blue-600">•</span>
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="clean-subtle rounded-md p-3">
              <h4 className="mb-1 text-xs font-semibold text-slate-900 dark:text-white">Real-World Analogy</h4>
              <p className="text-slate-600 dark:text-slate-300">{c.realWorldAnalogy}</p>
            </section>

            <section>
              <h4 className="mb-1.5 text-xs font-semibold text-slate-900 dark:text-white">Detailed Explanation</h4>
              <ul className="space-y-1.5 text-slate-600 dark:text-slate-300">
                {(c.detailedExplanation ?? c.howItWorks).map((line, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-slate-400">•</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h4 className="mb-1.5 text-xs font-semibold text-slate-900 dark:text-white">Algorithm Steps</h4>
              <ol className="space-y-1 text-slate-600 dark:text-slate-300">
                {c.algorithmSteps.map((step, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">{i + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {c.pseudocode && (
              <section>
                <h4 className="mb-1.5 text-xs font-semibold text-slate-900 dark:text-white">Pseudocode</h4>
                <pre className="clean-subtle overflow-x-auto rounded-md p-2.5 font-mono text-[11px] text-slate-800 dark:text-slate-200">
                  {c.pseudocode}
                </pre>
              </section>
            )}

            {c.applications && c.applications.length > 0 && (
              <section>
                <h4 className="mb-1.5 text-xs font-semibold text-slate-900 dark:text-white">Applications</h4>
                <ul className="space-y-1 text-slate-600 dark:text-slate-300">
                  {c.applications.map((app, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-emerald-600">✓</span>
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {c.revisionNotes && c.revisionNotes.length > 0 && (
              <section className="clean-subtle rounded-md p-3">
                <h4 className="mb-1.5 text-xs font-semibold text-slate-900 dark:text-white">
                  Key Revision Notes
                </h4>
                <ul className="space-y-1 text-slate-600 dark:text-slate-300">
                  {c.revisionNotes.map((rn, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-blue-600 dark:text-blue-400">•</span>
                      <span>{rn}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {c.interviewQuestions && c.interviewQuestions.length > 0 && (
              <section className="space-y-2 border-t border-slate-200 pt-3 dark:border-zinc-800">
                <h4 className="text-xs font-semibold text-slate-900 dark:text-white">
                  Exam &amp; Interview Questions
                </h4>
                <div className="space-y-2">
                  {c.interviewQuestions.map((iq, i) => (
                    <div key={i} className="clean-subtle rounded-md p-2.5">
                      <div className="font-semibold text-slate-900 dark:text-white">{iq.question}</div>
                      <div className="mt-1 text-slate-600 dark:text-slate-300">{iq.answer}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {tab === 'code' && (
          <div className="space-y-4">
            <CppCodePanel
              code={c.cppCode}
              activeLine={currentStep.codeLine}
              variables={currentStep.variables}
              inputOutput={c.cppInputOutput}
            />

            {c.codeExplanations && c.codeExplanations.length > 0 && (
              <section className="space-y-1.5 border-t border-slate-200 pt-3 dark:border-zinc-800">
                <h4 className="text-xs font-semibold text-slate-900 dark:text-white">
                  Code Walkthrough
                </h4>
                <ul className="space-y-1 text-slate-600 dark:text-slate-300">
                  {c.codeExplanations.map((line, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="font-mono text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                        {idx + 1}.
                      </span>
                      <span>
                        <code className="font-mono text-[11px] font-semibold text-slate-800 dark:text-slate-100">
                          {line.statement}
                        </code>{' '}
                        — {line.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {c.dryRun && (
              <section className="space-y-2 border-t border-slate-200 pt-3 dark:border-zinc-800">
                <h4 className="text-xs font-semibold text-slate-900 dark:text-white">
                  Step-by-Step Dry Run ({c.dryRun.sampleInput})
                </h4>
                <div className="overflow-x-auto rounded-md border border-slate-200 dark:border-zinc-800">
                  <table className="w-full text-left text-[11px]">
                    <thead className="bg-slate-50 text-slate-500 dark:bg-zinc-900">
                      <tr>
                        <th className="px-2 py-1.5">Step</th>
                        <th className="px-2 py-1.5">Variables</th>
                        <th className="px-2 py-1.5">State / Note</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
                      {c.dryRun.steps.map((s, idx) => (
                        <tr key={idx}>
                          <td className="px-2 py-1.5 font-mono font-semibold text-slate-800 dark:text-slate-200">
                            {s.step}
                          </td>
                          <td className="px-2 py-1.5 font-mono text-blue-700 dark:text-blue-300">
                            {s.variables}
                          </td>
                          <td className="px-2 py-1.5 text-slate-600 dark:text-slate-300">
                            <span className="font-mono">{s.state}</span> — {s.note}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  Final Output: {c.dryRun.finalOutput}
                </div>
              </section>
            )}
          </div>
        )}

        {tab === 'complexity' && (
          <div className="space-y-4">
            <section>
              <h4 className="mb-2 text-xs font-semibold text-slate-900 dark:text-white">Time Complexity</h4>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="clean-subtle rounded-md p-2">
                  <div className="text-[10px] text-slate-500">Best</div>
                  <div className="mt-0.5 font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                    {c.timeComplexity.best}
                  </div>
                </div>
                <div className="clean-subtle rounded-md p-2">
                  <div className="text-[10px] text-slate-500">Average</div>
                  <div className="mt-0.5 font-mono font-semibold text-amber-700 dark:text-amber-400">
                    {c.timeComplexity.average}
                  </div>
                </div>
                <div className="clean-subtle rounded-md p-2">
                  <div className="text-[10px] text-slate-500">Worst</div>
                  <div className="mt-0.5 font-mono font-semibold text-rose-700 dark:text-rose-400">
                    {c.timeComplexity.worst}
                  </div>
                </div>
              </div>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{c.timeComplexity.explanation}</p>
            </section>

            <section className="border-t border-slate-200 pt-3 dark:border-zinc-800">
              <h4 className="mb-1.5 text-xs font-semibold text-slate-900 dark:text-white">Space Complexity</h4>
              <div className="inline-block rounded border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono font-semibold text-slate-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200">
                Auxiliary: {c.spaceComplexity.auxiliary}
              </div>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{c.spaceComplexity.explanation}</p>
            </section>

            {c.sortingMeta && (
              <section className="clean-subtle rounded-md p-3 space-y-1">
                <h4 className="text-xs font-semibold text-slate-900 dark:text-white">Sorting Properties</h4>
                <div><strong>Stability:</strong> {c.sortingMeta.stability}</div>
                <div><strong>In-Place:</strong> {c.sortingMeta.inPlace}</div>
                <div><strong>Comparisons:</strong> {c.sortingMeta.comparisons}</div>
                <div><strong>Swaps/Writes:</strong> {c.sortingMeta.swaps}</div>
                <div className="text-slate-500 dark:text-slate-400">{c.sortingMeta.comparisonNote}</div>
              </section>
            )}

            {c.edgeCases && c.edgeCases.length > 0 && (
              <section>
                <h4 className="mb-1 text-xs font-semibold text-slate-900 dark:text-white">Edge Cases</h4>
                <ul className="space-y-1 text-slate-600 dark:text-slate-300">
                  {c.edgeCases.map((ec, i) => (
                    <li key={i}>• {ec}</li>
                  ))}
                </ul>
              </section>
            )}

            <section className="rounded-md border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-900/50 dark:bg-rose-500/10">
              <h4 className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-rose-800 dark:text-rose-300">
                <AlertTriangle className="h-3.5 w-3.5" /> Common Mistakes
              </h4>
              <ul className="space-y-1 text-rose-900/90 dark:text-rose-200">
                {c.commonMistakes.map((m, i) => (
                  <li key={i}>• {m}</li>
                ))}
              </ul>
            </section>
          </div>
        )}

        {tab === 'practice' && (
          <div className="space-y-4">
            <ResourceLinks topicId={topic.id} />

            <section className="space-y-2.5 border-t border-slate-200 pt-3 dark:border-zinc-800">
              <h4 className="flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-white">
                <HelpCircle className="h-3.5 w-3.5" /> Practice Prompts
              </h4>
              {c.practiceQuestions.map((pq) => (
                <div key={pq.id} className="clean-subtle rounded-md p-3">
                  <p className="font-medium text-slate-900 dark:text-slate-100">{pq.question}</p>
                  <div className="mt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setRevealedHints((h) => ({ ...h, [pq.id]: !h[pq.id] }))}
                      className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
                    >
                      {revealedHints[pq.id] ? 'Hide Hint' : 'Hint'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setRevealedSolutions((s) => ({ ...s, [pq.id]: !s[pq.id] }))}
                      className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
                    >
                      {revealedSolutions[pq.id] ? 'Hide Answer' : 'Solution'}
                    </button>
                  </div>
                  {revealedHints[pq.id] && (
                    <p className="mt-2 text-amber-800 dark:text-amber-300">Hint: {pq.hint}</p>
                  )}
                  {revealedSolutions[pq.id] && (
                    <p className="mt-2 text-emerald-800 dark:text-emerald-300">Answer: {pq.solution}</p>
                  )}
                </div>
              ))}
            </section>

            <section className="space-y-2.5 border-t border-slate-200 pt-3 dark:border-zinc-800">
              <h4 className="text-xs font-semibold text-slate-900 dark:text-white">Knowledge Check</h4>
              {c.knowledgeCheck.map((kc) => {
                const picked = selectedAnswers[kc.id];
                const isAnswered = picked !== undefined;
                const isCorrect = picked === kc.correctIndex;
                return (
                  <div key={kc.id} className="clean-subtle rounded-md p-3">
                    <p className="font-medium text-slate-900 dark:text-slate-100">{kc.question}</p>
                    <div className="mt-2 space-y-1.5">
                      {kc.options.map((opt, idx) => {
                        const chosen = picked === idx;
                        const rightOption = idx === kc.correctIndex;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              setSelectedAnswers((prev) => ({ ...prev, [kc.id]: idx }));
                              if (idx === kc.correctIndex) markKnowledgeChecked(kc.id, topic.id);
                            }}
                            className={`flex w-full items-center justify-between rounded border px-2.5 py-1.5 text-left transition ${
                              !isAnswered
                                ? 'border-slate-200 bg-white hover:border-slate-400 dark:border-zinc-700 dark:bg-zinc-800'
                                : rightOption
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300'
                                : chosen
                                ? 'border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                : 'border-slate-200 bg-white/60 text-slate-400 dark:border-zinc-800 dark:bg-zinc-900'
                            }`}
                          >
                            <span>{opt}</span>
                            {isAnswered && rightOption && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
                          </button>
                        );
                      })}
                    </div>
                    {isAnswered && (
                      <p className="mt-2 text-slate-600 dark:text-slate-300">
                        <span className="font-semibold">{isCorrect ? 'Correct. ' : 'Not quite. '}</span>
                        {kc.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </section>
          </div>
        )}
      </div>
    </div>
  );
};
