import {
  DryRunStep,
  KnowledgeCheckItem,
  PracticePrompt,
  TopicDefinition,
  VisualizerKind,
} from '../../../types/syllabus';

export interface OopTopicInput {
  id: string;
  moduleNumber: number;
  title: string;
  shortTitle: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedMinutes: number;
  visualizerKind?: VisualizerKind;
  visualizerPreset?: string;
  subtopics: string[];
  learningObjectives: string[];
  prerequisites?: string[];
  relatedTopicIds?: string[];
  whatIsIt: string;
  definition: string;
  whyNeedIt: string;
  detailedExplanation: string[];
  syntax: string;
  workingPrinciple: string[];
  realWorldAnalogy: string;
  diagramNote: string;
  algorithmSteps: string[];
  cppCode: string;
  cppInputOutput: { input: string; output: string };
  codeExplanations: { statement: string; detail: string }[];
  dryRun: {
    sampleInput: string;
    steps: DryRunStep[];
    finalOutput: string;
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
  interviewQuestions: { question: string; answer: string }[];
  mcq: KnowledgeCheckItem[];
  practicePrompts: PracticePrompt[];
  revisionNotes: string[];
}

export function makeOopTopic(spec: OopTopicInput): TopicDefinition {
  const unitId = `oops-module-${spec.moduleNumber}`;
  return {
    id: spec.id,
    subjectId: 'oops',
    unitId,
    unitNumber: spec.moduleNumber,
    displayLabel: `Module ${spec.moduleNumber}`,
    title: spec.title,
    shortTitle: spec.shortTitle,
    subtopics: spec.subtopics,
    learningObjectives: spec.learningObjectives,
    prerequisites: spec.prerequisites ?? [],
    relatedTopicIds: spec.relatedTopicIds ?? [],
    visualizerKind: spec.visualizerKind ?? 'oop',
    visualizerPreset: spec.visualizerPreset ?? spec.id,
    estimatedMinutes: spec.estimatedMinutes,
    difficulty: spec.difficulty,
    content: {
      whatIsIt: spec.whatIsIt,
      definition: spec.definition,
      whyNeedIt: spec.whyNeedIt,
      realWorldAnalogy: spec.realWorldAnalogy,
      howItWorks: spec.workingPrinciple,
      detailedExplanation: spec.detailedExplanation,
      syntax: spec.syntax,
      diagramNote: spec.diagramNote,
      algorithmSteps: spec.algorithmSteps,
      cppCode: spec.cppCode.trim(),
      cppInputOutput: spec.cppInputOutput,
      codeExplanations: spec.codeExplanations,
      dryRun: spec.dryRun,
      timeComplexity: spec.timeComplexity,
      spaceComplexity: spec.spaceComplexity,
      commonMistakes: spec.commonMistakes,
      importantObservations: spec.interviewQuestions.map((iq) => `${iq.question} — ${iq.answer}`),
      interviewQuestions: spec.interviewQuestions,
      practiceQuestions: spec.practicePrompts,
      knowledgeCheck: spec.mcq,
      revisionNotes: spec.revisionNotes,
    },
  };
}
