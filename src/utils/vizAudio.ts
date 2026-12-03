import { AnyVizState, ElementHighlight, VisualizationStep } from '../types/visualization';

type SoundCue = 'step' | 'compare' | 'swap' | 'insert' | 'delete' | 'found';

const PENTATONIC_HZ = [329.63, 369.99, 415.3, 493.88, 554.37, 659.25, 739.99, 830.61];

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctx();
  }
  return sharedAudioCtx;
}

/**
 * Resumes the shared AudioContext on a user gesture so browser autoplay policies allow sound.
 */
export function unlockAudio(): void {
  try {
    const ctx = getAudioContext();
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume();
    }
  } catch {
    // Ignore audio context restrictions
  }
}

function scheduleBubblePop(
  ctx: AudioContext,
  startTime: number,
  startHz: number,
  endHz: number,
  durationSec: number,
  peakGain: number
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';

  osc.frequency.setValueAtTime(Math.max(80, startHz), startTime);
  osc.frequency.exponentialRampToValueAtTime(Math.max(80, endHz), startTime + durationSec);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + durationSec + 0.015);
}

function extractHighlightsAndNoteIndex(state: AnyVizState, stepIndex: number): {
  highlights: ElementHighlight[];
  warning: boolean;
  noteIndex: number;
} {
  let highlights: ElementHighlight[] = [];
  let warning = false;
  let noteIndex = stepIndex % PENTATONIC_HZ.length;

  switch (state.kind) {
    case 'array':
      highlights = state.items.map((item) => item.highlight);
      break;
    case 'sorting': {
      highlights = Object.values(state.highlights);
      const activeIdx = Object.keys(state.highlights).map(Number).find((n) => !Number.isNaN(n));
      if (activeIdx !== undefined && state.values[activeIdx] !== undefined) {
        const min = Math.min(...state.values);
        const max = Math.max(...state.values);
        const norm = max > min ? (state.values[activeIdx] - min) / (max - min) : 0.5;
        noteIndex = Math.min(PENTATONIC_HZ.length - 1, Math.floor(norm * PENTATONIC_HZ.length));
      }
      break;
    }
    case 'searching':
      highlights = Object.values(state.highlights);
      break;
    case 'linked-list':
      highlights = state.nodes.map((node) => node.highlight);
      break;
    case 'stack':
      highlights = state.items.map((item) => item.highlight);
      warning = Boolean(state.overflow || state.underflow);
      noteIndex = Math.min(PENTATONIC_HZ.length - 1, Math.max(0, state.items.length - 1));
      break;
    case 'queue':
      highlights = state.items.map((item) => item.highlight);
      noteIndex = Math.min(PENTATONIC_HZ.length - 1, Math.max(0, state.items.length - 1));
      break;
    case 'recursion':
      highlights = state.treeNodes.map((node) => node.highlight);
      break;
    case 'hanoi':
      highlights = state.movingDisk !== undefined ? ['swap'] : ['active'];
      if (state.movingDisk) {
        noteIndex = (state.movingDisk - 1) % PENTATONIC_HZ.length;
      }
      break;
    case 'tree':
      highlights = state.nodes.map((node) => node.highlight);
      break;
    case 'heap':
      highlights = Object.values(state.highlights);
      if (state.swapPair) highlights.push('swap');
      break;
    case 'hashing':
      highlights = state.buckets.flatMap((b) => [
        b.highlight,
        ...b.chain.map((c) => c.highlight),
      ]);
      break;
    case 'graph':
      highlights = [
        ...state.vertices.map((v) => v.highlight),
        ...state.edges.map((e) => e.highlight),
      ];
      noteIndex = Math.min(PENTATONIC_HZ.length - 1, state.visited.length % PENTATONIC_HZ.length);
      break;
    case 'oop':
      highlights = [
        ...state.boxes.map((b) => b.highlight),
        ...state.links.map((l) => l.highlight ?? 'default'),
      ];
      break;
    case 'dp':
      highlights = state.cells.map((c) => c.highlight);
      break;
    default:
      highlights = ['active'];
  }

  return { highlights, warning, noteIndex };
}

