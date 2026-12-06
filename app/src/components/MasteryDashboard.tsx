import React, { useMemo, useState } from 'react';
import {
  Award,
  BookmarkCheck,
  Flame,
  RotateCcw,
  ShieldCheck,
  Trash2,
  AlertTriangle,
  Smartphone,
} from 'lucide-react';
import { LAB_BY_ID, LAB_SHEETS } from '../data/labs';
import { QUESTION_BY_ID, getQuestionsByLab } from '../data/questions';
import type { QuizQuestion, UserProgress } from '../types/maths';
import { MathText } from './MathText';

interface MasteryDashboardProps {
  progress: UserProgress;
  onStartRetry: () => void;
  onStartLabQuiz: (labId: string) => void;
  onToggleBookmark: (questionId: string) => void;
  onResetProgress: () => void;
}

export const MasteryDashboard: React.FC<MasteryDashboardProps> = ({
  progress,
  onStartRetry,
  onStartLabQuiz,
  onToggleBookmark,
  onResetProgress,
}) => {
  const [reviewFilter, setReviewFilter] = useState<'missed' | 'bookmarked'>('missed');
  const [confirmReset, setConfirmReset] = useState(false);

  const overallAccuracy =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : 0;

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

  const activeReviewList =
    reviewFilter === 'missed' ? missedQuestions : bookmarkedQuestions;

  return (
    <div className="mx-auto max-w-2xl px-4 pb-28 pt-4 safe-top">
      <header className="mb-5 border-b border-[#E5DEC9] pb-4">
        <span className="font-mono-num inline-flex items-center gap-1.5 rounded-full border border-[#E5DEC9] bg-[#F4EFE6] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-[#2D5A43]">
          <ShieldCheck className="h-3.5 w-3.5" />
          Stored Offline On Device
        </span>
        <h1 className="font-editorial mt-2.5 text-[28px] font-semibold leading-tight text-[#181715]">
          Progress &amp; Mastery
        </h1>
        <p className="mt-1 text-sm text-[#5C574F]">
          Accuracy per lab sheet, active study streak, missed queue, and starred questions persisted locally.
        </p>
      </header>

      {/* Top KPI Grid */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-3.5">
          <div className="flex items-center gap-1.5 text-xs text-[#5C574F]">
            <Award className="h-3.5 w-3.5 text-[#2D5A43]" />
            Accuracy
          </div>
          <div className="font-mono-num mt-1 text-2xl font-bold text-[#181715]">
            {overallAccuracy}%
          </div>
          <div className="font-mono-num text-[11px] text-[#5C574F]">
            {progress.totalCorrect}/{progress.totalAnswered} hits
          </div>
        </div>

        <div className="rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-3.5">
          <div className="flex items-center gap-1.5 text-xs text-[#5C574F]">
            <Flame className="h-3.5 w-3.5 text-[#B84A2E]" />
            Streak
          </div>
          <div className="font-mono-num mt-1 text-2xl font-bold text-[#B84A2E]">
            {progress.currentStreak}
          </div>
          <div className="font-mono-num text-[11px] text-[#5C574F]">
            Best: {progress.bestStreak}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-3.5">
          <div className="flex items-center gap-1.5 text-xs text-[#5C574F]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#A66E1B]" />
            Mastered
          </div>
          <div className="font-mono-num mt-1 text-2xl font-bold text-[#181715]">
            {progress.masteredIds.length}
          </div>
          <div className="font-mono-num text-[11px] text-[#5C574F]">
            of 60 Qs
          </div>
        </div>
      </div>

      {/* Per-Lab Mastery Breakdown */}
      <section className="mt-6">
        <div className="mb-2.5 flex items-center justify-between">
          <h2 className="font-editorial text-lg font-semibold text-[#181715]">
            Per-Lab Accuracy &amp; Mastery
          </h2>
          {missedQuestions.length > 0 && (
            <button
              type="button"
              onClick={onStartRetry}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#B84A2E] px-3 text-xs font-semibold text-[#FBF9F5]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Retry {missedQuestions.length} Missed
            </button>
          )}
        </div>

        <div className="space-y-2 rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-3.5">
          {LAB_SHEETS.map((lab) => {
            const st = progress.labStats[lab.id];
            const totalQs = getQuestionsByLab(lab.id).length;
            const mastered = getQuestionsByLab(lab.id).filter((q) =>
              progress.masteredIds.includes(q.id),
            ).length;
            const acc =
              st && st.answered > 0
                ? Math.round((st.correct / st.answered) * 100)
                : 0;
            const barColor =
              !st || st.answered === 0
                ? 'bg-[#E5DEC9]'
                : acc >= 75
                  ? 'bg-[#2D5A43]'
                  : acc >= 50
                    ? 'bg-[#A66E1B]'
                    : 'bg-[#B84A2E]';

            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => onStartLabQuiz(lab.id)}
                className="block w-full rounded-xl p-2 text-left transition-colors hover:bg-[#FBF9F5]/80"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="truncate font-medium text-[#181715]">
                    <span className="font-mono-num mr-1.5 text-[#5C574F]">
                      {String(lab.order).padStart(2, '0')}
                    </span>
                    {lab.shortTitle}
                  </span>
                  <span className="font-mono-num shrink-0 text-[11px] font-semibold text-[#5C574F]">
                    {mastered}/{totalQs} ·{' '}
                    {st && st.answered > 0 ? `${acc}%` : 'Unattempted'}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E5DEC9]">
                  <div
                    className={`h-full rounded-full transition-all ${barColor}`}
                    style={{
                      width:
                        st && st.answered > 0 ? `${Math.max(acc, 6)}%` : '0%',
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Missed & Bookmarked Review Drawer */}
      <section className="mt-6">
        <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-1">
          <button
            type="button"
            onClick={() => setReviewFilter('missed')}
            className={`min-h-[42px] rounded-xl text-xs font-semibold transition-colors ${
              reviewFilter === 'missed'
                ? 'border border-[#E5DEC9] bg-[#FBF9F5] text-[#B84A2E]'
                : 'text-[#5C574F]'
            }`}
          >
            Missed Queue ({missedQuestions.length})
          </button>
          <button
            type="button"
            onClick={() => setReviewFilter('bookmarked')}
            className={`min-h-[42px] rounded-xl text-xs font-semibold transition-colors ${
              reviewFilter === 'bookmarked'
                ? 'border border-[#E5DEC9] bg-[#FBF9F5] text-[#A66E1B]'
                : 'text-[#5C574F]'
            }`}
          >
            Bookmarked ({bookmarkedQuestions.length})
          </button>
        </div>

        <div className="mt-3 space-y-2.5">
          {activeReviewList.length === 0 ? (
            <div className="rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-6 text-center text-sm text-[#5C574F]">
              {reviewFilter === 'missed'
                ? 'No missed questions pending. Wrong answers from any quiz appear here automatically.'
                : 'No bookmarked questions yet. Tap the bookmark icon during a quiz to save hard problems.'}
            </div>
          ) : (
            activeReviewList.map((q) => (
              <div
                key={q.id}
                className="rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-3.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono-num font-semibold text-[#B84A2E]">
                    {LAB_BY_ID[q.labId]?.sheetLabel} · {q.sourceRef}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(q.id)}
                    aria-label="Toggle bookmark"
                    className="inline-flex min-h-[32px] items-center gap-1 rounded-lg px-2 text-[#A66E1B] hover:bg-[#F7EFE0]"
                  >
                    <BookmarkCheck className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#181715]">
                  <MathText text={q.prompt} />
                </p>
                <div className="mt-2 rounded-xl border border-[#2D5A43]/25 bg-[#E5EFE9] px-3 py-2 text-xs text-[#181715]">
                  <span className="font-semibold text-[#2D5A43]">Answer: </span>
                  <MathText text={q.correctAnswer} />
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Offline & APK Info + Reset */}
      <section className="mt-6 rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-4">
        <div className="flex items-start gap-3">
          <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-[#5C574F]" />
          <div className="flex-1 text-xs leading-relaxed text-[#5C574F]">
            <div className="font-semibold text-[#181715]">
              Android APK Offline Bundle (
              <code className="font-mono-num text-[11px]">com.nst.mathslab</code>)
            </div>
            <p className="mt-1">
              All 12 PDF sheets, KaTeX math fonts, and quiz progress are packaged locally with Capacitor Preferences—zero internet required during lab sessions or exams.
            </p>
          </div>
        </div>

        <div className="mt-4 border-t border-[#E5DEC9] pt-3">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#B84A2E]"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Reset Local Study Data
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B84A2E]">
                <AlertTriangle className="h-4 w-4" />
                Clear all streaks &amp; stats?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="min-h-[36px] rounded-lg bg-[#B84A2E] px-3 text-xs font-semibold text-[#FBF9F5]"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[36px] rounded-lg border border-[#E5DEC9] bg-[#FBF9F5] px-3 text-xs font-medium text-[#181715]"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
