import { useCallback, useEffect, useRef, useState } from 'react';
import { AnyVizState, VisualizationStep } from '../types/visualization';
import { useAppStore } from '../store/useAppStore';
import {
  playStepSound,
  speakStepNarration,
  stopNarration,
  unlockAudio,
} from '../utils/vizAudio';

export function useStepPlayer(steps: VisualizationStep<AnyVizState>[], resetKey: string) {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1); // 0.5x to 2.0x

  const soundEnabled = useAppStore((s) => s.soundEnabled);
  const voiceEnabled = useAppStore((s) => s.voiceEnabled);

  const prevResetKeyRef = useRef(resetKey);
  const prevStepIdxRef = useRef(0);
  const prevVoiceRef = useRef(voiceEnabled);

  // Stop speech and reset step on topic change
  useEffect(() => {
    prevResetKeyRef.current = resetKey;
    prevStepIdxRef.current = 0;
    setCurrentStepIdx(0);
    setIsPlaying(false);
    stopNarration();
    return () => {
      stopNarration();
    };
  }, [resetKey]);

  useEffect(() => {
    if (currentStepIdx >= steps.length) {
      setCurrentStepIdx(Math.max(0, steps.length - 1));
    }
  }, [steps.length, currentStepIdx]);

  // Cancel narration cleanly when voice is turned off; speak current step when toggled on
  useEffect(() => {
    const justEnabled = !prevVoiceRef.current && voiceEnabled;
    prevVoiceRef.current = voiceEnabled;
    if (!voiceEnabled) {
      stopNarration();
    } else if (justEnabled && !isPlaying) {
      const step = steps[currentStepIdx];
      speakStepNarration(step, speed);
    }
  }, [voiceEnabled, currentStepIdx, steps, speed, isPlaying]);

  // Pop sound on step transition + manual voice narration when paused
  useEffect(() => {
    if (prevResetKeyRef.current !== resetKey) return;
    const prevIdx = prevStepIdxRef.current;
    prevStepIdxRef.current = currentStepIdx;
    if (prevIdx === currentStepIdx) return;

    const step = steps[currentStepIdx];
    if (soundEnabled) {
      playStepSound(step);
    }
    if (voiceEnabled && !isPlaying) {
      speakStepNarration(step, speed);
    }
  }, [currentStepIdx, resetKey, steps, soundEnabled, voiceEnabled, isPlaying, speed]);

  // Auto-advance playback (syncs cleanly with voice narration when Voice is ON)
  useEffect(() => {
    if (!isPlaying || steps.length <= 1) return;

    const currentStep = steps[currentStepIdx];
    const isLast = currentStepIdx >= steps.length - 1;

    if (voiceEnabled) {
      let cancelled = false;
      let nextTimer: number | null = null;
      let fallbackTimer: number | null = null;

      const scheduleAdvance = () => {
        if (cancelled) return;
        if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
        if (isLast) {
          setIsPlaying(false);
          return;
        }
        nextTimer = window.setTimeout(() => {
          if (!cancelled) {
            setCurrentStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
          }
        }, 280);
      };

      // Safety fallback in case SpeechSynthesis fails to fire onend
      const estWords = (currentStep?.explanation?.split(/\s+/).length ?? 6) + 3;
      const maxWaitMs = Math.max(2200, Math.round((estWords * 480) / speed) + 1500);
      fallbackTimer = window.setTimeout(scheduleAdvance, maxWaitMs);

      speakStepNarration(currentStep, speed, scheduleAdvance);

      return () => {
        cancelled = true;
        if (nextTimer !== null) window.clearTimeout(nextTimer);
        if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
        stopNarration();
      };
    }

    if (isLast) {
      setIsPlaying(false);
      return;
    }

    const intervalMs = Math.max(280, Math.round(1150 / speed));
    const timer = window.setTimeout(() => {
      setCurrentStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, intervalMs);
    return () => window.clearTimeout(timer);
  }, [isPlaying, currentStepIdx, steps, speed, voiceEnabled]);

  const play = useCallback(() => {
    unlockAudio();
    const restarting = currentStepIdx >= steps.length - 1;
    if (restarting) {
      setCurrentStepIdx(0);
    } else if (soundEnabled) {
      playStepSound(steps[currentStepIdx]);
    }
    setIsPlaying(true);
  }, [currentStepIdx, steps, soundEnabled]);

  const pause = useCallback(() => {
    stopNarration();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) pause();
    else play();
  }, [isPlaying, pause, play]);

  const reset = useCallback(() => {
    unlockAudio();
    stopNarration();
    setIsPlaying(false);
    setCurrentStepIdx(0);
  }, []);

  const next = useCallback(() => {
    unlockAudio();
    stopNarration();
    setIsPlaying(false);
    setCurrentStepIdx((prev) => Math.min(prev + 1, Math.max(0, steps.length - 1)));
  }, [steps.length]);

  const prev = useCallback(() => {
    unlockAudio();
    stopNarration();
    setIsPlaying(false);
    setCurrentStepIdx((prev) => Math.max(prev - 1, 0));
  }, []);

  const goTo = useCallback(
    (idx: number) => {
      unlockAudio();
      stopNarration();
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
