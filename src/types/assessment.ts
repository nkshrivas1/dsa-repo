import { SubjectId, UnitId } from './syllabus';

export type QuestionType =
  | 'mcq'
  | 'predict-next'
  | 'traversal-order'
  | 'output'
  | 'arrange-steps'
  | 'complexity'
  | 'coding-challenge';

export interface QuizQuestion {
  id: string;
  subjectId?: SubjectId;
  unitId: UnitId | 'final';
  topicId: string;
  type: QuestionType;
  prompt: string;
  codeSnippet?: string;
  options?: string[];
  stepsToArrange?: string[];
  correctAnswer: string;
  explanation: string;
  relatedTopicId?: string;
}

export interface DaaTopicMeta {
  code: string;
  title: string;
  unitId: string;
  relatedTopicId?: string;
}

export interface DaaUnitMeta {
  id: string;
  number: number;
  roman: string;
  title: string;
  subtitle: string;
  topics: DaaTopicMeta[];
}

export type DaaQuestionFormat = 'mcq' | 'numerical';

export interface DaaMcqQuestion {
  id: string;
  number: number;
  unitId: string;
  topicCode: string;
  topicTitle: string;
  questionFormat?: DaaQuestionFormat;
  prompt: string;
  options?: [string, string, string, string];
  correctIndex?: 0 | 1 | 2 | 3;
  numericalAnswer?: number;
  answerUnit?: string;
  explanation: string;
  relatedTopicId?: string;
}
