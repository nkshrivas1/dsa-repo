import React, { Suspense, lazy, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  Maximize2,
  Minimize2,
  Minus,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Speech,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { TopicDefinition } from '../../types/syllabus';
import { AnyVizState, VisualizationStep } from '../../types/visualization';
import { VizInputs } from '../../engine/stepGenerator';
import { DEFAULT_GRAPH, NEGATIVE_WEIGHT_GRAPH } from '../../engine/algorithms/graphEngine';
import { RenderQuality, useAppStore } from '../../store/useAppStore';
import { isSpeechSupported, playTogglePop, unlockAudio } from '../../utils/vizAudio';
import { isWebGLAvailable } from '../../utils/webgl';
import { Fallback2DRenderer } from './Fallback2DRenderer';

const SceneContainer = lazy(() =>
  import('./SceneContainer').then((m) => ({ default: m.SceneContainer }))
);
const ArrayVisualizer3D = lazy(() =>
  import('./ArrayVisualizer3D').then((m) => ({ default: m.ArrayVisualizer3D }))
);
const SortingVisualizer3D = lazy(() =>
  import('./SortingVisualizer3D').then((m) => ({ default: m.SortingVisualizer3D }))
);
const SearchingVisualizer3D = lazy(() =>
  import('./SearchingVisualizer3D').then((m) => ({ default: m.SearchingVisualizer3D }))
);
const LinkedListVisualizer3D = lazy(() =>
  import('./LinkedListVisualizer3D').then((m) => ({ default: m.LinkedListVisualizer3D }))
);
const StackVisualizer3D = lazy(() =>
  import('./StackQueueVisualizer3D').then((m) => ({ default: m.StackVisualizer3D }))
);
const ExpressionVisualizer3D = lazy(() =>
  import('./StackQueueVisualizer3D').then((m) => ({ default: m.ExpressionVisualizer3D }))
);
const QueueVisualizer3D = lazy(() =>
  import('./StackQueueVisualizer3D').then((m) => ({ default: m.QueueVisualizer3D }))
);
const RecursionVisualizer3D = lazy(() =>
  import('./TreeRecursionVisualizer3D').then((m) => ({ default: m.RecursionVisualizer3D }))
);
const HanoiVisualizer3D = lazy(() =>
  import('./TreeRecursionVisualizer3D').then((m) => ({ default: m.HanoiVisualizer3D }))
);
const TreeVisualizer3D = lazy(() =>
  import('./TreeRecursionVisualizer3D').then((m) => ({ default: m.TreeVisualizer3D }))
);
const HeapVisualizer3D = lazy(() =>
  import('./HeapHashVisualizer3D').then((m) => ({ default: m.HeapVisualizer3D }))
);
const HashTableVisualizer3D = lazy(() =>
  import('./HeapHashVisualizer3D').then((m) => ({ default: m.HashTableVisualizer3D }))
);
const GraphVisualizer3D = lazy(() =>
  import('./GraphVisualizer3D').then((m) => ({ default: m.GraphVisualizer3D }))
);
const ComplexityVisualizer3D = lazy(() =>
  import('./ComplexityVisualizer3D').then((m) => ({ default: m.ComplexityVisualizer3D }))
);
const OopVisualizer3D = lazy(() =>
  import('./OopVisualizer3D').then((m) => ({ default: m.OopVisualizer3D }))
);
const DpVisualizer3D = lazy(() =>
  import('./DpVisualizer3D').then((m) => ({ default: m.DpVisualizer3D }))
);

interface VisualizerStageProps {
  topic: TopicDefinition;
  currentStep: VisualizationStep<AnyVizState>;
  currentStepIdx: number;
  totalSteps: number;
  isPlaying: boolean;
  speed: number;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onReset: () => void;
  onSeek: (idx: number) => void;
  onSpeedChange: (speed: number) => void;
  inputs: VizInputs;
  setInputs: React.Dispatch<React.SetStateAction<VizInputs>>;
  isMaximized?: boolean;
  onToggleMaximize?: () => void;
  onMinimize?: () => void;
}

export const VisualizerStage: React.FC<VisualizerStageProps> = ({
  topic,
  currentStep,
  currentStepIdx,
  totalSteps,
  isPlaying,
  speed,
  onTogglePlay,
  onPrev,
  onNext,
  onReset,
  onSeek,
  onSpeedChange,
  inputs,
  setInputs,
  isMaximized = false,
  onToggleMaximize,
  onMinimize,
}) => {
  const {
    lowPowerMode,
    setLowPowerMode,
    reducedMotion,
    renderQuality,
    setRenderQuality,
    soundEnabled,
    setSoundEnabled,
    voiceEnabled,
    setVoiceEnabled,
  } = useAppStore();
  const speechOk = isSpeechSupported();
  const [resetCamTick, setResetCamTick] = useState(0);
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);
  const [showInputs, setShowInputs] = useState(true);
  const [arrayText, setArrayText] = useState(inputs.arrayValues.join(', '));
  const [newNodeName, setNewNodeName] = useState('G');
  const [edgeFrom, setEdgeFrom] = useState('A');
  const [edgeTo, setEdgeTo] = useState('F');
  const [edgeWeight, setEdgeWeight] = useState(3);

  const webglOk = isWebGLAvailable();
  const use2D = lowPowerMode || !webglOk;
  const vizState = currentStep.state;

  // Smooth camera focus on active tree or linked-list node
  const focusTarget = useMemo<[number, number, number] | null>(() => {
    if (vizState.kind === 'tree' && vizState.activeNodeId) {
      const n = vizState.nodes.find((node) => node.id === vizState.activeNodeId);
      if (n) return [n.x, n.y, 0];
    }
    if (vizState.kind === 'linked-list' && vizState.activeNodeId) {
      const idx = vizState.nodes.findIndex((n) => n.id === vizState.activeNodeId);
      if (idx !== -1) {
        const spacing = vizState.variant === 'doubly' ? 3.1 : 2.65;
        const startX = -((vizState.nodes.length - 1) * spacing) / 2;
        return [startX + idx * spacing, 0, 0];
      }
    }
    return null;
  }, [vizState]);

  const parseNumbers = (str: string) =>
    str
      .split(/[\s,]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n))
      .slice(0, 10);

  const render3DContent = () => {
    switch (vizState.kind) {
      case 'array':
        return <ArrayVisualizer3D state={vizState} onSelectElement={setSelectedLabel} reducedMotion={reducedMotion} />;
      case 'sorting':
        return <SortingVisualizer3D state={vizState} onSelectElement={setSelectedLabel} reducedMotion={reducedMotion} />;
      case 'searching':
        return <SearchingVisualizer3D state={vizState} onSelectElement={setSelectedLabel} reducedMotion={reducedMotion} />;
      case 'linked-list':
        return <LinkedListVisualizer3D state={vizState} onSelectElement={setSelectedLabel} reducedMotion={reducedMotion} />;
      case 'stack':
        return <StackVisualizer3D state={vizState} onSelectElement={setSelectedLabel} reducedMotion={reducedMotion} />;
      case 'expression':
        return <ExpressionVisualizer3D state={vizState} onSelectElement={setSelectedLabel} />;
      case 'queue':
        return <QueueVisualizer3D state={vizState} onSelectElement={setSelectedLabel} reducedMotion={reducedMotion} />;
      case 'recursion':
        return <RecursionVisualizer3D state={vizState} onSelectElement={setSelectedLabel} />;
      case 'hanoi':
        return <HanoiVisualizer3D state={vizState} onSelectElement={setSelectedLabel} reducedMotion={reducedMotion} />;
      case 'tree':
        return <TreeVisualizer3D state={vizState} onSelectElement={setSelectedLabel} />;
      case 'heap':
        return <HeapVisualizer3D state={vizState} onSelectElement={setSelectedLabel} />;
      case 'hashing':
        return <HashTableVisualizer3D state={vizState} onSelectElement={setSelectedLabel} />;
      case 'graph':
        return <GraphVisualizer3D state={vizState} onSelectElement={setSelectedLabel} />;
      case 'complexity':
        return <ComplexityVisualizer3D state={vizState} onSelectElement={setSelectedLabel} />;
      case 'oop':
        return <OopVisualizer3D state={vizState} onSelectElement={setSelectedLabel} reducedMotion={reducedMotion} />;
      case 'dp':
        return <DpVisualizer3D state={vizState} onSelectElement={setSelectedLabel} reducedMotion={reducedMotion} />;
    }
  };

  return (
    <div className="flex h-full flex-col gap-2.5">
      {/* 3D Studio Viewport */}
      <div className="relative min-h-[340px] flex-1 overflow-hidden rounded-lg border border-slate-200 bg-[#eef2f6] dark:border-zinc-800 dark:bg-[#14171f] lg:min-h-[430px]">
        {/* Top Clean Overlay Bar */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-2 p-2.5">
          <div className="pointer-events-auto rounded-md border border-slate-200/90 bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-700 backdrop-blur-sm dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-slate-200">
            {vizState.banner || currentStep.title}
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5">
            <select
              value={renderQuality}
              onChange={(e) => setRenderQuality(e.target.value as RenderQuality)}
              aria-label="3D Render Quality"
              className="rounded-md border border-slate-200 bg-white/90 px-2 py-1 text-[11px] font-medium text-slate-700 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-slate-200"
            >
              <option value="high">Quality: High</option>
              <option value="balanced">Quality: Balanced</option>
              <option value="low">Quality: Low</option>
            </select>
            <button
              type="button"
              onClick={() => setResetCamTick((t) => t + 1)}
              className="rounded-md border border-slate-200 bg-white/90 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-white dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-slate-200"
            >
              Reset Camera
            </button>
            <button
              type="button"
              onClick={() => setLowPowerMode(!lowPowerMode)}
              className={`flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium ${
                use2D
                  ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                  : 'border-slate-200 bg-white/90 text-slate-700 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-slate-200'
              }`}
            >
              <Cpu className="h-3 w-3" />
              {use2D ? '2D' : '3D'}
            </button>
            {onMinimize && (
              <button
                type="button"
                onClick={onMinimize}
                aria-label="Minimize 3D visualization"
                title="Minimize 3D Section"
                className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white/90 text-slate-700 hover:bg-white dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-slate-200"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
            )}
            {onToggleMaximize && (
              <button
                type="button"
                onClick={onToggleMaximize}
                aria-label={isMaximized ? 'Restore 3D visualization size' : 'Maximize 3D visualization'}
                title={isMaximized ? 'Restore 3D View (Esc)' : 'Maximize 3D View'}
                className={`flex h-7 items-center gap-1 rounded-md border px-2 text-[11px] font-medium ${
                  isMaximized
                    ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300'
                    : 'border-slate-200 bg-white/90 text-slate-700 hover:bg-white dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-slate-200'
                }`}
              >
                {isMaximized ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">{isMaximized ? 'Restore' : 'Maximize'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Selected Element Pill */}
        {selectedLabel && (
          <div className="absolute bottom-9 left-2.5 z-10 flex items-center gap-2 rounded-md border border-slate-200 bg-white/95 px-2.5 py-1 text-xs text-slate-800 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-slate-200">
            <span>{selectedLabel}</span>
            <button
              type="button"
              onClick={() => setSelectedLabel(null)}
              className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
            >
              ✕
            </button>
          </div>
        )}

        {/* Floyd-Warshall Live Matrix Overlay */}
        {vizState.kind === 'graph' && vizState.matrix && vizState.matrixLabels && (
          <div className="absolute bottom-9 right-2.5 z-10 max-w-[260px] overflow-x-auto rounded-md border border-slate-200 bg-white/95 p-2 text-[11px] shadow-sm dark:border-zinc-700 dark:bg-zinc-900/95">
            <div className="mb-1 font-semibold text-slate-800 dark:text-slate-200">Distance Matrix</div>
            <table className="border-collapse font-mono">
              <thead>
                <tr>
                  <th className="px-1.5 py-0.5 text-slate-400"></th>
                  {vizState.matrixLabels.map((l) => (
                    <th key={l} className="px-1.5 py-0.5 text-blue-600 dark:text-blue-400">{l}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {vizState.matrix.map((row, r) => (
                  <tr key={r}>
                    <td className="px-1.5 py-0.5 font-semibold text-blue-600 dark:text-blue-400">{vizState.matrixLabels?.[r]}</td>
                    {row.map((cell, c) => {
                      const active = vizState.activeMatrixCell?.[0] === r && vizState.activeMatrixCell?.[1] === c;
                      return (
                        <td
                          key={c}
                          className={`border border-slate-200 px-1.5 py-0.5 text-center dark:border-zinc-700 ${
                            active
                              ? 'bg-amber-100 font-bold text-amber-800 dark:bg-amber-500/30 dark:text-amber-200'
                              : 'text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {String(cell)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* BFS / DFS Frontier Overlay */}
        {vizState.kind === 'graph' && (vizState.algorithm === 'bfs' || vizState.algorithm === 'dfs') && (
          <div className="absolute bottom-9 right-2.5 z-10 rounded-md border border-slate-200 bg-white/95 px-2.5 py-1.5 text-xs shadow-sm dark:border-zinc-700 dark:bg-zinc-900/95">
            <div className="text-slate-500 dark:text-slate-400">
              {vizState.algorithm === 'bfs' ? 'Queue' : 'Stack'}:{' '}
              <span className="font-mono font-medium text-blue-600 dark:text-blue-400">
                [{vizState.frontier?.join(', ') || 'empty'}]
              </span>
            </div>
            <div className="text-slate-500 dark:text-slate-400">
              Visited:{' '}
              <span className="font-mono font-medium text-emerald-600 dark:text-emerald-400">
                {vizState.visited.join(' → ') || 'none'}
              </span>
            </div>
          </div>
        )}

        <div className="pointer-events-none absolute bottom-2 left-2.5 z-10 text-[11px] text-slate-500 dark:text-slate-400">
          Drag to orbit • Scroll to zoom • Right-drag to pan • Click nodes to inspect
        </div>

        {use2D ? (
          <Fallback2DRenderer state={vizState} />
        ) : (
          <Suspense
            fallback={
              <div className="flex h-full items-center justify-center text-xs text-slate-500">
                Initializing 3D studio...
              </div>
            }
          >
            <SceneContainer focusTarget={focusTarget} resetTrigger={resetCamTick}>
              {render3DContent()}
            </SceneContainer>
          </Suspense>
        )}
      </div>

      {/* Compact LeetCode-style Playback & Inputs Bar */}
      <div className="clean-panel rounded-lg p-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onReset}
              aria-label="Reset visualization"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onPrev}
              disabled={currentStepIdx <= 0}
              aria-label="Previous step"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="flex h-8 items-center gap-1.5 rounded-md bg-slate-900 px-3.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={currentStepIdx >= totalSteps - 1}
              aria-label="Next step"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex min-w-[140px] flex-1 items-center gap-2.5">
            <input
              type="range"
              min={0}
              max={Math.max(0, totalSteps - 1)}
              value={currentStepIdx}
              onChange={(e) => onSeek(Number(e.target.value))}
              aria-label="Step timeline"
              className="h-1.5 flex-1 cursor-pointer accent-blue-600"
            />
            <span className="whitespace-nowrap font-mono text-xs text-slate-600 dark:text-slate-300">
              {currentStepIdx + 1} / {Math.max(1, totalSteps)}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <select
              value={speed}
              onChange={(e) => onSpeedChange(Number(e.target.value))}
              aria-label="Playback speed"
              className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
            >
              <option value={0.5}>0.5x</option>
              <option value={1}>1.0x</option>
              <option value={1.5}>1.5x</option>
              <option value={2}>2.0x</option>
            </select>
            <button
              type="button"
              onClick={() => {
                const next = !soundEnabled;
                unlockAudio();
                setSoundEnabled(next);
                if (next) playTogglePop();
              }}
              aria-pressed={soundEnabled}
              title={soundEnabled ? 'Mute step pop sounds' : 'Enable step pop sounds'}
              className={`flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium transition ${
                soundEnabled
                  ? 'border-emerald-500/60 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300'
                  : 'border-slate-200 bg-white text-slate-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-400'
              }`}
            >
              {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">Pop</span>
            </button>
            {speechOk && (
              <button
                type="button"
                onClick={() => {
                  unlockAudio();
                  setVoiceEnabled(!voiceEnabled);
                }}
                aria-pressed={voiceEnabled}
                title={voiceEnabled ? 'Turn off spoken step narration' : 'Turn on spoken step narration'}
                className={`flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium transition ${
                  voiceEnabled
                    ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300'
                    : 'border-slate-200 bg-white text-slate-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300'
                }`}
              >
                <Speech className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Voice</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowInputs((v) => !v)}
              className={`flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium ${
                showInputs
                  ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300'
                  : 'border-slate-200 bg-white text-slate-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-300'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Inputs
            </button>
          </div>
        </div>

        {/* Interactive Inputs */}
        {showInputs && (
          <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-2.5 text-xs dark:border-zinc-800">
            {(topic.visualizerKind === 'array' ||
              topic.visualizerKind === 'sorting' ||
              topic.visualizerKind === 'searching' ||
              topic.visualizerKind === 'linked-list') && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-slate-500 dark:text-slate-400">Values:</span>
                <input
                  value={arrayText}
                  onChange={(e) => setArrayText(e.target.value)}
                  className="w-40 rounded border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-xs text-slate-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={() => {
                    const parsed = parseNumbers(arrayText);
                    if (parsed.length >= 2) setInputs((p) => ({ ...p, arrayValues: parsed }));
                  }}
                  className="rounded border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
                >
                  Apply
                </button>
              </div>
            )}

            {(topic.visualizerPreset === 'insertion' ||
              topic.visualizerPreset === 'deletion' ||
              topic.visualizerPreset === 'singly-insert' ||
              topic.visualizerPreset === 'singly-delete') && (
              <div className="flex items-center gap-2">
                <label className="text-slate-500 dark:text-slate-400">
                  Pos:
                  <input
                    type="number"
                    min={0}
                    max={7}
                    value={inputs.insertPos}
                    onChange={(e) => setInputs((p) => ({ ...p, insertPos: Number(e.target.value) }))}
                    className="ml-1 w-14 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-slate-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-100"
                  />
                </label>
                {(topic.visualizerPreset === 'insertion' || topic.visualizerPreset === 'singly-insert') && (
                  <label className="text-slate-500 dark:text-slate-400">
                    Val:
                    <input
                      type="number"
                      value={inputs.insertVal}
                      onChange={(e) => setInputs((p) => ({ ...p, insertVal: Number(e.target.value) }))}
                      className="ml-1 w-16 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-slate-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-100"
                    />
                  </label>
                )}
              </div>
            )}

            {topic.visualizerKind === 'searching' && (
              <div className="flex flex-wrap items-center gap-2">
                <label className="text-slate-500 dark:text-slate-400">
                  Target:
                  <input
                    type="number"
                    value={inputs.searchTarget}
                    onChange={(e) => setInputs((p) => ({ ...p, searchTarget: Number(e.target.value) }))}
                    className="ml-1 w-16 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-slate-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-100"
                  />
                </label>
                {topic.visualizerPreset !== 'linear' && (
                  <label className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                    <input
                      type="checkbox"
                      checked={inputs.compareLinear}
                      onChange={(e) => setInputs((p) => ({ ...p, compareLinear: e.target.checked }))}
                    />
                    Compare Linear vs Binary
                  </label>
                )}
              </div>
            )}

            {topic.visualizerPreset === 'header-circular' && (
              <button
                type="button"
                onClick={() => setInputs((p) => ({ ...p, linkedListCircular: !p.linkedListCircular }))}
                className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 font-medium text-slate-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
              >
                {inputs.linkedListCircular ? 'Circular Header' : 'Grounded Header'}
              </button>
            )}

            {topic.visualizerPreset === 'doubly' && (
              <div className="flex gap-1">
                {(['forward', 'backward', 'insert'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setInputs((p) => ({ ...p, doublyMode: m }))}
                    className={`rounded px-2.5 py-1 capitalize ${
                      inputs.doublyMode === m
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                        : 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-slate-300'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            )}

            {topic.visualizerKind === 'stack' && (
              <div className="flex flex-wrap items-center gap-1.5">
                {topic.id === 'stack-intro-representation' &&
                  (['array', 'linked-list'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setInputs((p) => ({ ...p, stackRep: r }))}
                      className={`rounded px-2.5 py-1 ${
                        inputs.stackRep === r
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                          : 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-slate-300'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                <button
                  type="button"
                  onClick={() =>
                    setInputs((p) => ({
                      ...p,
                      stackOps: [...p.stackOps, { type: 'push', value: Math.floor(Math.random() * 80) + 10 }],
                    }))
                  }
                  className="rounded border border-emerald-300 bg-emerald-50 px-2.5 py-1 font-medium text-emerald-700 dark:border-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                >
                  + Push
                </button>
                <button
                  type="button"
                  onClick={() => setInputs((p) => ({ ...p, stackOps: [...p.stackOps, { type: 'pop' }] }))}
                  className="rounded border border-rose-300 bg-rose-50 px-2.5 py-1 font-medium text-rose-700 dark:border-rose-700 dark:bg-rose-500/15 dark:text-rose-300"
                >
                  − Pop
                </button>
              </div>
            )}

            {topic.visualizerKind === 'expression' && (
              <div className="flex flex-wrap items-center gap-2">
                {topic.visualizerPreset === 'postfix-eval' ? (
                  <>
                    <label className="text-slate-500 dark:text-slate-400">
                      {inputs.evalMode === 'prefix-eval' ? 'Prefix:' : 'Postfix:'}
                      <input
                        value={inputs.postfixInput}
                        onChange={(e) => setInputs((p) => ({ ...p, postfixInput: e.target.value }))}
                        className="ml-2 w-44 rounded border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-slate-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-100"
                      />
                    </label>
                    {(['postfix-eval', 'prefix-eval'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() =>
                          setInputs((p) => ({
                            ...p,
                            evalMode: m,
                            postfixInput: m === 'prefix-eval' ? '- + 5 * 3 2 4' : '5 3 2 * + 4 -',
                          }))
                        }
                        className={`rounded px-2.5 py-1 ${
                          inputs.evalMode === m
                            ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                            : 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-slate-300'
                        }`}
                      >
                        {m === 'postfix-eval' ? 'Postfix' : 'Prefix'}
                      </button>
                    ))}
                  </>
                ) : (
                  <>
                    <label className="text-slate-500 dark:text-slate-400">
                      Infix:
                      <input
                        value={inputs.expressionInput}
                        onChange={(e) => setInputs((p) => ({ ...p, expressionInput: e.target.value }))}
                        className="ml-2 w-36 rounded border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-slate-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-100"
                      />
                    </label>
                    {(['infix-to-postfix', 'infix-to-prefix'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setInputs((p) => ({ ...p, expressionMode: m }))}
                        className={`rounded px-2.5 py-1 ${
                          inputs.expressionMode === m
                            ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                            : 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-slate-300'
                        }`}
                      >
                        {m === 'infix-to-postfix' ? 'Postfix' : 'Prefix'}
                      </button>
                    ))}
                  </>
                )}
              </div>
            )}

            {topic.visualizerKind === 'queue' && (
              <div className="flex flex-wrap items-center gap-1.5">
                {topic.id === 'queue-intro-representation' &&
                  (['circular-array', 'linked-list'] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setInputs((p) => ({ ...p, queueVariant: v }))}
                      className={`rounded px-2.5 py-1 ${
                        inputs.queueVariant === v
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                          : 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-slate-300'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                <button
                  type="button"
                  onClick={() =>
                    setInputs((p) => ({
                      ...p,
                      queueOps: [
                        ...p.queueOps,
                        {
                          type: 'enqueue',
                          value: Math.floor(Math.random() * 80) + 10,
                          priority: Math.floor(Math.random() * 9) + 1,
                        },
                      ],
                    }))
                  }
                  className="rounded border border-emerald-300 bg-emerald-50 px-2.5 py-1 font-medium text-emerald-700 dark:border-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                >
                  + Enqueue
                </button>
                <button
                  type="button"
                  onClick={() => setInputs((p) => ({ ...p, queueOps: [...p.queueOps, { type: 'dequeue' }] }))}
                  className="rounded border border-rose-300 bg-rose-50 px-2.5 py-1 font-medium text-rose-700 dark:border-rose-700 dark:bg-rose-500/15 dark:text-rose-300"
                >
                  − Dequeue
                </button>
                {topic.visualizerPreset === 'deque' && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setInputs((p) => ({
                          ...p,
                          queueOps: [...p.queueOps, { type: 'pushFront', value: Math.floor(Math.random() * 50) + 10 }],
                        }))
                      }
                      className="rounded border border-blue-300 bg-blue-50 px-2.5 py-1 text-blue-700 dark:border-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
                    >
                      + Front
                    </button>
                    <button
                      type="button"
                      onClick={() => setInputs((p) => ({ ...p, queueOps: [...p.queueOps, { type: 'popBack' }] }))}
                      className="rounded border border-amber-300 bg-amber-50 px-2.5 py-1 text-amber-700 dark:border-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                    >
                      − Back
                    </button>
                  </>
                )}
              </div>
            )}

            {topic.visualizerKind === 'recursion' && (
              <div className="flex items-center gap-2">
                {(['factorial', 'fibonacci'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setInputs((p) => ({ ...p, recursionMode: m }))}
                    className={`rounded px-2.5 py-1 capitalize ${
                      inputs.recursionMode === m
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                        : 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-slate-300'
                    }`}
                  >
                    {m}
                  </button>
                ))}
                <label className="text-slate-500 dark:text-slate-400">
                  n:
                  <input
                    type="number"
                    min={1}
                    max={inputs.recursionMode === 'factorial' ? 6 : 4}
                    value={inputs.recursionN}
                    onChange={(e) => setInputs((p) => ({ ...p, recursionN: Number(e.target.value) }))}
                    className="ml-1 w-14 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-slate-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-100"
                  />
                </label>
              </div>
            )}

            {topic.visualizerKind === 'hanoi' && (
              <label className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                Disks ({inputs.hanoiDisks}):
                <input
                  type="range"
                  min={2}
                  max={5}
                  value={inputs.hanoiDisks}
                  onChange={(e) => setInputs((p) => ({ ...p, hanoiDisks: Number(e.target.value) }))}
                  className="accent-blue-600"
                />
              </label>
            )}

            {topic.visualizerKind === 'tree' && (
              <div className="flex flex-wrap items-center gap-1.5">
                {topic.visualizerPreset === 'types' &&
                  (['binary', 'complete', 'extended'] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setInputs((p) => ({ ...p, treeVariant: v }))}
                      className={`rounded px-2.5 py-1 capitalize ${
                        inputs.treeVariant === v
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                          : 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-slate-300'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                {topic.visualizerPreset === 'traversal' &&
                  (['inorder', 'preorder', 'postorder'] as const).map((o) => (
                    <button
                      key={o}
                      type="button"
                      onClick={() => setInputs((p) => ({ ...p, traversalOrder: o }))}
                      className={`rounded px-2.5 py-1 capitalize ${
                        inputs.traversalOrder === o
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                          : 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-slate-300'
                      }`}
                    >
                      {o}
                    </button>
                  ))}
                {topic.visualizerPreset?.startsWith('bst-') && (
                  <label className="text-slate-500 dark:text-slate-400">
                    Key:
                    <input
                      type="number"
                      value={inputs.bstKey}
                      onChange={(e) => setInputs((p) => ({ ...p, bstKey: Number(e.target.value) }))}
                      className="ml-1 w-16 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-slate-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-100"
                    />
                  </label>
                )}
              </div>
            )}

            {topic.visualizerKind === 'heap' && (
              <div className="flex flex-wrap items-center gap-2">
                {(['max', 'min'] as const).map((ht) => (
                  <button
                    key={ht}
                    type="button"
                    onClick={() => setInputs((p) => ({ ...p, heapType: ht }))}
                    className={`rounded px-2.5 py-1 uppercase ${
                      inputs.heapType === ht
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                        : 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-slate-300'
                    }`}
                  >
                    {ht} Heap
                  </button>
                ))}
                {topic.visualizerPreset === 'insert' && (
                  <label className="text-slate-500 dark:text-slate-400">
                    Insert Val:
                    <input
                      type="number"
                      value={inputs.heapInsertVal}
                      onChange={(e) => setInputs((p) => ({ ...p, heapInsertVal: Number(e.target.value) }))}
                      className="ml-1 w-16 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-slate-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-100"
                    />
                  </label>
                )}
              </div>
            )}

            {topic.visualizerKind === 'hashing' && (
              <div className="flex flex-wrap items-center gap-1.5">
                {(['chaining', 'linear', 'quadratic', 'double'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setInputs((p) => ({ ...p, hashStrategy: s }))}
                    className={`rounded px-2.5 py-1 capitalize ${
                      inputs.hashStrategy === s
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                        : 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-slate-300'
                    }`}
                  >
                    {s}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    setInputs((p) => ({
                      ...p,
                      hashKeys: [...p.hashKeys.slice(0, 7), Math.floor(Math.random() * 50) + 5],
                    }))
                  }
                  className="rounded border border-blue-300 bg-blue-50 px-2.5 py-1 text-blue-700 dark:border-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
                >
                  + Insert Key
                </button>
              </div>
            )}

            {topic.visualizerKind === 'graph' && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setInputs((p) => ({
                      ...p,
                      graph: { ...p.graph, directed: !p.graph.directed },
                    }))
                  }
                  className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
                >
                  {inputs.graph.directed ? 'Directed' : 'Undirected'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setInputs((p) => ({
                      ...p,
                      graph: p.graph === NEGATIVE_WEIGHT_GRAPH ? DEFAULT_GRAPH : NEGATIVE_WEIGHT_GRAPH,
                    }))
                  }
                  className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-200"
                >
                  {inputs.graph === NEGATIVE_WEIGHT_GRAPH ? 'Standard Graph' : 'Negative-Edge Graph'}
                </button>
                <div className="flex items-center gap-1">
                  <input
                    value={newNodeName}
                    onChange={(e) => setNewNodeName(e.target.value.toUpperCase().slice(0, 2))}
                    className="w-9 rounded border border-slate-200 bg-slate-50 px-1 py-1 text-center dark:border-zinc-700 dark:bg-zinc-900"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newNodeName || inputs.graph.vertices.some((v) => v.id === newNodeName)) return;
                      const angle = inputs.graph.vertices.length * 1.1;
                      setInputs((p) => ({
                        ...p,
                        graph: {
                          ...p.graph,
                          vertices: [
                            ...p.graph.vertices,
                            {
                              id: newNodeName,
                              label: newNodeName,
                              x: Number((Math.cos(angle) * 3.4).toFixed(2)),
                              y: Number((Math.sin(angle) * 2.1).toFixed(2)),
                              z: 0,
                            },
                          ],
                        },
                      }));
                    }}
                    className="rounded border border-emerald-300 bg-emerald-50 px-2 py-1 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                  >
                    + Node
                  </button>
                </div>
                <div className="flex items-center gap-1">
                  <input
                    value={edgeFrom}
                    onChange={(e) => setEdgeFrom(e.target.value.toUpperCase().slice(0, 2))}
                    className="w-8 rounded border border-slate-200 bg-slate-50 px-1 py-1 text-center dark:border-zinc-700 dark:bg-zinc-900"
                  />
                  <span>→</span>
                  <input
                    value={edgeTo}
                    onChange={(e) => setEdgeTo(e.target.value.toUpperCase().slice(0, 2))}
                    className="w-8 rounded border border-slate-200 bg-slate-50 px-1 py-1 text-center dark:border-zinc-700 dark:bg-zinc-900"
                  />
                  <input
                    type="number"
                    value={edgeWeight}
                    onChange={(e) => setEdgeWeight(Number(e.target.value))}
                    className="w-11 rounded border border-slate-200 bg-slate-50 px-1 py-1 text-center dark:border-zinc-700 dark:bg-zinc-900"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        edgeFrom &&
                        edgeTo &&
                        edgeFrom !== edgeTo &&
                        inputs.graph.vertices.some((v) => v.id === edgeFrom) &&
                        inputs.graph.vertices.some((v) => v.id === edgeTo)
                      ) {
                        setInputs((p) => ({
                          ...p,
                          graph: {
                            ...p.graph,
                            edges: [
                              ...p.graph.edges,
                              { id: `ce-${Date.now()}`, from: edgeFrom, to: edgeTo, weight: edgeWeight },
                            ],
                          },
                        }));
                      }
                    }}
                    className="rounded border border-blue-300 bg-blue-50 px-2 py-1 text-blue-700 dark:border-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
                  >
                    + Edge
                  </button>
                </div>
              </div>
            )}

            {topic.visualizerKind === 'complexity' && (
              <label className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                n = {inputs.complexityN}
                <input
                  type="range"
                  min={4}
                  max={64}
                  step={4}
                  value={inputs.complexityN}
                  onChange={(e) => setInputs((p) => ({ ...p, complexityN: Number(e.target.value) }))}
                  className="accent-blue-600"
                />
              </label>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
