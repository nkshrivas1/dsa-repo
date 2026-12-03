import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ProblemStatus, TopicProgressStatus, UnitId } from '../types/syllabus';

export type ThemeMode = 'light' | 'dark';
export type RenderQuality = 'high' | 'balanced' | 'low';

interface AppState {
  theme: ThemeMode;
  renderQuality: RenderQuality;
  completedTopicIds: string[];
  topicStages: Record<string, TopicProgressStatus>;
  problemStatuses: Record<string, ProblemStatus>;
  recentTopicIds: string[];
  currentTopicId: string;
  sidebarOpen: boolean;
  expandedUnits: Record<UnitId, boolean>;
  searchQuery: string;
  lowPowerMode: boolean;
  reducedMotion: boolean;
  soundEnabled: boolean;
  voiceEnabled: boolean;
  quizScores: Record<string, { score: number; total: number; completedAt: string }>;
  checkedKnowledgeIds: string[];

  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setRenderQuality: (q: RenderQuality) => void;
  markTopicCompleted: (topicId: string) => void;
  toggleTopicCompleted: (topicId: string) => void;
  setTopicStage: (topicId: string, stage: TopicProgressStatus) => void;
  setProblemStatus: (problemId: string, status: ProblemStatus) => void;
  visitTopic: (topicId: string) => void;
  setSidebarOpen: (open: boolean) => void;
  toggleUnitExpanded: (unitId: UnitId) => void;
  setSearchQuery: (q: string) => void;
  setLowPowerMode: (v: boolean) => void;
  setReducedMotion: (v: boolean) => void;
  setSoundEnabled: (v: boolean) => void;
  setVoiceEnabled: (v: boolean) => void;
  recordQuizScore: (quizId: string, score: number, total: number) => void;
  markKnowledgeChecked: (itemId: string, topicId?: string) => void;
}

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'light',
      renderQuality: 'balanced',
      completedTopicIds: [],
      topicStages: {},
      problemStatuses: {},
      recentTopicIds: ['singly-linked-list-insertion', 'linear-arrays-memory', 'bubble-sort'],
      currentTopicId: 'singly-linked-list-insertion',
      sidebarOpen: true,
      expandedUnits: {
        'unit-1': true,
        'unit-2': true,
        'unit-3': false,
        'unit-4': false,
        'unit-5': false,
        'unit-6': false,
      },
      searchQuery: '',
      lowPowerMode: false,
      reducedMotion: Boolean(prefersReducedMotion),
      soundEnabled: true,
      voiceEnabled: false,
      quizScores: {},
      checkedKnowledgeIds: [],

      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setRenderQuality: (renderQuality) => set({ renderQuality }),

      markTopicCompleted: (topicId) =>
        set((state) => ({
          completedTopicIds: state.completedTopicIds.includes(topicId)
            ? state.completedTopicIds
            : [...state.completedTopicIds, topicId],
          topicStages: { ...state.topicStages, [topicId]: 'completed' },
        })),

      toggleTopicCompleted: (topicId) =>
        set((state) => {
          const isDone = state.completedTopicIds.includes(topicId);
          return {
            completedTopicIds: isDone
              ? state.completedTopicIds.filter((id) => id !== topicId)
              : [...state.completedTopicIds, topicId],
            topicStages: {
              ...state.topicStages,
              [topicId]: isDone ? 'practice' : 'completed',
            },
          };
        }),

      setTopicStage: (topicId, stage) =>
        set((state) => {
          const nextCompleted =
            stage === 'completed'
              ? state.completedTopicIds.includes(topicId)
                ? state.completedTopicIds
                : [...state.completedTopicIds, topicId]
              : state.completedTopicIds.filter((id) => id !== topicId);
          return {
            completedTopicIds: nextCompleted,
            topicStages: { ...state.topicStages, [topicId]: stage },
          };
        }),

      setProblemStatus: (problemId, status) =>
        set((state) => ({
          problemStatuses: { ...state.problemStatuses, [problemId]: status },
        })),

      visitTopic: (topicId) =>
        set((state) => {
          const current = state.topicStages[topicId];
          const nextStage: TopicProgressStatus =
            current && current !== 'not-started' ? current : 'learning';
          return {
            currentTopicId: topicId,
            topicStages: { ...state.topicStages, [topicId]: nextStage },
            recentTopicIds: [topicId, ...state.recentTopicIds.filter((id) => id !== topicId)].slice(0, 6),
          };
        }),

      setSidebarOpen: (open) => set({ sidebarOpen: open }),

      toggleUnitExpanded: (unitId) =>
        set((state) => ({
          expandedUnits: {
            ...state.expandedUnits,
            [unitId]: !state.expandedUnits[unitId],
          },
        })),

      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setLowPowerMode: (lowPowerMode) => set({ lowPowerMode }),
      setReducedMotion: (reducedMotion) => set({ reducedMotion }),
      setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
      setVoiceEnabled: (voiceEnabled) => set({ voiceEnabled }),

      recordQuizScore: (quizId, score, total) =>
        set((state) => ({
          quizScores: {
            ...state.quizScores,
            [quizId]: { score, total, completedAt: new Date().toISOString() },
          },
        })),

      markKnowledgeChecked: (itemId, topicId) =>
        set((state) => {
          const nextChecked = state.checkedKnowledgeIds.includes(itemId)
            ? state.checkedKnowledgeIds
            : [...state.checkedKnowledgeIds, itemId];
          if (!topicId) return { checkedKnowledgeIds: nextChecked };
          const curStage = state.topicStages[topicId];
          return {
            checkedKnowledgeIds: nextChecked,
            topicStages: {
              ...state.topicStages,
              [topicId]: curStage === 'completed' ? 'completed' : 'practice',
            },
          };
        }),
    }),
    {
      name: 'dsaverse-progress-v3',
      partialize: (state) => ({
        theme: state.theme,
        renderQuality: state.renderQuality,
        completedTopicIds: state.completedTopicIds,
        topicStages: state.topicStages,
        problemStatuses: state.problemStatuses,
        recentTopicIds: state.recentTopicIds,
        currentTopicId: state.currentTopicId,
        expandedUnits: state.expandedUnits,
        lowPowerMode: state.lowPowerMode,
        soundEnabled: state.soundEnabled,
        voiceEnabled: state.voiceEnabled,
        quizScores: state.quizScores,
        checkedKnowledgeIds: state.checkedKnowledgeIds,
      }),
    }
  )
);
