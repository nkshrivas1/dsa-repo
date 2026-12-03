import { UnitId } from './syllabus';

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
