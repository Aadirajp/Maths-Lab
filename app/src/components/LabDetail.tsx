import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Play,
  AlertTriangle,
  BookmarkCheck,
  CheckCircle2,
  BookOpen,
  Lightbulb,
} from 'lucide-react';
import { LAB_BY_ID } from '../data/labs';
import { getQuestionsByLab } from '../data/questions';
import type { UserProgress } from '../types/maths';
import { DisplayFormula, MathText } from './MathText';

interface LabDetailProps {
  labId: string;
  progress: UserProgress;
  onBack: () => void;
  onStartQuiz: (labId: string) => void;
}

type DetailTab = 'notes' | 'examples' | 'pitfalls';

export const LabDetail: React.FC<LabDetailProps> = ({
  labId,
  progress,
  onBack,
  onStartQuiz,
}) => {
  const lab = LAB_BY_ID[labId];
  const [sectionTab, setSectionTab] = useState<DetailTab>('notes');

  if (!lab) return null;

  const labQuestions = getQuestionsByLab(lab.id);
  const masteredCount = labQuestions.filter((q) =>
    progress.masteredIds.includes(q.id),
  ).length;

  return (
    <div className="mx-auto max-w-2xl pb-28">
      {/* Sticky Top Header */}
      <div className="sticky top-0 z-30 border-b border-[#E5DEC9] bg-[#FBF9F5]/95 px-4 py-3 backdrop-blur-md safe-top">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E5DEC9] bg-[#F4EFE6] px-3 text-sm font-medium text-[#181715] active:scale-[0.98]"
          >
            <ArrowLeft className="h-4 w-4" />
            All Labs
          </button>

          <button
            type="button"
            onClick={() => onStartQuiz(lab.id)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#B84A2E] px-4 text-sm font-semibold text-[#FBF9F5] shadow-xs active:scale-[0.98]"
          >
            <Play className="h-4 w-4 fill-current" />
            Start Lab Quiz ({labQuestions.length})
          </button>
        </div>
      </div>

      {/* Lab Masthead */}
      <div className="px-4 pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-num rounded-lg border border-[#E5DEC9] bg-[#F4EFE6] px-2.5 py-0.5 text-xs font-semibold text-[#B84A2E]">
            {lab.sheetLabel}
          </span>
          <span className="rounded-lg border border-[#E5DEC9] bg-[#F4EFE6] px-2.5 py-0.5 text-xs font-medium text-[#5C574F]">
            {lab.topicTag}
          </span>
          <span className="font-mono-num ml-auto text-xs font-medium text-[#2D5A43]">
            {masteredCount}/{labQuestions.length} mastered
          </span>
        </div>

        <h1 className="font-editorial mt-3 text-[26px] font-semibold leading-tight text-[#181715]">
          {lab.title}
        </h1>
        <p className="font-mono-num mt-1 text-[11.5px] text-[#5C574F]">
          PDF Source: {lab.pdfHeaderTitle}
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-[#5C574F]">
          {lab.overview}
        </p>

        {/* Sheet Distribution Strip */}
        <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-3 text-center">
          <div>
            <div className="font-mono-num text-base font-semibold text-[#2D5A43]">
              {lab.problemCounts.easy}
            </div>
            <div className="text-[11px] font-medium text-[#5C574F]">Easy</div>
          </div>
          <div className="border-x border-[#E5DEC9]">
            <div className="font-mono-num text-base font-semibold text-[#A66E1B]">
              {lab.problemCounts.medium}
            </div>
            <div className="text-[11px] font-medium text-[#5C574F]">Medium</div>
          </div>
          <div>
            <div className="font-mono-num text-base font-semibold text-[#B84A2E]">
              {lab.problemCounts.challenging}
            </div>
            <div className="text-[11px] font-medium text-[#5C574F]">Challenging</div>
          </div>
        </div>

        {/* Segmented Tabs */}
        <div className="mt-5 grid grid-cols-3 gap-1 rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-1">
          {[
            { id: 'notes' as DetailTab, label: 'Formulas & Ideas' },
            { id: 'examples' as DetailTab, label: 'Examples' },
            { id: 'pitfalls' as DetailTab, label: 'Pitfalls & Drills' },
          ].map((tab) => {
            const active = sectionTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSectionTab(tab.id)}
                className={`min-h-[42px] rounded-xl px-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#FBF9F5] text-[#181715] shadow-xs border border-[#E5DEC9]'
                    : 'text-[#5C574F] hover:text-[#181715]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Body */}
        <AnimatePresence mode="wait">
          {sectionTab === 'notes' && (
            <motion.div
              key="notes"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="mt-5 space-y-5"
            >
              {/* Core Concepts */}
              <section>
                <h2 className="font-editorial flex items-center gap-2 text-lg font-semibold text-[#181715]">
                  <BookOpen className="h-4 w-4 text-[#B84A2E]" />
                  Core Concepts
                </h2>
                <ul className="mt-2.5 space-y-2">
                  {lab.coreConcepts.map((concept, idx) => (
                    <li
                      key={idx}
                      className="flex gap-2.5 rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-3.5 text-sm leading-relaxed text-[#181715]"
                    >
                      <span className="font-mono-num mt-0.5 text-xs font-semibold text-[#B84A2E]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <MathText text={concept} />
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Key Formulas */}
              <section>
                <h2 className="font-editorial flex items-center gap-2 text-lg font-semibold text-[#181715]">
                  <Lightbulb className="h-4 w-4 text-[#A66E1B]" />
                  Key Formulas &amp; Methods
                </h2>
                <div className="mt-2.5 space-y-3">
                  {lab.keyFormulas.map((formula, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-4"
                    >
                      <div className="text-xs font-semibold uppercase tracking-wide text-[#5C574F]">
                        {formula.label}
                      </div>
                      <div className="mt-2 rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] px-3 py-2.5">
                        <DisplayFormula expression={formula.expression} />
                      </div>
                      {formula.notes && (
                        <p className="mt-2 text-xs leading-relaxed text-[#5C574F]">
                          <MathText text={formula.notes} />
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            </motion.div>
          )}

          {sectionTab === 'examples' && (
            <motion.div
              key="examples"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="mt-5 space-y-4"
            >
              {lab.workedExamples.map((ex) => (
                <article
                  key={ex.id}
                  className="overflow-hidden rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6]"
                >
                  <div className="border-b border-[#E5DEC9] bg-[#EFE8DC]/70 px-4 py-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-num text-[11px] font-semibold text-[#B84A2E]">
                        {ex.sourceRef}
                      </span>
                      <span className="rounded-full border border-[#E5DEC9] bg-[#FBF9F5] px-2.5 py-0.5 text-[11px] font-medium text-[#5C574F]">
                        {ex.difficulty}
                      </span>
                    </div>
                    <h3 className="font-editorial mt-1 text-lg font-semibold text-[#181715]">
                      {ex.title}
                    </h3>
                  </div>

                  <div className="p-4">
                    <div className="rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] p-3.5 text-sm leading-relaxed text-[#181715]">
                      <MathText text={ex.problem} />
                    </div>

                    <div className="mt-3.5 space-y-2.5">
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#5C574F]">
                        Step-by-Step Derivation
                      </div>
                      {ex.steps.map((step, sIdx) => (
                        <div key={sIdx} className="flex gap-2.5 text-sm leading-relaxed text-[#181715]">
                          <span className="font-mono-num mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFE8DC] text-[11px] font-semibold text-[#5C574F]">
                            {sIdx + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            <MathText text={step} />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#2D5A43]/25 bg-[#E5EFE9] px-3.5 py-2.5 text-sm font-medium text-[#181715]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2D5A43]" />
                      <div className="min-w-0 flex-1">
                        <span className="mr-1.5 text-xs font-semibold uppercase tracking-wide text-[#2D5A43]">
                          Result:
                        </span>
                        <MathText text={ex.finalAnswer} />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          )}

          {sectionTab === 'pitfalls' && (
            <motion.div
              key="pitfalls"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="mt-5 space-y-5"
            >
              <section className="space-y-3">
                <h2 className="font-editorial flex items-center gap-2 text-lg font-semibold text-[#181715]">
                  <AlertTriangle className="h-4 w-4 text-[#A66E1B]" />
                  Lab &amp; Exam Pitfalls to Watch
                </h2>
                {lab.pitfalls.map((pitfall, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[#A66E1B]/30 bg-[#F7EFE0] p-4"
                  >
                    <div className="font-mono-num text-[11px] font-semibold text-[#A66E1B]">
                      {pitfall.sourceRef}
                    </div>
                    <h3 className="mt-0.5 text-sm font-semibold text-[#181715]">
                      {pitfall.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5C574F]">
                      <MathText text={pitfall.explanation} />
                    </p>
                  </div>
                ))}
              </section>

              <section className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h2 className="font-editorial text-lg font-semibold text-[#181715]">
                    Practice Set ({labQuestions.length} Questions)
                  </h2>
                  <button
                    type="button"
                    onClick={() => onStartQuiz(lab.id)}
                    className="min-h-[38px] rounded-xl bg-[#B84A2E] px-3.5 text-xs font-semibold text-[#FBF9F5]"
                  >
                    Launch Quiz
                  </button>
                </div>

                {labQuestions.map((q, idx) => {
                  const isMastered = progress.masteredIds.includes(q.id);
                  const isMissed = progress.missedIds.includes(q.id);
                  const isBookmarked = progress.bookmarkedIds.includes(q.id);
                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono-num font-semibold text-[#181715]">
                            #{idx + 1}
                          </span>
                          <span className="font-mono-num text-[#B84A2E]">
                            {q.sourceRef}
                          </span>
                          <span className="rounded bg-[#FBF9F5] px-1.5 py-0.5 text-[10px] font-medium uppercase text-[#5C574F] border border-[#E5DEC9]">
                            {q.type === 'error-spot' ? 'Error Spot' : q.type.toUpperCase()}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          {isBookmarked && (
                            <BookmarkCheck className="h-3.5 w-3.5 text-[#A66E1B]" />
                          )}
                          {isMastered && (
                            <span className="rounded-full bg-[#E5EFE9] px-2 py-0.5 text-[10px] font-semibold text-[#2D5A43]">
                              Mastered
                            </span>
                          )}
                          {isMissed && (
                            <span className="rounded-full bg-[#F7E8E3] px-2 py-0.5 text-[10px] font-semibold text-[#B84A2E]">
                              Needs Retry
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5C574F]">
                        <MathText text={q.prompt} />
                      </p>
                    </div>
                  );
                })}
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
