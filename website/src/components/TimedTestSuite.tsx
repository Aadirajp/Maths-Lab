import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  Timer,
  Zap,
  Flame,
  GraduationCap,
  SlidersHorizontal,
  Play,
  Pause,
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  ScanSearch,
  BarChart3,
  ChevronRight,
  ChevronLeft,
  Flag,
} from 'lucide-react';
import { LAB_BY_ID, LAB_SHEETS } from '../data/labs';
import { QUESTION_BY_ID, QUIZ_QUESTIONS, getQuestionsByLab } from '../data/questions';
import type { QuizQuestion } from '../types/maths';
import { MathText } from './MathText';

export interface TimedLaunchPreset {
  nonce: number;
  labId: string;
}

interface TimedTestSuiteProps {
  launchPreset: TimedLaunchPreset | null;
  onRecordSession: (
    presetLabel: string,
    attempts: { question: QuizQuestion; isCorrect: boolean }[],
    avgSecondsPerQ: number,
  ) => void;
  onSendQuestionToChecker: (questionId: string) => void;
}

interface PresetConfig {
  id: string;
  title: string;
  minutes: number;
  questionCount: number;
  subtitle: string;
  badge: string;
  accent: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PRESETS: PresetConfig[] = [
  {
    id: 'quick-5',
    title: '5-Min Quick Drill',
    minutes: 5,
    questionCount: 5,
    subtitle: 'Rapid-fire conceptual & formula-check questions across labs.',
    badge: '5 Qs · ~60s/Q',
    accent: 'text-[#2E5A44] bg-[#E5EFE9] border-[#2E5A44]/25',
    icon: Zap,
  },
  {
    id: 'sprint-15',
    title: '15-Min Lab Sprint',
    minutes: 15,
    questionCount: 12,
    subtitle: 'Mixed Medium & Challenging numerical and method questions.',
    badge: '12 Qs · ~75s/Q',
    accent: 'text-[#B84A39] bg-[#F7E8E3] border-[#B84A39]/25',
    icon: Flame,
  },
  {
    id: 'midsem-30',
    title: '30-Min Mid-Sem Prep',
    minutes: 30,
    questionCount: 22,
    subtitle: 'Multi-lab derivations, edge cases, error-spotting & calculations.',
    badge: '22 Qs · ~82s/Q',
    accent: 'text-[#A66E1B] bg-[#F7EFE0] border-[#A66E1B]/25',
    icon: Clock,
  },
  {
    id: 'full-60',
    title: '60-Min Full Lab Mock',
    minutes: 60,
    questionCount: 60,
    subtitle: 'Complete exam simulation spanning all 12 Maths Lab PDF sheets.',
    badge: '60 Qs · 60s/Q',
    accent: 'text-[#181715] bg-[#EFE8DC] border-[#E5DEC9]',
    icon: GraduationCap,
  },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function parseNumericInput(raw: string): number | null {
  const cleaned = raw.trim().replace(/,/g, '').replace(/\s+/g, '');
  if (!cleaned) return null;
  if (/^[+-]?\d+(\.\d+)?\/[+-]?\d+(\.\d+)?$/.test(cleaned)) {
    const [numStr, denStr] = cleaned.split('/');
    const num = Number(numStr);
    const den = Number(denStr);
    if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return null;
    return num / den;
  }
  const val = Number(cleaned);
  return Number.isFinite(val) ? val : null;
}

function evaluateAnswer(q: QuizQuestion, answerRaw: string): boolean {
  const trimmed = answerRaw.trim();
  if (!trimmed) return false;
  if (q.type === 'numeric') {
    if (q.acceptedAnswers?.some((a) => a.toLowerCase() === trimmed.toLowerCase())) {
      return true;
    }
    if (trimmed.toLowerCase() === q.correctAnswer.toLowerCase()) return true;
    if (typeof q.numericValue === 'number') {
      const val = parseNumericInput(trimmed);
      if (val !== null) {
        return Math.abs(val - q.numericValue) <= (q.numericTolerance ?? 0.001);
      }
    }
    return false;
  }
  return answerRaw === q.correctAnswer;
}

function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function selectQuestionsForPreset(presetId: string): QuizQuestion[] {
  if (presetId === 'quick-5') {
    const pool = QUIZ_QUESTIONS.filter(
      (q) => q.difficulty === 'Easy' || q.difficulty === 'Medium',
    );
    return shuffle(pool).slice(0, 5);
  }
  if (presetId === 'sprint-15') {
    const pool = QUIZ_QUESTIONS.filter(
      (q) => q.difficulty === 'Medium' || q.difficulty === 'Challenging',
    );
    return shuffle(pool).slice(0, 12);
  }
  if (presetId === 'midsem-30') {
    // Balanced coverage across all 12 labs + error spots
    const firstPass = LAB_SHEETS.map((l) => shuffle(getQuestionsByLab(l.id))[0]);
    const pickedIds = new Set(firstPass.map((q) => q.id));
    const remainder = shuffle(
      QUIZ_QUESTIONS.filter((q) => !pickedIds.has(q.id)),
    ).slice(0, 10);
    return shuffle([...firstPass, ...remainder]);
  }
  // full-60: all 60 grounded questions shuffled cleanly
  return shuffle(QUIZ_QUESTIONS);
}

interface GradedItem {
  question: QuizQuestion;
  userAnswer: string;
  isCorrect: boolean;
  secondsSpent: number;
}

export const TimedTestSuite: React.FC<TimedTestSuiteProps> = ({
  launchPreset,
  onRecordSession,
  onSendQuestionToChecker,
}) => {
  // Custom Builder State
  const [customMinutes, setCustomMinutes] = useState<number>(10);
  const [customLabIds, setCustomLabIds] = useState<string[]>(
    LAB_SHEETS.map((l) => l.id),
  );

  // Active Timed Test State
  const [activeTitle, setActiveTitle] = useState<string>('');
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>([]);
  const [totalSeconds, setTotalSeconds] = useState<number>(0);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [hintOpenMap, setHintOpenMap] = useState<Record<string, boolean>>({});
  const [timeSpentMap, setTimeSpentMap] = useState<Record<string, number>>({});
  const [timedOut, setTimedOut] = useState<boolean>(false);
  const [gradedResults, setGradedResults] = useState<GradedItem[] | null>(null);
  const [expandedReviewId, setExpandedReviewId] = useState<string | null>(null);

  const submittedRef = useRef(false);

  const customPool = useMemo(() => {
    const idSet = new Set(customLabIds);
    return QUIZ_QUESTIONS.filter((q) => idSet.has(q.labId));
  }, [customLabIds]);

  const optimalCustomCount = useMemo(() => {
    if (customPool.length === 0) return 0;
    const raw = Math.round(customMinutes / 1.25);
    return Math.max(1, Math.min(customPool.length, raw));
  }, [customMinutes, customPool.length]);

  const beginTest = (title: string, qs: QuizQuestion[], minutes: number) => {
    if (qs.length === 0) return;
    const secs = Math.max(60, Math.round(minutes * 60));
    submittedRef.current = false;
    setActiveTitle(title);
    setActiveQuestions(qs);
    setTotalSeconds(secs);
    setRemainingSeconds(secs);
    setIsPaused(false);
    setCurrentIdx(0);
    setAnswers({});
    setCheckedMap({});
    setHintOpenMap({});
    setTimeSpentMap({});
    setTimedOut(false);
    setGradedResults(null);
    setExpandedReviewId(null);
  };

  // Support external launch from Lab Explorer
  useEffect(() => {
    if (!launchPreset) return;
    const lab = LAB_BY_ID[launchPreset.labId];
    const qs = shuffle(getQuestionsByLab(launchPreset.labId));
    if (lab && qs.length > 0) {
      beginTest(`${lab.sheetLabel} Timed Drill`, qs, 7);
    }
  }, [launchPreset]);

  // Countdown tick + per-question active time tracking
  useEffect(() => {
    if (activeQuestions.length === 0 || gradedResults !== null || isPaused) {
      return;
    }
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
      const currentQ = activeQuestions[currentIdx];
      if (currentQ) {
        setTimeSpentMap((prev) => ({
          ...prev,
          [currentQ.id]: (prev[currentQ.id] ?? 0) + 1,
        }));
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeQuestions, gradedResults, isPaused, currentIdx]);

  // Auto-submit when timer hits 00:00
  useEffect(() => {
    if (
      activeQuestions.length > 0 &&
      gradedResults === null &&
      remainingSeconds === 0 &&
      !submittedRef.current
    ) {
      finalizeTest(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSeconds, activeQuestions.length, gradedResults]);

  const finalizeTest = (wasTimedOut: boolean) => {
    if (submittedRef.current || activeQuestions.length === 0) return;
    submittedRef.current = true;
    setTimedOut(wasTimedOut);

    const items: GradedItem[] = activeQuestions.map((q) => {
      const userAnswer = answers[q.id] ?? '';
      const isCorrect = evaluateAnswer(q, userAnswer);
      const secondsSpent = timeSpentMap[q.id] ?? 0;
      return { question: q, userAnswer, isCorrect, secondsSpent };
    });

    const elapsedTotal = Math.max(1, totalSeconds - remainingSeconds);
    const avgSec = elapsedTotal / items.length;
    setGradedResults(items);
    onRecordSession(
      activeTitle,
      items.map((it) => ({ question: it.question, isCorrect: it.isCorrect })),
      avgSec,
    );
  };

  const toggleLabInCustom = (labId: string) => {
    setCustomLabIds((prev) =>
      prev.includes(labId) ? prev.filter((id) => id !== labId) : [...prev, labId],
    );
  };

  // ==================== POST-TEST SUMMARY VIEW ====================
  if (gradedResults !== null) {
    const total = gradedResults.length;
    const correctCount = gradedResults.filter((r) => r.isCorrect).length;
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const elapsedTotal = Math.max(1, totalSeconds - remainingSeconds);
    const avgTime = (elapsedTotal / Math.max(1, total)).toFixed(1);
    const missedItems = gradedResults.filter((r) => !r.isCorrect);

    // Group accuracy by Lab
    const labMap = new Map<string, { total: number; correct: number }>();
    for (const item of gradedResults) {
      const cur = labMap.get(item.question.labId) ?? { total: 0, correct: 0 };
      cur.total += 1;
      if (item.isCorrect) cur.correct += 1;
      labMap.set(item.question.labId, cur);
    }
    const labBreakdown = Array.from(labMap.entries()).sort(
      ([a], [b]) => (LAB_BY_ID[a]?.order ?? 99) - (LAB_BY_ID[b]?.order ?? 99),
    );

    return (
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono-num inline-flex items-center gap-1.5 rounded-full border border-[#E5DEC9] bg-[#FBF9F5] px-3 py-1 text-xs font-semibold text-[#5C574F]">
                {activeTitle} · {timedOut ? 'Auto-Submitted on Timeout' : 'Completed'}
              </span>
              <h1 className="font-editorial mt-2.5 text-3xl font-semibold text-[#181715]">
                Post-Test Performance Breakdown
              </h1>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {missedItems.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    beginTest(
                      `Retry Missed (${missedItems.length} Qs)`,
                      missedItems.map((m) => QUESTION_BY_ID[m.question.id] ?? m.question),
                      Math.max(2, Math.ceil(missedItems.length * 1.5)),
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-[#B84A39] px-4 py-2.5 text-sm font-semibold text-[#FBF9F5] hover:bg-[#A33E2F]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Retry {missedItems.length} Missed Questions
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setActiveQuestions([]);
                  setGradedResults(null);
                }}
                className="rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] px-4 py-2.5 text-sm font-semibold text-[#181715]"
              >
                Back to Timed Selector
              </button>
            </div>
          </div>

          {/* KPI Strip */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#E5DEC9] bg-[#FBF9F5] p-4">
              <div className="text-xs font-medium text-[#5C574F]">Score</div>
              <div className="font-mono-num mt-1 text-3xl font-bold text-[#181715]">
                {pct}%{' '}
                <span className="text-base font-medium text-[#5C574F]">
                  ({correctCount}/{total})
                </span>
              </div>
            </div>
            <div className="rounded-2xl border border-[#E5DEC9] bg-[#FBF9F5] p-4">
              <div className="text-xs font-medium text-[#5C574F]">
                Average Time / Question
              </div>
              <div className="font-mono-num mt-1 text-3xl font-bold text-[#B84A39]">
                {avgTime}s
              </div>
            </div>
            <div className="rounded-2xl border border-[#E5DEC9] bg-[#FBF9F5] p-4">
              <div className="text-xs font-medium text-[#5C574F]">
                Total Elapsed Time
              </div>
              <div className="font-mono-num mt-1 text-3xl font-bold text-[#2E5A44]">
                {formatClock(elapsedTotal)}
              </div>
            </div>
          </div>

          {/* Accuracy by Lab */}
          <div className="mt-6">
            <h2 className="font-editorial flex items-center gap-2 text-lg font-semibold text-[#181715]">
              <BarChart3 className="h-4 w-4 text-[#B84A39]" />
              Accuracy by Lab Sheet
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {labBreakdown.map(([labId, stat]) => {
                const lab = LAB_BY_ID[labId];
                const labAcc = Math.round((stat.correct / stat.total) * 100);
                const barCls =
                  labAcc >= 75
                    ? 'bg-[#2E5A44]'
                    : labAcc >= 50
                      ? 'bg-[#A66E1B]'
                      : 'bg-[#B84A39]';
                return (
                  <div
                    key={labId}
                    className="rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] p-3"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#181715]">
                        {lab?.sheetLabel ?? labId} · {lab?.shortTitle}
                      </span>
                      <span className="font-mono-num font-semibold text-[#5C574F]">
                        {stat.correct}/{stat.total} ({labAcc}%)
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E5DEC9]">
                      <div
                        className={`h-full rounded-full ${barCls}`}
                        style={{ width: `${Math.max(labAcc, 5)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Question-by-Question Review */}
        <div className="mt-6 space-y-3">
          <h2 className="font-editorial text-xl font-semibold text-[#181715]">
            Step-by-Step Review
          </h2>
          {gradedResults.map((item, idx) => {
            const expanded = expandedReviewId === item.question.id;
            return (
              <div
                key={item.question.id}
                className="overflow-hidden rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6]"
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedReviewId(expanded ? null : item.question.id)
                  }
                  className="flex w-full items-start gap-3 p-4 text-left hover:bg-[#EFE8DC]"
                >
                  {item.isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2E5A44]" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B84A39]" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono-num font-semibold text-[#5C574F]">
                        Q{idx + 1} · {item.question.sourceRef} · {item.secondsSpent}s
                      </span>
                      <span className="font-semibold text-[#B84A39]">
                        {expanded ? 'Hide solution' : 'Show solution'}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#181715]">
                      <MathText text={item.question.prompt} />
                    </p>
                  </div>
                </button>

                {expanded && (
                  <div className="border-t border-[#E5DEC9] bg-[#FBF9F5] p-4 text-sm">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-xs font-semibold uppercase text-[#5C574F]">
                          Your Answer:{' '}
                        </span>
                        <span className="font-mono-num text-xs text-[#181715]">
                          {item.userAnswer ? (
                            <MathText text={item.userAnswer} />
                          ) : (
                            'Unanswered'
                          )}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSendQuestionToChecker(item.question.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-[#F4EFE6] px-2.5 py-1 text-xs font-semibold text-[#181715] hover:border-[#B84A39]"
                      >
                        <ScanSearch className="h-3.5 w-3.5 text-[#B84A39]" />
                        Check My Image in AI Checker
                      </button>
                    </div>

                    <div className="mb-3 rounded-xl border border-[#2E5A44]/25 bg-[#E5EFE9] p-3 text-sm">
                      <span className="text-xs font-semibold uppercase text-[#2E5A44]">
                        Final Answer:{' '}
                      </span>
                      <span className="font-semibold text-[#181715]">
                        <MathText text={item.question.correctAnswer} />
                        {item.question.unitLabel ? ` ${item.question.unitLabel}` : ''}
                      </span>
                    </div>

                    <ol className="space-y-1.5 text-sm text-[#181715]">
                      {item.question.solutionSteps.map((s, sIdx) => (
                        <li key={sIdx} className="flex gap-2">
                          <span className="font-mono-num font-semibold text-[#5C574F]">
                            {sIdx + 1}.
                          </span>
                          <span className="min-w-0 flex-1">
                            <MathText text={s} />
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ==================== ACTIVE TIMED EXAM VIEW ====================
  if (activeQuestions.length > 0) {
    const q = activeQuestions[currentIdx];
    const lab = LAB_BY_ID[q.labId];
    const userAns = answers[q.id] ?? '';
    const isChecked = Boolean(checkedMap[q.id]);
    const isCorrectChecked = isChecked ? evaluateAnswer(q, userAns) : null;
    const hintOpen = Boolean(hintOpenMap[q.id]);
    const timePct =
      totalSeconds > 0 ? Math.max(0, (remainingSeconds / totalSeconds) * 100) : 0;
    const isLowTime = remainingSeconds <= 60;
    const answeredCount = activeQuestions.filter(
      (item) => (answers[item.id] ?? '').trim().length > 0,
    ).length;

    return (
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        {/* Live Timer Header */}
        <div className="rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-mono-num text-[11px] font-semibold uppercase tracking-wide text-[#5C574F]">
                {activeTitle}
              </div>
              <div className="mt-0.5 text-sm font-semibold text-[#181715]">
                Question {currentIdx + 1} of {activeQuestions.length}{' '}
                <span className="font-mono-num text-xs text-[#5C574F]">
                  ({answeredCount} answered)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div
                className={`font-mono-num flex items-center gap-2 rounded-xl border px-3.5 py-2 text-lg font-bold ${
                  isLowTime
                    ? 'border-[#B84A39] bg-[#F7E8E3] text-[#B84A39]'
                    : 'border-[#E5DEC9] bg-[#FBF9F5] text-[#181715]'
                }`}
              >
                <Clock className="h-4 w-4" />
                {formatClock(remainingSeconds)}
              </div>

              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] px-3 py-2 text-xs font-semibold text-[#181715]"
              >
                {isPaused ? (
                  <>
                    <Play className="h-3.5 w-3.5" /> Resume
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" /> Pause
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => finalizeTest(false)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#2E5A44] px-3.5 py-2 text-xs font-semibold text-[#FBF9F5] hover:bg-[#244836]"
              >
                <Flag className="h-3.5 w-3.5" />
                Submit Test
              </button>
            </div>
          </div>

          {/* Countdown Progress Bar */}
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E5DEC9]">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isLowTime ? 'bg-[#B84A39]' : 'bg-[#2E5A44]'
              }`}
              style={{ width: `${timePct}%` }}
            />
          </div>
        </div>

        {/* Question Palette Strip */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {activeQuestions.map((item, idx) => {
            const filled = (answers[item.id] ?? '').trim().length > 0;
            const active = idx === currentIdx;
            const checked = checkedMap[item.id];
            const ok = checked ? evaluateAnswer(item, answers[item.id] ?? '') : null;

            let cls = 'border-[#E5DEC9] bg-[#F4EFE6] text-[#5C574F]';
            if (active) {
              cls = 'border-[#181715] bg-[#181715] text-[#FBF9F5]';
            } else if (ok === true) {
              cls = 'border-[#2E5A44] bg-[#E5EFE9] text-[#2E5A44]';
            } else if (ok === false) {
              cls = 'border-[#B84A39] bg-[#F7E8E3] text-[#B84A39]';
            } else if (filled) {
              cls = 'border-[#A66E1B]/40 bg-[#F7EFE0] text-[#181715]';
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`font-mono-num h-8 min-w-8 rounded-lg border px-2 text-xs font-semibold transition-colors ${cls}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Active Question Card */}
        <motion.div
          key={q.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-num rounded-lg border border-[#E5DEC9] bg-[#FBF9F5] px-2.5 py-0.5 text-xs font-semibold text-[#181715]">
                {lab?.sheetLabel}
              </span>
              <span className="font-mono-num rounded-lg bg-[#EFE8DC] px-2.5 py-0.5 text-xs font-medium text-[#B84A39]">
                {q.sourceRef}
              </span>
              <span className="rounded-lg border border-[#E5DEC9] bg-[#FBF9F5] px-2.5 py-0.5 text-xs font-medium text-[#5C574F]">
                {q.difficulty}
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                setHintOpenMap((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#A66E1B]/35 bg-[#F7EFE0] px-3 py-1.5 text-xs font-semibold text-[#A66E1B]"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              {hintOpen ? 'Hide Hint' : 'Hint'}
            </button>
          </div>

          <div className="mt-4 rounded-2xl border border-[#E5DEC9] bg-[#FBF9F5] p-4 text-base leading-relaxed text-[#181715]">
            <MathText text={q.prompt} />
          </div>

          {hintOpen && (
            <div className="mt-3 rounded-2xl border border-[#A66E1B]/30 bg-[#F7EFE0] p-3.5 text-sm text-[#181715]">
              <span className="font-semibold text-[#A66E1B]">Hint: </span>
              <MathText text={q.hint} />
            </div>
          )}

          {/* Answer Input Area */}
          {q.type === 'numeric' ? (
            <div className="mt-4 space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wide text-[#5C574F]">
                Numeric / Fraction Answer {q.unitLabel ? `(${q.unitLabel})` : ''}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  disabled={isChecked}
                  value={userAns}
                  onChange={(e) =>
                    setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                  }
                  placeholder="Enter integer, decimal, or a/b fraction..."
                  className="font-mono-num flex-1 rounded-2xl border border-[#E5DEC9] bg-[#FBF9F5] px-4 py-3 text-base font-semibold text-[#181715] focus:border-[#B84A39] focus:outline-none disabled:opacity-80"
                />
                {!isChecked && (
                  <div className="flex gap-1">
                    {['-', '/', '.'].map((sym) => (
                      <button
                        key={sym}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            [q.id]: (prev[q.id] ?? '') + sym,
                          }))
                        }
                        className="font-mono-num h-11 w-10 rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] text-sm font-semibold text-[#181715]"
                      >
                        {sym}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {q.options?.map((opt, oIdx) => {
                const picked = userAns === opt;
                const truth = opt === q.correctAnswer;
                let cls =
                  'border-[#E5DEC9] bg-[#FBF9F5] text-[#181715] hover:bg-[#EFE8DC]';
                if (!isChecked && picked) {
                  cls =
                    'border-[#B84A39] bg-[#F7E8E3] ring-1 ring-[#B84A39] text-[#181715]';
                } else if (isChecked) {
                  if (truth) {
                    cls =
                      'border-[#2E5A44] bg-[#E5EFE9] ring-1 ring-[#2E5A44] text-[#181715]';
                  } else if (picked && !truth) {
                    cls =
                      'border-[#B84A39] bg-[#F7E8E3] ring-1 ring-[#B84A39] text-[#181715]';
                  }
                }
                return (
                  <button
                    key={oIdx}
                    type="button"
                    disabled={isChecked}
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [q.id]: opt }))
                    }
                    className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left text-sm transition-all ${cls}`}
                  >
                    <span
                      className={`font-mono-num flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border text-xs font-semibold ${
                        picked
                          ? 'border-[#181715] bg-[#181715] text-[#FBF9F5]'
                          : 'border-[#E5DEC9] bg-[#F4EFE6] text-[#5C574F]'
                      }`}
                    >
                      {String.fromCharCode(65 + oIdx)}
                    </span>
                    <div className="min-w-0 flex-1 leading-relaxed">
                      <MathText text={opt} />
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Checked Breakdown */}
          {isChecked && (
            <div className="mt-4 rounded-2xl border border-[#E5DEC9] bg-[#FBF9F5] p-4">
              <div
                className={`mb-2 flex items-center gap-2 text-sm font-semibold ${
                  isCorrectChecked ? 'text-[#2E5A44]' : 'text-[#B84A39]'
                }`}
              >
                {isCorrectChecked ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Correct!
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4" /> Incorrect
                  </>
                )}
              </div>
              <div className="mb-3 rounded-xl border border-[#2E5A44]/25 bg-[#E5EFE9] px-3 py-2 text-sm">
                <span className="text-xs font-semibold uppercase text-[#2E5A44]">
                  Final Answer:{' '}
                </span>
                <span className="font-semibold text-[#181715]">
                  <MathText text={q.correctAnswer} />
                  {q.unitLabel ? ` ${q.unitLabel}` : ''}
                </span>
              </div>
              <ol className="space-y-1.5 text-sm text-[#181715]">
                {q.solutionSteps.map((s, sIdx) => (
                  <li key={sIdx} className="flex gap-2">
                    <span className="font-mono-num font-semibold text-[#5C574F]">
                      {sIdx + 1}.
                    </span>
                    <span className="min-w-0 flex-1">
                      <MathText text={s} />
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Bottom Controls */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#E5DEC9] pt-4">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] px-4 py-2.5 text-xs font-semibold text-[#181715] disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {!isChecked && userAns.trim().length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    setCheckedMap((prev) => ({ ...prev, [q.id]: true }))
                  }
                  className="rounded-xl bg-[#B84A39] px-4 py-2.5 text-xs font-semibold text-[#FBF9F5]"
                >
                  Check &amp; View Solution
                </button>
              )}

              {currentIdx + 1 < activeQuestions.length ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => i + 1)}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#181715] px-4 py-2.5 text-xs font-semibold text-[#FBF9F5]"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => finalizeTest(false)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#2E5A44] px-5 py-2.5 text-xs font-semibold text-[#FBF9F5]"
                >
                  <Flag className="h-3.5 w-3.5" />
                  Finish &amp; Grade Test
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // ==================== TIMED SPRINT / EXAM SELECTOR ====================
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <section className="mb-6 rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-6 sm:p-8">
        <span className="font-mono-num inline-flex items-center gap-1.5 rounded-full border border-[#E5DEC9] bg-[#FBF9F5] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#B84A39]">
          <Timer className="h-3.5 w-3.5" />
          Tests According to Time You Have
        </span>
        <h1 className="font-editorial mt-3 text-3xl font-semibold text-[#181715] sm:text-4xl">
          Timed Sprints &amp; Exam Simulations
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5C574F]">
          Pick how much study time you have right now—from a 5-minute warm-up drill to a full 60-minute simulation—with live pacing, auto-submit on timeout, hints, and per-lab analytics.
        </p>
      </section>

      {/* 4 Presets Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {PRESETS.map((preset) => {
          const Icon = preset.icon;
          return (
            <div
              key={preset.id}
              className="flex flex-col justify-between rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono-num inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${preset.accent}`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {preset.badge}
                  </span>
                </div>
                <h2 className="font-editorial mt-3 text-2xl font-semibold text-[#181715]">
                  {preset.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5C574F]">
                  {preset.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  beginTest(
                    preset.title,
                    selectQuestionsForPreset(preset.id),
                    preset.minutes,
                  )
                }
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#181715] px-5 py-3 text-sm font-semibold text-[#FBF9F5] hover:bg-[#2F2D29]"
              >
                <Play className="h-4 w-4 fill-current" />
                Start {preset.minutes}-Min Test
              </button>
            </div>
          );
        })}
      </div>

      {/* Custom Timer Builder */}
      <section className="mt-6 rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono-num inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#B84A39]">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Custom Timer Builder
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#181715]">
              Configure Your Exact Study Window
            </h2>
          </div>
          <div className="font-mono-num rounded-2xl border border-[#E5DEC9] bg-[#FBF9F5] px-4 py-2 text-xs text-[#181715]">
            Auto-selected:{' '}
            <strong className="text-[#B84A39]">{optimalCustomCount} Qs</strong> from{' '}
            {customPool.length} pool
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Minutes Slider */}
          <div className="rounded-2xl border border-[#E5DEC9] bg-[#FBF9F5] p-4 lg:col-span-5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wide text-[#5C574F]">
                Duration (Minutes)
              </label>
              <input
                type="number"
                min={1}
                max={120}
                value={customMinutes}
                onChange={(e) =>
                  setCustomMinutes(
                    Math.max(1, Math.min(120, Number(e.target.value) || 1)),
                  )
                }
                className="font-mono-num w-20 rounded-xl border border-[#E5DEC9] bg-[#F4EFE6] px-2.5 py-1 text-center text-sm font-bold text-[#181715]"
              />
            </div>
            <input
              type="range"
              min={2}
              max={90}
              value={Math.min(90, customMinutes)}
              onChange={(e) => setCustomMinutes(Number(e.target.value))}
              className="mt-4 w-full accent-[#B84A39]"
            />
            <div className="font-mono-num mt-2 flex justify-between text-[11px] text-[#5C574F]">
              <span>2 min</span>
              <span>30 min</span>
              <span>60 min</span>
              <span>90 min</span>
            </div>
          </div>

          {/* Target Labs Multi-Select */}
          <div className="rounded-2xl border border-[#E5DEC9] bg-[#FBF9F5] p-4 lg:col-span-7">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-[#5C574F]">
                Target Labs ({customLabIds.length}/12)
              </span>
              <div className="flex gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setCustomLabIds(LAB_SHEETS.map((l) => l.id))}
                  className="font-semibold text-[#B84A39] hover:underline"
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setCustomLabIds(LAB_SHEETS.slice(0, 6).map((l) => l.id))
                  }
                  className="font-semibold text-[#5C574F] hover:underline"
                >
                  Labs 1–6
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setCustomLabIds(LAB_SHEETS.slice(6).map((l) => l.id))
                  }
                  className="font-semibold text-[#5C574F] hover:underline"
                >
                  Labs 7–12
                </button>
                <button
                  type="button"
                  onClick={() => setCustomLabIds([])}
                  className="font-semibold text-[#5C574F] hover:underline"
                >
                  Clear
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {LAB_SHEETS.map((l) => {
                const selected = customLabIds.includes(l.id);
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => toggleLabInCustom(l.id)}
                    className={`truncate rounded-xl border px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                      selected
                        ? 'border-[#2E5A44] bg-[#E5EFE9] text-[#2E5A44]'
                        : 'border-[#E5DEC9] bg-[#F4EFE6] text-[#5C574F]'
                    }`}
                  >
                    <span className="font-mono-num mr-1 font-bold">
                      {String(l.order).padStart(2, '0')}
                    </span>
                    {l.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <button
          type="button"
          disabled={optimalCustomCount === 0}
          onClick={() =>
            beginTest(
              `Custom ${customMinutes}-Min Sprint (${optimalCustomCount} Qs)`,
              shuffle(customPool).slice(0, optimalCustomCount),
              customMinutes,
            )
          }
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#B84A39] px-6 py-3.5 text-sm font-semibold text-[#FBF9F5] hover:bg-[#A33E2F] disabled:cursor-not-allowed disabled:bg-[#E5DEC9] disabled:text-[#5C574F]"
        >
          <Play className="h-4 w-4 fill-current" />
          Launch Custom {customMinutes}-Min Timed Test ({optimalCustomCount} Questions)
        </button>
      </section>
    </div>
  );
};
