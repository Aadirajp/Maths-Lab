import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';
import type { QuizQuestion } from '../types/maths';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
];

export const QUESTION_BY_ID: Record<string, QuizQuestion> = Object.fromEntries(
  QUIZ_QUESTIONS.map((q) => [q.id, q]),
);

export function getQuestionsByLab(labId: string): QuizQuestion[] {
  return QUIZ_QUESTIONS.filter((q) => q.labId === labId);
}