function inferStepCue(step: VisualizationStep<AnyVizState>): { cue: SoundCue; freq: number } {
  const { highlights, warning, noteIndex } = extractHighlightsAndNoteIndex(
    step.state,
    step.stepIndex
  );
  const titleLower = step.title.toLowerCase();
  const baseHz = PENTATONIC_HZ[noteIndex] ?? 440;

  if (warning || highlights.includes('deleted') || /\b(delete|remove|pop|dequeue|underflow|overflow)\b/.test(titleLower)) {
    return { cue: 'delete', freq: baseHz };
  }
  if (highlights.includes('found') || /\b(found|complete|completed|sorted)\b/.test(titleLower)) {
    return { cue: 'found', freq: baseHz };
  }
  if (highlights.includes('swap') || /\b(swap|move disk|heapify|exchange)\b/.test(titleLower)) {
    return { cue: 'swap', freq: baseHz };
  }
  if (highlights.includes('new') || /\b(insert|push|enqueue|create|add)\b/.test(titleLower)) {
    return { cue: 'insert', freq: baseHz };
  }
  if (highlights.includes('compare') || highlights.includes('pivot') || /\b(compare|check|pivot)\b/.test(titleLower)) {
    return { cue: 'compare', freq: baseHz };
  }
  return { cue: 'step', freq: baseHz };
}

/**
 * Plays a gentle synthesized bubble-pop sound matched to the step's algorithmic action.
 */
export function playStepSound(step: VisualizationStep<AnyVizState> | undefined): void {
  if (!step) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    if (ctx.state !== 'running') return;

    const now = ctx.currentTime + 0.005;
    const { cue, freq } = inferStepCue(step);

    switch (cue) {
      case 'swap':
        scheduleBubblePop(ctx, now, freq * 0.72, freq * 1.38, 0.065, 0.085);
        scheduleBubblePop(ctx, now + 0.055, freq * 0.9, freq * 1.68, 0.07, 0.085);
        break;
      case 'found':
        scheduleBubblePop(ctx, now, 523.25 * 0.85, 523.25 * 1.15, 0.08, 0.085);
        scheduleBubblePop(ctx, now + 0.065, 659.25 * 0.9, 783.99 * 1.1, 0.11, 0.095);
        break;
      case 'insert':
        scheduleBubblePop(ctx, now, freq * 0.65, freq * 1.5, 0.075, 0.09);
        break;
      case 'delete':
        scheduleBubblePop(ctx, now, freq * 1.25, freq * 0.58, 0.08, 0.085);
        break;
      case 'compare':
        scheduleBubblePop(ctx, now, freq * 0.95, freq * 1.32, 0.045, 0.055);
        break;
      default:
        scheduleBubblePop(ctx, now, freq * 0.78, freq * 1.26, 0.06, 0.07);
        break;
    }
  } catch {
    // Ignore audio errors silently
  }
}

export function playTogglePop(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume().then(() => {
        if (ctx.state === 'running') {
          scheduleBubblePop(ctx, ctx.currentTime + 0.005, 420, 760, 0.065, 0.08);
        }
      });
      return;
    }
    scheduleBubblePop(ctx, ctx.currentTime + 0.005, 420, 760, 0.065, 0.08);
  } catch {
    // Ignore audio errors silently
  }
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

export function stopNarration(): void {
  try {
    if (isSpeechSupported()) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // Ignore speech synthesis errors
  }
}

function sanitizeForSpeech(raw: string): string {
  return raw
    .replace(/->|→/g, ' to ')
    .replace(/<=|≤/g, ' less than or equal to ')
    .replace(/>=|≥/g, ' greater than or equal to ')
    .replace(/!=/g, ' not equal to ')
    .replace(/==/g, ' equals ')
    .replace(/\bO\(([^)]+)\)/g, 'big O of $1')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Speaks the current step narration cleanly using Web Speech API and invokes onDone when finished.
 */
export function speakStepNarration(
  step: VisualizationStep<AnyVizState> | undefined,
  speed = 1,
  onDone?: () => void
): void {
  if (!step || !isSpeechSupported()) {
    onDone?.();
    return;
  }

  try {
    const synth = window.speechSynthesis;
    synth.cancel();

    const text = sanitizeForSpeech(
      step.explanation ? `${step.title}. ${step.explanation}` : step.title
    );
    if (!text) {
      onDone?.();
      return;
    }

    const utter = new SpeechSynthesisUtterance(text);
    const voices = synth.getVoices();
    const preferredVoice =
      voices.find((v) => v.lang.startsWith('en') && /natural|samantha|google/i.test(v.name)) ||
      voices.find((v) => v.lang.startsWith('en'));
    if (preferredVoice) utter.voice = preferredVoice;

    utter.lang = 'en-US';
    utter.rate = Math.min(1.45, Math.max(0.85, 0.98 * speed));
    utter.pitch = 1.02;
    utter.volume = 0.92;

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      onDone?.();
    };

    utter.onend = finish;
    utter.onerror = finish;
    synth.speak(utter);
  } catch {
    onDone?.();
  }
}
