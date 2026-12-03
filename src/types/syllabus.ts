export type UnitId = 'unit-1' | 'unit-2' | 'unit-3' | 'unit-4' | 'unit-5' | 'unit-6';

export type TopicProgressStatus = 'not-started' | 'learning' | 'practice' | 'completed';
export type ProblemStatus = 'not-started' | 'attempted' | 'solved' | 'needs-revision';
export type ProblemDifficulty = 'Easy' | 'Medium' | 'Hard';

export type VisualizerKind =
  | 'complexity'
  | 'array'
  | 'sorting'
  | 'searching'
  | 'linked-list'
  | 'stack'
  | 'expression'
  | 'queue'
  | 'recursion'
  | 'hanoi'
  | 'tree'
  | 'heap'
  | 'hashing'
  | 'graph';

export interface PracticePrompt {
  id: string;
  question: string;
  hint: string;
  solution: string;
}

export interface KnowledgeCheckItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DryRunStep {
  step: string;
  variables: string;
  state: string;
  note: string;
}

export interface TopicDryRun {
  sampleInput: string;
  steps: DryRunStep[];
  finalOutput: string;
}

export interface SortingMetadata {
  stability: string;
  inPlace: string;
  comparisons: string;
  swaps: string;
  comparisonNote: string;
}

export interface TopicLearningContent {
  whatIsIt: string;
  whyNeedIt: string;
  realWorldAnalogy: string;
  howItWorks: string[];
  algorithmSteps: string[];
  cppCode: string;
  cppInputOutput: {
    input: string;
    output: string;
  };
  timeComplexity: {
    best: string;
    average: string;
    worst: string;
    explanation: string;
  };
  spaceComplexity: {
    auxiliary: string;
    explanation: string;
  };
  commonMistakes: string[];
  importantObservations: string[];
  practiceQuestions: PracticePrompt[];
  knowledgeCheck: KnowledgeCheckItem[];

  // Extended GeeksforGeeks-depth educational sections
  whereUsed?: string[];
  detailedExplanation?: string[];
  pseudocode?: string;
  edgeCases?: string[];
  dryRun?: TopicDryRun;
  applications?: string[];
  sortingMeta?: SortingMetadata;
}

export interface TopicDefinition {
  id: string;
  unitId: UnitId;
  unitNumber: number;
  title: string;
  shortTitle: string;
  subtopics: string[];
  learningObjectives: string[];
  prerequisites?: string[];
  relatedTopicIds?: string[];
  visualizerKind: VisualizerKind;
  visualizerPreset: string;
  estimatedMinutes: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  content: TopicLearningContent;
}

export interface UnitDefinition {
  id: UnitId;
  number: number;
  roman: string;
  title: string;
  subtitle: string;
  accentColor: string;
  badgeClass: string;
  description: string;
  learningObjectives: string[];
  prerequisites: string[];
  estimatedHours: number;
  practicalExercises: string[];
  topicIds: string[];
}

export interface GFGResource {
  title: string;
  kind: 'Tutorial' | 'Worked Example' | 'Practice' | 'Search';
  url: string;
}

export interface LeetCodeProblem {
  id: string;
  title: string;
  difficulty: ProblemDifficulty;
  relatedConcept: string;
  relevance: string;
  url: string;
}

export interface TopicResourceEntry {
  topicId: string;
  unitId: UnitId;
  topicTitle: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  prerequisites: string[];
  relatedTopics: string[];
  gfgLinks: GFGResource[];
  leetcodeProblems: LeetCodeProblem[];
  conceptualNote?: string;
}
