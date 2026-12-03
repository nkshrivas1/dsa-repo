import { useCallback, useEffect, useState } from 'react';
import { AnyVizState, VisualizationStep } from '../types/visualization';

export function useStepPlayer(steps: VisualizationStep<AnyVizState>[], resetKey: string) {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1); // 0.5x to 2.5x

  useEffect(() => {
    setCurrentStepIdx(0);
    setIsPlaying(false);
  }, [resetKey]);

  useEffect(() => {
    if (currentStepIdx >= steps.length) {
      setCurrentStepIdx(Math.max(0, steps.length - 1));
    }
  }, [steps.length, currentStepIdx]);

  useEffect(() => {
    if (!isPlaying || steps.length <= 1) return;
    if (currentStepIdx >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const intervalMs = Math.max(280, Math.round(1150 / speed));
    const timer = window.setTimeout(() => {
      setCurrentStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, intervalMs);
    return () => window.clearTimeout(timer);
  }, [isPlaying, currentStepIdx, steps.length, speed]);

  const play = useCallback(() => {
    if (currentStepIdx >= steps.length - 1) setCurrentStepIdx(0);
    setIsPlaying(true);
  }, [currentStepIdx, steps.length]);

  const pause = useCallback(() => setIsPlaying(false), []);
  const togglePlay = useCallback(() => {
    if (isPlaying) pause();
    else play();
  }, [isPlaying, pause, play]);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setCurrentStepIdx(0);
  }, []);

  const next = useCallback(() => {
    setIsPlaying(false);
    setCurrentStepIdx((prev) => Math.min(prev + 1, Math.max(0, steps.length - 1)));
  }, [steps.length]);

  const prev = useCallback(() => {
    setIsPlaying(false);
    setCurrentStepIdx((prev) => Math.max(prev - 1, 0));
  }, []);

  const goTo = useCallback(
    (idx: number) => {
      setIsPlaying(false);
      setCurrentStepIdx(Math.max(0, Math.min(idx, Math.max(0, steps.length - 1))));
    },
    [steps.length]
  );

  return {
    currentStepIdx,
    currentStep: steps[currentStepIdx] ?? steps[0],
    totalSteps: steps.length,
    isPlaying,
    speed,
    setSpeed,
    play,
    pause,
    togglePlay,
    reset,
    next,
    prev,
    goTo,
  };
}
