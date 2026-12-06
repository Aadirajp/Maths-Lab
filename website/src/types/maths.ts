export type Difficulty = 'Easy' | 'Medium' | 'Challenging';

export type QuestionType = 'mcq' | 'numeric' | 'error-spot';

export interface FormulaEntry {
  label: string;
  expression: string;
  notes?: string;
}

export interface WorkedExample {
  id: string;
  sourceRef: string;
  title: string;
  difficulty: Difficulty;
  problem: string;
  steps: string[];
  finalAnswer: string;
}

export interface PitfallNote {
  title: string;
  sourceRef: string;
  explanation: string;
}

export interface LabSheet {
  id: string;
  order: number;
  sheetLabel: string;
  pdfHeaderTitle: string;
  title: string;
  shortTitle: string;
  topicTag: string;
  overview: string;
  coreConcepts: string[];
  keyFormulas: FormulaEntry[];
  workedExamples: WorkedExample[];
  pitfalls: PitfallNote[];
  problemCounts: {
    easy: number;
    medium: number;
    challenging: number;
  };
}

export interface QuizQuestion {
  id: string;
  labId: string;
  type: QuestionType;
  difficulty: Difficulty;
  sourceRef: string;
  prompt: string;
  options?: string[];
  /**
   * For 'mcq' and 'error-spot', exact match to one option in `options` (or index-matched label).
   * For 'numeric', canonical display answer plus accepted numeric/string equivalents.
   */
  correctAnswer: string;
  acceptedAnswers?: string[];
  numericValue?: number;
  numericTolerance?: number;
  unitLabel?: string;
  hint: string;
  solutionSteps: string[];
}

export interface LabStats {
  answered: number;
  correct: number;
  lastPracticedAt?: string;
}

export interface QuizSessionRecord {
  id: string;
  mode: 'lab' | 'mixed' | 'retry';
  labId?: string;
  total: number;
  correct: number;
  completedAt: string;
}

export interface UserProgress {
  labStats: Record<string, LabStats>;
  bookmarkedIds: string[];
  missedIds: string[];
  masteredIds: string[];
  currentStreak: number;
  bestStreak: number;
  totalAnswered: number;
  totalCorrect: number;
  history: QuizSessionRecord[];
}
