import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Flame,
  HelpCircle,
  Layers,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  XCircle,
  ChevronRight,
  AlertCircle,
  ArrowLeft,
} from 'lucide-react';
import { LAB_BY_ID, LAB_SHEETS } from '../data/labs';
import { QUESTION_BY_ID, QUIZ_QUESTIONS, getQuestionsByLab } from '../data/questions';
import type { Difficulty, QuizQuestion, UserProgress } from '../types/maths';
import { MathText } from './MathText';

export interface QuizLaunchRequest {
  nonce: number;
  mode: 'lab' | 'mixed' | 'retry' | 'bookmarks';
  labId?: string;
}

interface QuizEngineProps {
  progress: UserProgress;
  launchRequest: QuizLaunchRequest | null;
  onAttempt: (labId: string, questionId: string, isCorrect: boolean) => void;
  onToggleBookmark: (questionId: string) => void;
  onCompleteSession: (mode: 'lab' | 'mixed' | 'retry', labId: string | undefined, total: number, correct: number) => void;
}

interface SessionResultItem {
  question: QuizQuestion;
  userAnswer: string;
  isCorrect: boolean;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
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

function evaluateNumericAnswer(q: QuizQuestion, input: string): boolean {
  const trimmed = input.trim();
  if (!trimmed) return false;
  if (q.acceptedAnswers?.some((a) => a.toLowerCase() === trimmed.toLowerCase())) {
    return true;
  }
  if (trimmed.toLowerCase() === q.correctAnswer.toLowerCase()) {
    return true;
  }
  if (typeof q.numericValue === 'number') {
    const parsed = parseNumericInput(trimmed);
    if (parsed !== null) {
      const tol = q.numericTolerance ?? 0.001;
      return Math.abs(parsed - q.numericValue) <= tol;
    }
  }
  return false;
}

function buildBalancedMock(count: number): QuizQuestion[] {
  if (count === 12) {
    return shuffleArray(
      LAB_SHEETS.map((lab) => {
        const pool = getQuestionsByLab(lab.id);
        return pool[Math.floor(Math.random() * pool.length)];
      }),
    );
  }
  return shuffleArray(QUIZ_QUESTIONS).slice(0, Math.min(count, QUIZ_QUESTIONS.length));
}

export const QuizEngine: React.FC<QuizEngineProps> = ({
  progress,
  launchRequest,
  onAttempt,
  onToggleBookmark,
  onCompleteSession,
}) => {
  const [selectedLabId, setSelectedLabId] = useState<string>('lab-01');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | Difficulty>('All');
  const [mockSize, setMockSize] = useState<12 | 24>(12);

  // Active Quiz State
  const [activeMode, setActiveMode] = useState<'lab' | 'mixed' | 'retry' | null>(null);
  const [sessionTitle, setSessionTitle] = useState<string>('');
  const [sessionLabId, setSessionLabId] = useState<string | undefined>(undefined);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [numericInput, setNumericInput] = useState<string>('');
  const [showHint, setShowHint] = useState(false);
  const [checkedResult, setCheckedResult] = useState<boolean | null>(null);
  const [results, setResults] = useState<SessionResultItem[]>([]);
  const [finished, setFinished] = useState(false);
  const [expandedSummaryId, setExpandedSummaryId] = useState<string | null>(null);

  const missedQuestions = useMemo(
    () =>
      progress.missedIds
        .map((id) => QUESTION_BY_ID[id])
        .filter((q): q is QuizQuestion => Boolean(q)),
    [progress.missedIds],
  );

  const bookmarkedQuestions = useMemo(
    () =>
      progress.bookmarkedIds
        .map((id) => QUESTION_BY_ID[id])
        .filter((q): q is QuizQuestion => Boolean(q)),
    [progress.bookmarkedIds],
  );

  const weakestQuestions = useMemo(() => {
    if (missedQuestions.length > 0) return shuffleArray(missedQuestions);
    const unmastered = QUIZ_QUESTIONS.filter(
      (q) => !progress.masteredIds.includes(q.id),
    );
    if (unmastered.length > 0) return shuffleArray(unmastered).slice(0, 10);
    return shuffleArray(QUIZ_QUESTIONS.filter((q) => q.difficulty === 'Challenging')).slice(0, 10);
  }, [missedQuestions, progress.masteredIds]);

  const startSession = (
    mode: 'lab' | 'mixed' | 'retry',
    title: string,
    qs: QuizQuestion[],
    labId?: string,
  ) => {
    if (qs.length === 0) return;
    setActiveMode(mode);
    setSessionTitle(title);
    setSessionLabId(labId);
    setQuestions(qs);
    setCurrentIndex(0);
    setSelectedOption('');
    setNumericInput('');
    setShowHint(false);
    setCheckedResult(null);
    setResults([]);
    setFinished(false);
    setExpandedSummaryId(null);
  };

  useEffect(() => {
    if (!launchRequest) return;
    if (launchRequest.mode === 'lab' && launchRequest.labId) {
      const lab = LAB_BY_ID[launchRequest.labId];
      setSelectedLabId(launchRequest.labId);
      const pool = getQuestionsByLab(launchRequest.labId);
      if (lab && pool.length > 0) {
        startSession('lab', `${lab.sheetLabel} Quiz`, pool, lab.id);
      }
    } else if (launchRequest.mode === 'retry') {
      const pool =
        missedQuestions.length > 0
          ? shuffleArray(missedQuestions)
          : weakestQuestions;
      startSession(
        'retry',
        missedQuestions.length > 0 ? 'Missed Questions Retry' : 'Unmastered Drill',
        pool,
      );
    } else if (launchRequest.mode === 'bookmarks' && bookmarkedQuestions.length > 0) {
      startSession('retry', 'Bookmarked Study Set', shuffleArray(bookmarkedQuestions));
    } else if (launchRequest.mode === 'mixed') {
      startSession('mixed', 'Mixed Full-Lab Mock', buildBalancedMock(12));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [launchRequest?.nonce]);

  const handleStartSelectedLab = () => {
    const lab = LAB_BY_ID[selectedLabId];
    if (!lab) return;
    const allLabQs = getQuestionsByLab(selectedLabId);
    const filtered =
      difficultyFilter === 'All'
        ? allLabQs
        : allLabQs.filter((q) => q.difficulty === difficultyFilter);
    const finalPool = filtered.length > 0 ? filtered : allLabQs;
    startSession('lab', `${lab.sheetLabel} · ${lab.shortTitle}`, finalPool, lab.id);
  };

  const resetToLauncher = () => {
    setActiveMode(null);
    setQuestions([]);
    setFinished(false);
    setResults([]);
  };

  // ==================== SUMMARY SCREEN ====================
  if (activeMode && finished) {
    const correctCount = results.filter((r) => r.isCorrect).length;
    const total = results.length;
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const wrongItems = results.filter((r) => !r.isCorrect);

    return (
      <div className="mx-auto max-w-2xl px-4 pb-28 pt-5 safe-top">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-6 text-center"
        >
          <span className="font-mono-num inline-flex items-center gap-1.5 rounded-full border border-[#E5DEC9] bg-[#FBF9F5] px-3 py-1 text-xs font-medium text-[#5C574F]">
            {sessionTitle}
          </span>

          <div className="font-mono-num mt-4 text-5xl font-bold tracking-tight text-[#181715]">
            {pct}%
          </div>
          <p className="font-editorial mt-1 text-xl font-semibold text-[#181715]">
            {pct >= 80
              ? 'Strong Lab Mastery'
              : pct >= 50
                ? 'Solid Progress — Review Steps'
                : 'Needs Focused Revision'}
          </p>
          <p className="mt-1 text-sm text-[#5C574F]">
            You solved{' '}
            <span className="font-mono-num font-semibold text-[#181715]">
              {correctCount} of {total}
            </span>{' '}
            questions accurately. Best streak:{' '}
            <span className="font-mono-num font-semibold text-[#B84A2E]">
              {progress.bestStreak}
            </span>
          </p>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            {wrongItems.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  startSession(
                    'retry',
                    'Retry Missed from Session',
                    wrongItems.map((w) => w.question),
                  )
                }
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#B84A2E] px-5 text-sm font-semibold text-[#FBF9F5]"
              >
                <RotateCcw className="h-4 w-4" />
                Retry {wrongItems.length} Missed Now
              </button>
            )}
            <button
              type="button"
              onClick={resetToLauncher}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-[#E5DEC9] bg-[#FBF9F5] px-5 text-sm font-semibold text-[#181715]"
            >
              Back to Quiz Modes
            </button>
          </div>
        </motion.div>

        {/* Per-Question Breakdown */}
        <div className="mt-6 space-y-2.5">
          <h2 className="font-editorial text-lg font-semibold text-[#181715]">
            Question Breakdown
          </h2>
          {results.map((item, idx) => {
            const expanded = expandedSummaryId === item.question.id;
            return (
              <div
                key={item.question.id}
                className="overflow-hidden rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6]"
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedSummaryId(expanded ? null : item.question.id)
                  }
                  className="flex w-full items-start gap-3 p-3.5 text-left"
                >
                  {item.isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2D5A43]" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B84A2E]" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono-num font-semibold text-[#5C574F]">
                        Q{idx + 1} · {item.question.sourceRef}
                      </span>
                      <span className="text-[11px] font-medium text-[#B84A2E]">
                        {expanded ? 'Hide steps' : 'View steps'}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm text-[#181715]">
                      <MathText text={item.question.prompt} />
                    </p>
                  </div>
                </button>

                {expanded && (
                  <div className="border-t border-[#E5DEC9] bg-[#FBF9F5] p-3.5 text-sm">
                    <div className="mb-2 text-xs text-[#5C574F]">
                      Answer:{' '}
                      <span className="font-semibold text-[#2D5A43]">
                        <MathText text={item.question.correctAnswer} />
                      </span>
                    </div>
                    <ol className="space-y-1.5 text-xs leading-relaxed text-[#181715]">
                      {item.question.solutionSteps.map((st, sIdx) => (
                        <li key={sIdx} className="flex gap-2">
                          <span className="font-mono-num font-semibold text-[#5C574F]">
                            {sIdx + 1}.
                          </span>
                          <span className="min-w-0 flex-1">
                            <MathText text={st} />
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

  // ==================== ACTIVE QUIZ SCREEN ====================
  if (activeMode && questions.length > 0) {
    const q = questions[currentIndex];
    const lab = LAB_BY_ID[q.labId];
    const isBookmarked = progress.bookmarkedIds.includes(q.id);
    const hasAnswerReady =
      q.type === 'numeric' ? numericInput.trim().length > 0 : selectedOption !== '';

    const handleCheckAnswer = () => {
      if (checkedResult !== null || !hasAnswerReady) return;
      const userAns = q.type === 'numeric' ? numericInput.trim() : selectedOption;
      const isCorrect =
        q.type === 'numeric'
          ? evaluateNumericAnswer(q, numericInput)
          : selectedOption === q.correctAnswer;

      setCheckedResult(isCorrect);
      setResults((prev) => [...prev, { question: q, userAnswer: userAns, isCorrect }]);
      onAttempt(q.labId, q.id, isCorrect);
    };

    const handleNext = () => {
      if (currentIndex + 1 >= questions.length) {
        const correctTotal = results.filter((r) => r.isCorrect).length;
        onCompleteSession(activeMode, sessionLabId, questions.length, correctTotal);
        setFinished(true);
        return;
      }
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption('');
      setNumericInput('');
      setShowHint(false);
      setCheckedResult(null);
    };

    return (
      <div className="mx-auto max-w-2xl px-4 pb-32 pt-3 safe-top">
        {/* Top Control Bar */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={resetToLauncher}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-[#E5DEC9] bg-[#F4EFE6] px-3 text-xs font-semibold text-[#181715]"
          >
            <ArrowLeft className="h-4 w-4" />
            Exit
          </button>

          <div className="flex items-center gap-2">
            <span className="font-mono-num inline-flex items-center gap-1 rounded-full border border-[#E5DEC9] bg-[#F4EFE6] px-2.5 py-1 text-xs font-semibold text-[#B84A2E]">
              <Flame className="h-3.5 w-3.5 fill-current" />
              {progress.currentStreak}
            </span>
            <span className="font-mono-num text-xs font-semibold text-[#5C574F]">
              {currentIndex + 1} / {questions.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onToggleBookmark(q.id)}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
            className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
              isBookmarked
                ? 'border-[#A66E1B]/40 bg-[#F7EFE0] text-[#A66E1B]'
                : 'border-[#E5DEC9] bg-[#F4EFE6] text-[#5C574F]'
            }`}
          >
            {isBookmarked ? (
              <BookmarkCheck className="h-5 w-5" />
            ) : (
              <Bookmark className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E5DEC9]">
          <motion.div
            className="h-full rounded-full bg-[#B84A2E]"
            initial={false}
            animate={{
              width: `${((currentIndex + (checkedResult !== null ? 1 : 0)) / questions.length) * 100}%`,
            }}
            transition={{ duration: 0.25 }}
          />
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={q.id}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.18 }}
            className="mt-4"
          >
            {/* Meta Badges */}
            <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
              <span className="font-mono-num rounded-lg border border-[#E5DEC9] bg-[#F4EFE6] px-2 py-0.5 text-[11px] font-semibold text-[#181715]">
                {lab?.sheetLabel ?? q.labId}
              </span>
              <span className="font-mono-num rounded-lg bg-[#EFE8DC] px-2 py-0.5 text-[11px] font-medium text-[#B84A2E]">
                {q.sourceRef}
              </span>
              <span
                className={`rounded-lg px-2 py-0.5 text-[11px] font-semibold ${
                  q.difficulty === 'Easy'
                    ? 'bg-[#E5EFE9] text-[#2D5A43]'
                    : q.difficulty === 'Medium'
                      ? 'bg-[#F7EFE0] text-[#A66E1B]'
                      : 'bg-[#F7E8E3] text-[#B84A2E]'
                }`}
              >
                {q.difficulty}
              </span>
              <span className="rounded-lg border border-[#E5DEC9] bg-[#FBF9F5] px-2 py-0.5 text-[11px] font-medium text-[#5C574F]">
                {q.type === 'numeric'
                  ? 'Numeric Input'
                  : q.type === 'error-spot'
                    ? 'Error Spotting'
                    : 'Multiple Choice'}
              </span>
            </div>

            {/* Prompt Box */}
            <div className="rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-4 shadow-2xs">
              <div className="text-[15.5px] leading-relaxed text-[#181715]">
                <MathText text={q.prompt} />
              </div>
            </div>

            {/* Answer Controls */}
            {q.type === 'numeric' ? (
              <div className="mt-4 space-y-2.5">
                <label className="block text-xs font-semibold uppercase tracking-wide text-[#5C574F]">
                  Enter Exact Value {q.unitLabel ? `(${q.unitLabel})` : ''}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    inputMode="text"
                    value={numericInput}
                    disabled={checkedResult !== null}
                    onChange={(e) => setNumericInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && checkedResult === null && hasAnswerReady) {
                        handleCheckAnswer();
                      }
                    }}
                    placeholder="e.g. 12, -2.5, or -5/2"
                    className={`font-mono-num min-h-[54px] flex-1 rounded-2xl border px-4 text-lg font-semibold focus:outline-none transition-colors ${
                      checkedResult === null
                        ? 'border-[#E5DEC9] bg-[#FBF9F5] text-[#181715] focus:border-[#B84A2E]'
                        : checkedResult
                          ? 'border-[#2D5A43] bg-[#E5EFE9] text-[#2D5A43]'
                          : 'border-[#B84A2E] bg-[#F7E8E3] text-[#B84A2E]'
                    }`}
                  />
                  {q.unitLabel && (
                    <span className="font-mono-num rounded-xl border border-[#E5DEC9] bg-[#F4EFE6] px-3 py-3 text-xs font-medium text-[#5C574F]">
                      {q.unitLabel}
                    </span>
                  )}
                </div>

                {checkedResult === null && (
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-[#5C574F]">Quick symbols:</span>
                    {['-', '/', '.'].map((sym) => (
                      <button
                        key={sym}
                        type="button"
                        onClick={() => setNumericInput((v) => v + sym)}
                        className="font-mono-num min-h-[36px] min-w-[40px] rounded-xl border border-[#E5DEC9] bg-[#F4EFE6] text-sm font-semibold text-[#181715] active:bg-[#EDE5D8]"
                      >
                        {sym}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-4 space-y-2.5">
                {q.options?.map((option, oIdx) => {
                  const isPicked = selectedOption === option;
                  const isTruth = option === q.correctAnswer;

                  let styleClass =
                    'border-[#E5DEC9] bg-[#F4EFE6] text-[#181715] hover:bg-[#EFE8DC]';
                  if (checkedResult === null && isPicked) {
                    styleClass =
                      'border-[#B84A2E] bg-[#F7E8E3] text-[#181715] ring-1 ring-[#B84A2E]';
                  } else if (checkedResult !== null) {
                    if (isTruth) {
                      styleClass =
                        'border-[#2D5A43] bg-[#E5EFE9] text-[#181715] ring-1 ring-[#2D5A43]';
                    } else if (isPicked && !isTruth) {
                      styleClass =
                        'border-[#B84A2E] bg-[#F7E8E3] text-[#181715] ring-1 ring-[#B84A2E]';
                    } else {
                      styleClass = 'border-[#E5DEC9] bg-[#F4EFE6]/60 text-[#5C574F]';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={checkedResult !== null}
                      onClick={() => setSelectedOption(option)}
                      className={`flex min-h-[56px] w-full items-start gap-3 rounded-2xl border p-3.5 text-left text-sm transition-all active:scale-[0.99] ${styleClass}`}
                    >
                      <span
                        className={`font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border text-xs font-semibold ${
                          isPicked
                            ? 'border-[#181715] bg-[#181715] text-[#FBF9F5]'
                            : 'border-[#E5DEC9] bg-[#FBF9F5] text-[#5C574F]'
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}
                      </span>
                      <div className="min-w-0 flex-1 leading-relaxed">
                        <MathText text={option} />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Hint Toggle */}
            <div className="mt-4">
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#A66E1B]/35 bg-[#F7EFE0] px-3.5 text-xs font-semibold text-[#A66E1B]"
              >
                <HelpCircle className="h-4 w-4" />
                {showHint ? 'Hide Tutor Hint' : 'Show Hint'}
              </button>

              {showHint && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2.5 rounded-2xl border border-[#A66E1B]/30 bg-[#F7EFE0] p-3.5 text-sm leading-relaxed text-[#181715]"
                >
                  <MathText text={q.hint} />
                </motion.div>
              )}
            </div>

            {/* Study Tutor Solution Breakdown (Revealed after Check) */}
            {checkedResult !== null && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 overflow-hidden rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6]"
              >
                <div
                  className={`flex items-center justify-between px-4 py-3 ${
                    checkedResult
                      ? 'bg-[#E5EFE9] text-[#2D5A43]'
                      : 'bg-[#F7E8E3] text-[#B84A2E]'
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    {checkedResult ? (
                      <>
                        <CheckCircle2 className="h-5 w-5" />
                        Correct! Concept reinforced
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-5 w-5" />
                        Not quite — queued for Weak-Area Retry
                      </>
                    )}
                  </div>
                </div>

                <div className="p-4">
                  <div className="rounded-xl border border-[#2D5A43]/25 bg-[#FBF9F5] p-3 text-sm">
                    <span className="text-xs font-semibold uppercase tracking-wide text-[#2D5A43]">
                      Final Answer:{' '}
                    </span>
                    <span className="font-semibold text-[#181715]">
                      <MathText text={q.correctAnswer} />
                      {q.unitLabel ? ` ${q.unitLabel}` : ''}
                    </span>
                  </div>

                  <div className="mt-3.5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#5C574F]">
                      Step-by-Step Solution
                    </div>
                    <ol className="mt-2 space-y-2 text-sm leading-relaxed text-[#181715]">
                      {q.solutionSteps.map((step, sIdx) => (
                        <li key={sIdx} className="flex gap-2.5">
                          <span className="font-mono-num mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFE8DC] text-[11px] font-semibold text-[#5C574F]">
                            {sIdx + 1}
                          </span>
                          <span className="min-w-0 flex-1">
                            <MathText text={step} />
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Primary Action Button */}
            <div className="mt-5">
              {checkedResult === null ? (
                <button
                  type="button"
                  disabled={!hasAnswerReady}
                  onClick={handleCheckAnswer}
                  className="min-h-[52px] w-full rounded-2xl bg-[#B84A2E] px-5 text-base font-semibold text-[#FBF9F5] shadow-xs transition-all disabled:cursor-not-allowed disabled:bg-[#E5DEC9] disabled:text-[#5C574F] active:scale-[0.99]"
                >
                  Check Answer
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#181715] px-5 text-base font-semibold text-[#FBF9F5] shadow-xs active:scale-[0.99]"
                >
                  {currentIndex + 1 >= questions.length
                    ? 'View Session Summary'
                    : 'Next Question'}
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  // ==================== QUIZ MODE LAUNCHER ====================
  return (
    <div className="mx-auto max-w-2xl px-4 pb-28 pt-4 safe-top">
      <header className="mb-5 border-b border-[#E5DEC9] pb-4">
        <span className="font-mono-num inline-flex items-center gap-1.5 rounded-full border border-[#E5DEC9] bg-[#F4EFE6] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-[#5C574F]">
          <Target className="h-3 w-3 text-[#B84A2E]" />
          60 Grounded Tutor Questions
        </span>
        <h1 className="font-editorial mt-2.5 text-[28px] font-semibold leading-tight text-[#181715]">
          Interactive Quizzes
        </h1>
        <p className="mt-1 text-sm text-[#5C574F]">
          MCQ, exact numerical checks, and error-spotting drills—each with a hint toggle and step-by-step derivation.
        </p>
      </header>

      <div className="space-y-4">
        {/* Mode 1: Lab-Specific Quiz */}
        <section className="rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="font-mono-num text-[11px] font-semibold uppercase tracking-wide text-[#B84A2E]">
                Mode 01
              </div>
              <h2 className="font-editorial text-xl font-semibold text-[#181715]">
                Lab-Specific Quiz
              </h2>
            </div>
            <Layers className="h-5 w-5 text-[#B84A2E]" />
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#5C574F]">
            Target one lab sheet at a time before a session or test.
          </p>

          <div className="mt-3 space-y-2.5">
            <select
              aria-label="Choose Lab Sheet"
              value={selectedLabId}
              onChange={(e) => setSelectedLabId(e.target.value)}
              className="min-h-[48px] w-full rounded-2xl border border-[#E5DEC9] bg-[#FBF9F5] px-3.5 text-sm font-medium text-[#181715] focus:border-[#B84A2E] focus:outline-none"
            >
              {LAB_SHEETS.map((l) => (
                <option key={l.id} value={l.id}>
                  {String(l.order).padStart(2, '0')} · {l.shortTitle} ({getQuestionsByLab(l.id).length} Qs)
                </option>
              ))}
            </select>

            <div className="grid grid-cols-4 gap-1.5">
              {(['All', 'Easy', 'Medium', 'Challenging'] as const).map((diff) => {
                const active = difficultyFilter === diff;
                return (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => setDifficultyFilter(diff)}
                    className={`min-h-[38px] rounded-xl border text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#181715] bg-[#181715] text-[#FBF9F5]'
                        : 'border-[#E5DEC9] bg-[#FBF9F5] text-[#5C574F]'
                    }`}
                  >
                    {diff === 'Challenging' ? 'Hard' : diff}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleStartSelectedLab}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#B84A2E] px-4 text-sm font-semibold text-[#FBF9F5] active:scale-[0.99]"
            >
              <Play className="h-4 w-4 fill-current" />
              Start Selected Lab Quiz
            </button>
          </div>
        </section>

        {/* Mode 2: Mixed Full-Lab Mock */}
        <section className="rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="font-mono-num text-[11px] font-semibold uppercase tracking-wide text-[#2D5A43]">
                Mode 02
              </div>
              <h2 className="font-editorial text-xl font-semibold text-[#181715]">
                Mixed Full-Lab Mock Exam
              </h2>
            </div>
            <Sparkles className="h-5 w-5 text-[#2D5A43]" />
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#5C574F]">
            Balanced simulation sampling across all 12 sheets (12 Qs = 1 per lab, or 24 Qs deep mock).
          </p>

          <div className="mt-3 flex items-center gap-2">
            {([12, 24] as const).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setMockSize(sz)}
                className={`font-mono-num min-h-[40px] flex-1 rounded-xl border text-xs font-semibold ${
                  mockSize === sz
                    ? 'border-[#2D5A43] bg-[#E5EFE9] text-[#2D5A43]'
                    : 'border-[#E5DEC9] bg-[#FBF9F5] text-[#5C574F]'
                }`}
              >
                {sz} Questions
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              startSession(
                'mixed',
                `Mixed Mock (${mockSize} Qs)`,
                buildBalancedMock(mockSize),
              )
            }
            className="mt-3 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2D5A43] px-4 text-sm font-semibold text-[#FBF9F5] active:scale-[0.99]"
          >
            <Play className="h-4 w-4 fill-current" />
            Launch {mockSize}-Question Mock
          </button>
        </section>

        {/* Mode 3: Weak-Area / Missed Retry */}
        <section className="rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="font-mono-num text-[11px] font-semibold uppercase tracking-wide text-[#A66E1B]">
                Mode 03
              </div>
              <h2 className="font-editorial text-xl font-semibold text-[#181715]">
                Weak-Area &amp; Missed Retry
              </h2>
            </div>
            <RotateCcw className="h-5 w-5 text-[#A66E1B]" />
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#5C574F]">
            {missedQuestions.length > 0
              ? `You currently have ${missedQuestions.length} missed question(s) queued for retry.`
              : 'Zero missed questions right now! Drill unmastered or Challenging items to sharpen weak spots.'}
          </p>

          <button
            type="button"
            onClick={() =>
              startSession(
                'retry',
                missedQuestions.length > 0
                  ? 'Missed Questions Retry'
                  : 'Unmastered Weak-Area Drill',
                weakestQuestions,
              )
            }
            className="mt-3 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border border-[#181715] bg-[#181715] px-4 text-sm font-semibold text-[#FBF9F5] active:scale-[0.99]"
          >
            <RotateCcw className="h-4 w-4" />
            {missedQuestions.length > 0
              ? `Retry ${missedQuestions.length} Missed Questions`
              : `Drill ${weakestQuestions.length} Recommended Questions`}
          </button>
        </section>

        {/* Mode 4: Bookmarks Quick Launch */}
        {bookmarkedQuestions.length > 0 && (
          <section className="rounded-3xl border border-[#A66E1B]/30 bg-[#F7EFE0] p-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-editorial text-lg font-semibold text-[#181715]">
                  Bookmarked Tutor Set ({bookmarkedQuestions.length})
                </h2>
                <p className="text-xs text-[#5C574F]">
                  Practice questions you starred for last-minute revision.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  startSession(
                    'retry',
                    'Bookmarked Set',
                    shuffleArray(bookmarkedQuestions),
                  )
                }
                className="min-h-[42px] rounded-xl bg-[#A66E1B] px-4 text-xs font-semibold text-[#FBF9F5]"
              >
                Practice
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
