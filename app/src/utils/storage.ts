import { Preferences } from '@capacitor/preferences';
import type { QuizSessionRecord, UserProgress } from '../types/maths';

const STORAGE_KEY = 'nst_maths_lab_progress_v1';

export const DEFAULT_PROGRESS: UserProgress = {
  labStats: {},
  bookmarkedIds: [],
  missedIds: [],
  masteredIds: [],
  currentStreak: 0,
  bestStreak: 0,
  totalAnswered: 0,
  totalCorrect: 0,
  history: [],
};

function sanitizeProgress(raw: unknown): UserProgress {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_PROGRESS };
  }
  const obj = raw as Partial<UserProgress>;
  return {
    labStats: obj.labStats && typeof obj.labStats === 'object' ? obj.labStats : {},
    bookmarkedIds: Array.isArray(obj.bookmarkedIds) ? obj.bookmarkedIds : [],
    missedIds: Array.isArray(obj.missedIds) ? obj.missedIds : [],
    masteredIds: Array.isArray(obj.masteredIds) ? obj.masteredIds : [],
    currentStreak: typeof obj.currentStreak === 'number' ? obj.currentStreak : 0,
    bestStreak: typeof obj.bestStreak === 'number' ? obj.bestStreak : 0,
    totalAnswered: typeof obj.totalAnswered === 'number' ? obj.totalAnswered : 0,
    totalCorrect: typeof obj.totalCorrect === 'number' ? obj.totalCorrect : 0,
    history: Array.isArray(obj.history) ? obj.history : [],
  };
}

export async function loadProgress(): Promise<UserProgress> {
  try {
    const { value } = await Preferences.get({ key: STORAGE_KEY });
    if (value) {
      return sanitizeProgress(JSON.parse(value));
    }
  } catch {
    // Fallback to browser localStorage when Preferences unavailable
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return sanitizeProgress(JSON.parse(raw));
    }
  } catch {
    // Ignore restricted storage errors
  }

  return { ...DEFAULT_PROGRESS };
}

export async function saveProgress(progress: UserProgress): Promise<void> {
  const serialized = JSON.stringify(progress);
  try {
    await Preferences.set({ key: STORAGE_KEY, value: serialized });
  } catch {
    // Ignore native storage errors in web preview
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignore quota/storage errors
  }
}

export function applyQuestionAttempt(
  prev: UserProgress,
  labId: string,
  questionId: string,
  isCorrect: boolean,
): UserProgress {
  const prevLab = prev.labStats[labId] ?? { answered: 0, correct: 0 };
  const nextLab = {
    answered: prevLab.answered + 1,
    correct: prevLab.correct + (isCorrect ? 1 : 0),
    lastPracticedAt: new Date().toISOString(),
  };

  const nextStreak = isCorrect ? prev.currentStreak + 1 : 0;
  const nextBestStreak = Math.max(prev.bestStreak, nextStreak);

  const missedSet = new Set(prev.missedIds);
  const masteredSet = new Set(prev.masteredIds);

  if (isCorrect) {
    missedSet.delete(questionId);
    masteredSet.add(questionId);
  } else {
    missedSet.add(questionId);
    masteredSet.delete(questionId);
  }

  return {
    ...prev,
    labStats: {
      ...prev.labStats,
      [labId]: nextLab,
    },
    missedIds: Array.from(missedSet),
    masteredIds: Array.from(masteredSet),
    currentStreak: nextStreak,
    bestStreak: nextBestStreak,
    totalAnswered: prev.totalAnswered + 1,
    totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
  };
}

export function toggleQuestionBookmark(
  prev: UserProgress,
  questionId: string,
): UserProgress {
  const exists = prev.bookmarkedIds.includes(questionId);
  const bookmarkedIds = exists
    ? prev.bookmarkedIds.filter((id) => id !== questionId)
    : [questionId, ...prev.bookmarkedIds];
  return {
    ...prev,
    bookmarkedIds,
  };
}

export function appendQuizSession(
  prev: UserProgress,
  record: QuizSessionRecord,
): UserProgress {
  return {
    ...prev,
    history: [record, ...prev.history].slice(0, 30),
  };
}

export async function clearAllProgress(): Promise<UserProgress> {
  const fresh = { ...DEFAULT_PROGRESS };
  await saveProgress(fresh);
  return fresh;
}
