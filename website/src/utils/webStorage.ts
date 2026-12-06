import type { QuizQuestion } from '../types/maths';

const PROGRESS_KEY = 'nst_maths_web_progress_v1';
const GROQ_KEY_STORAGE = 'nst_maths_groq_api_key';

export interface WebLabStat {
  answered: number;
  correct: number;
}

export interface TimedHistoryItem {
  id: string;
  presetLabel: string;
  total: number;
  correct: number;
  avgSecondsPerQ: number;
  completedAt: string;
}

export interface WebProgress {
  labStats: Record<string, WebLabStat>;
  masteredIds: string[];
  missedIds: string[];
  totalAnswered: number;
  totalCorrect: number;
  history: TimedHistoryItem[];
}

export const DEFAULT_WEB_PROGRESS: WebProgress = {
  labStats: {},
  masteredIds: [],
  missedIds: [],
  totalAnswered: 0,
  totalCorrect: 0,
  history: [],
};

export function loadWebProgress(): WebProgress {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return { ...DEFAULT_WEB_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<WebProgress>;
    return {
      labStats: parsed.labStats ?? {},
      masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
      missedIds: Array.isArray(parsed.missedIds) ? parsed.missedIds : [],
      totalAnswered: typeof parsed.totalAnswered === 'number' ? parsed.totalAnswered : 0,
      totalCorrect: typeof parsed.totalCorrect === 'number' ? parsed.totalCorrect : 0,
      history: Array.isArray(parsed.history) ? parsed.history : [],
    };
  } catch {
    return { ...DEFAULT_WEB_PROGRESS };
  }
}

export function saveWebProgress(progress: WebProgress): void {
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage limits
  }
}

export function recordWebAttempts(
  prev: WebProgress,
  attempts: { question: QuizQuestion; isCorrect: boolean }[],
  sessionMeta?: TimedHistoryItem,
): WebProgress {
  const labStats = { ...prev.labStats };
  const mastered = new Set(prev.masteredIds);
  const missed = new Set(prev.missedIds);
  let totalAnswered = prev.totalAnswered;
  let totalCorrect = prev.totalCorrect;

  for (const { question, isCorrect } of attempts) {
    const cur = labStats[question.labId] ?? { answered: 0, correct: 0 };
    labStats[question.labId] = {
      answered: cur.answered + 1,
      correct: cur.correct + (isCorrect ? 1 : 0),
    };
    totalAnswered += 1;
    if (isCorrect) {
      totalCorrect += 1;
      mastered.add(question.id);
      missed.delete(question.id);
    } else {
      missed.add(question.id);
      mastered.delete(question.id);
    }
  }

  return {
    labStats,
    masteredIds: Array.from(mastered),
    missedIds: Array.from(missed),
    totalAnswered,
    totalCorrect,
    history: sessionMeta ? [sessionMeta, ...prev.history].slice(0, 20) : prev.history,
  };
}

export function loadGroqApiKey(): string {
  try {
    return window.localStorage.getItem(GROQ_KEY_STORAGE) ?? '';
  } catch {
    return '';
  }
}

export function saveGroqApiKey(key: string): void {
  try {
    if (!key.trim()) {
      window.localStorage.removeItem(GROQ_KEY_STORAGE);
    } else {
      window.localStorage.setItem(GROQ_KEY_STORAGE, key.trim());
    }
  } catch {
    // Ignore storage errors
  }
}
