import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  X,
  ArrowLeft,
  Timer,
  BookOpen,
  Lightbulb,
  AlertTriangle,
  CheckCircle2,
  ScanSearch,
  ChevronRight,
} from 'lucide-react';
import { LAB_BY_ID, LAB_SHEETS } from '../data/labs';
import { getQuestionsByLab } from '../data/questions';
import type { LabSheet } from '../types/maths';
import type { WebProgress } from '../utils/webStorage';
import { DisplayFormula, MathText } from './MathText';

interface LabExplorerProps {
  progress: WebProgress;
  onLaunchLabSprint: (labId: string) => void;
  onSendQuestionToChecker: (questionId: string) => void;
}

export const LabExplorer: React.FC<LabExplorerProps> = ({
  progress,
  onLaunchLabSprint,
  onSendQuestionToChecker,
}) => {
  const [query, setQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [selectedOrder, setSelectedOrder] = useState<number | 'All'>('All');
  const [openLabId, setOpenLabId] = useState<string | null>(null);

  const topics = useMemo(
    () => ['All', ...Array.from(new Set(LAB_SHEETS.map((l) => l.topicTag)))],
    [],
  );

  const filteredLabs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LAB_SHEETS.filter((lab) => {
      if (selectedOrder !== 'All' && lab.order !== selectedOrder) return false;
      if (selectedTopic !== 'All' && lab.topicTag !== selectedTopic) return false;
      if (!q) return true;
      const haystack = [
        String(lab.order),
        `lab ${lab.order}`,
        lab.sheetLabel,
        lab.pdfHeaderTitle,
        lab.title,
        lab.topicTag,
        lab.overview,
        ...lab.coreConcepts,
        ...lab.keyFormulas.flatMap((f) => [f.label, f.expression, f.notes ?? '']),
        ...lab.workedExamples.flatMap((w) => [w.title, w.problem, w.sourceRef]),
        ...lab.pitfalls.flatMap((p) => [p.title, p.explanation]),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, selectedTopic, selectedOrder]);

  if (openLabId && LAB_BY_ID[openLabId]) {
    const lab = LAB_BY_ID[openLabId];
    const labQuestions = getQuestionsByLab(lab.id);
    const masteredCount = labQuestions.filter((q) =>
      progress.masteredIds.includes(q.id),
    ).length;

    return (
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DEC9] pb-4">
          <button
            type="button"
            onClick={() => setOpenLabId(null)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E5DEC9] bg-[#F4EFE6] px-4 py-2.5 text-sm font-semibold text-[#181715] hover:bg-[#EFE8DC]"
          >
            <ArrowLeft className="h-4 w-4" />
            All 12 Lab Sheets
          </button>

          <button
            type="button"
            onClick={() => onLaunchLabSprint(lab.id)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#B84A39] px-5 py-2.5 text-sm font-semibold text-[#FBF9F5] shadow-xs hover:bg-[#A33E2F]"
          >
            <Timer className="h-4 w-4" />
            Start Timed Drill on This Lab
          </button>
        </div>

        {/* Lab Header */}
        <div className="mb-8 rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-num rounded-lg border border-[#E5DEC9] bg-[#FBF9F5] px-2.5 py-1 text-xs font-semibold text-[#B84A39]">
              {lab.sheetLabel}
            </span>
            <span className="rounded-lg border border-[#E5DEC9] bg-[#FBF9F5] px-2.5 py-1 text-xs font-medium text-[#5C574F]">
              {lab.topicTag}
            </span>
            <span className="font-mono-num ml-auto text-xs font-semibold text-[#2E5A44]">
              {masteredCount}/{labQuestions.length} mastered
            </span>
          </div>

          <h1 className="font-editorial mt-3 text-3xl font-semibold leading-tight text-[#181715]">
            {lab.title}
          </h1>
          <p className="font-mono-num mt-1 text-xs text-[#5C574F]">
            PDF Source: {lab.pdfHeaderTitle}
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#5C574F]">
            {lab.overview}
          </p>

          <div className="mt-4 flex flex-wrap gap-3 text-xs">
            <span className="font-mono-num rounded-lg bg-[#E5EFE9] px-3 py-1 font-semibold text-[#2E5A44]">
              {lab.problemCounts.easy} Easy
            </span>
            <span className="font-mono-num rounded-lg bg-[#F7EFE0] px-3 py-1 font-semibold text-[#A66E1B]">
              {lab.problemCounts.medium} Medium
            </span>
            <span className="font-mono-num rounded-lg bg-[#F7E8E3] px-3 py-1 font-semibold text-[#B84A39]">
              {lab.problemCounts.challenging} Challenging
            </span>
          </div>
        </div>

        {/* Two-column desktop layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left column: Concepts + Formulas */}
          <div className="space-y-6 lg:col-span-5">
            <section>
              <h2 className="font-editorial flex items-center gap-2 text-xl font-semibold text-[#181715]">
                <BookOpen className="h-5 w-5 text-[#B84A39]" />
                Core Concepts
              </h2>
              <ul className="mt-3 space-y-2.5">
                {lab.coreConcepts.map((c, i) => (
                  <li
                    key={i}
                    className="flex gap-3 rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-3.5 text-sm leading-relaxed text-[#181715]"
                  >
                    <span className="font-mono-num mt-0.5 text-xs font-semibold text-[#B84A39]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 flex-1">
                      <MathText text={c} />
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-editorial flex items-center gap-2 text-xl font-semibold text-[#181715]">
                <Lightbulb className="h-5 w-5 text-[#A66E1B]" />
                Key Formulas &amp; Methods
              </h2>
              <div className="mt-3 space-y-3">
                {lab.keyFormulas.map((f, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-4"
                  >
                    <div className="text-xs font-semibold uppercase tracking-wide text-[#5C574F]">
                      {f.label}
                    </div>
                    <div className="mt-2 rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] px-3 py-2.5">
                      <DisplayFormula expression={f.expression} />
                    </div>
                    {f.notes && (
                      <p className="mt-2 text-xs leading-relaxed text-[#5C574F]">
                        <MathText text={f.notes} />
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-editorial flex items-center gap-2 text-xl font-semibold text-[#181715]">
                <AlertTriangle className="h-5 w-5 text-[#A66E1B]" />
                Exam Pitfalls
              </h2>
              <div className="mt-3 space-y-3">
                {lab.pitfalls.map((p, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-[#A66E1B]/30 bg-[#F7EFE0] p-4"
                  >
                    <div className="font-mono-num text-[11px] font-semibold text-[#A66E1B]">
                      {p.sourceRef}
                    </div>
                    <h3 className="mt-0.5 text-sm font-semibold text-[#181715]">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C574F]">
                      <MathText text={p.explanation} />
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right column: Worked Examples + Lab Practice Questions */}
          <div className="space-y-6 lg:col-span-7">
            <section>
              <h2 className="font-editorial text-xl font-semibold text-[#181715]">
                Step-by-Step Worked Examples
              </h2>
              <div className="mt-3 space-y-4">
                {lab.workedExamples.map((ex) => (
                  <article
                    key={ex.id}
                    className="overflow-hidden rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DEC9] bg-[#EFE8DC]/70 px-4 py-3">
                      <div>
                        <span className="font-mono-num text-[11px] font-semibold text-[#B84A39]">
                          {ex.sourceRef}
                        </span>
                        <h3 className="font-editorial text-lg font-semibold text-[#181715]">
                          {ex.title}
                        </h3>
                      </div>
                      <span className="rounded-full border border-[#E5DEC9] bg-[#FBF9F5] px-2.5 py-0.5 text-xs font-medium text-[#5C574F]">
                        {ex.difficulty}
                      </span>
                    </div>

                    <div className="p-4">
                      <div className="rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] p-3.5 text-sm leading-relaxed text-[#181715]">
                        <MathText text={ex.problem} />
                      </div>

                      <ol className="mt-3.5 space-y-2 text-sm leading-relaxed text-[#181715]">
                        {ex.steps.map((step, sIdx) => (
                          <li key={sIdx} className="flex gap-2.5">
                            <span className="font-mono-num mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFE8DC] text-[11px] font-semibold text-[#5C574F]">
                              {sIdx + 1}
                            </span>
                            <div className="min-w-0 flex-1">
                              <MathText text={step} />
                            </div>
                          </li>
                        ))}
                      </ol>

                      <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#2E5A44]/25 bg-[#E5EFE9] px-3.5 py-2.5 text-sm font-medium text-[#181715]">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2E5A44]" />
                        <div className="min-w-0 flex-1">
                          <span className="mr-1.5 text-xs font-semibold uppercase tracking-wide text-[#2E5A44]">
                            Result:
                          </span>
                          <MathText text={ex.finalAnswer} />
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Practice Bank Preview with AI Checker Hook */}
            <section>
              <h2 className="font-editorial text-xl font-semibold text-[#181715]">
                Practice Questions in {lab.sheetLabel}
              </h2>
              <div className="mt-3 space-y-2.5">
                {labQuestions.map((q, idx) => (
                  <div
                    key={q.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-4 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono-num font-semibold text-[#181715]">
                          #{idx + 1}
                        </span>
                        <span className="font-mono-num text-[#B84A39]">
                          {q.sourceRef}
                        </span>
                        <span className="rounded bg-[#FBF9F5] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#5C574F] border border-[#E5DEC9]">
                          {q.difficulty}
                        </span>
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-sm text-[#181715]">
                        <MathText text={q.prompt} />
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSendQuestionToChecker(q.id)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] px-3 py-2 text-xs font-semibold text-[#181715] hover:border-[#B84A39] hover:text-[#B84A39]"
                    >
                      <ScanSearch className="h-3.5 w-3.5" />
                      Check Handwritten Work
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      {/* Editorial Hero */}
      <section className="mb-6 rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono-num inline-flex items-center rounded-full border border-[#E5DEC9] bg-[#FBF9F5] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#B84A39]">
              Source-Grounded Syllabus · 12 PDF Sheets
            </span>
            <h1 className="font-editorial mt-3 text-3xl font-semibold leading-tight text-[#181715] sm:text-4xl">
              Maths Lab Sheets Explorer
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5C574F]">
              Browse every lab summary, core formula, step-by-step derivation, and common exam pitfall extracted verbatim from your semester PDF sheets.
            </p>
          </div>
          <div className="font-mono-num flex items-center gap-4 text-xs text-[#5C574F]">
            <div className="rounded-2xl border border-[#E5DEC9] bg-[#FBF9F5] px-4 py-2.5 text-center">
              <div className="text-lg font-bold text-[#181715]">12</div>
              <div>Labs</div>
            </div>
            <div className="rounded-2xl border border-[#E5DEC9] bg-[#FBF9F5] px-4 py-2.5 text-center">
              <div className="text-lg font-bold text-[#2E5A44]">60</div>
              <div>Drills</div>
            </div>
          </div>
        </div>

        {/* Search + Lab Number + Topic Filter */}
        <div className="mt-6 space-y-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C574F]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by lab number, topic, formula (e.g., Vieta, Luhn, Euclid, asymptote)..."
              className="w-full rounded-2xl border border-[#E5DEC9] bg-[#FBF9F5] py-3 pl-11 pr-10 text-sm text-[#181715] placeholder:text-[#5C574F]/70 focus:border-[#B84A39] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#5C574F] hover:bg-[#EFE8DC]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Lab Number Quick Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono-num mr-1 text-[11px] font-semibold uppercase text-[#5C574F]">
              Lab #:
            </span>
            <button
              type="button"
              onClick={() => setSelectedOrder('All')}
              className={`font-mono-num rounded-lg border px-2.5 py-1 text-xs font-medium ${
                selectedOrder === 'All'
                  ? 'border-[#181715] bg-[#181715] text-[#FBF9F5]'
                  : 'border-[#E5DEC9] bg-[#FBF9F5] text-[#5C574F]'
              }`}
            >
              All
            </button>
            {LAB_SHEETS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setSelectedOrder(l.order)}
                className={`font-mono-num rounded-lg border px-2.5 py-1 text-xs font-medium ${
                  selectedOrder === l.order
                    ? 'border-[#B84A39] bg-[#B84A39] text-[#FBF9F5]'
                    : 'border-[#E5DEC9] bg-[#FBF9F5] text-[#5C574F] hover:text-[#181715]'
                }`}
              >
                {String(l.order).padStart(2, '0')}
              </button>
            ))}
          </div>

          {/* Topic Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  selectedTopic === topic
                    ? 'border-[#181715] bg-[#181715] text-[#FBF9F5]'
                    : 'border-[#E5DEC9] bg-[#FBF9F5] text-[#5C574F] hover:text-[#181715]'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lab Cards Grid */}
      {filteredLabs.length === 0 ? (
        <div className="rounded-3xl border border-[#E5DEC9] bg-[#F4EFE6] p-10 text-center">
          <p className="font-editorial text-xl font-semibold text-[#181715]">
            No lab sheets matched your filter
          </p>
          <p className="mt-1 text-sm text-[#5C574F]">
            Reset filters or search another term.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedTopic('All');
              setSelectedOrder('All');
            }}
            className="mt-4 rounded-xl bg-[#B84A39] px-5 py-2.5 text-sm font-semibold text-[#FBF9F5]"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredLabs.map((lab, idx) => (
            <LabGridCard
              key={lab.id}
              lab={lab}
              index={idx}
              progress={progress}
              onOpen={() => setOpenLabId(lab.id)}
              onStartSprint={() => onLaunchLabSprint(lab.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface LabGridCardProps {
  lab: LabSheet;
  index: number;
  progress: WebProgress;
  onOpen: () => void;
  onStartSprint: () => void;
}

const LabGridCard: React.FC<LabGridCardProps> = ({
  lab,
  index,
  progress,
  onOpen,
  onStartSprint,
}) => {
  const qs = getQuestionsByLab(lab.id);
  const mastered = qs.filter((q) => progress.masteredIds.includes(q.id)).length;
  const st = progress.labStats[lab.id];
  const acc =
    st && st.answered > 0 ? Math.round((st.correct / st.answered) * 100) : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: Math.min(index * 0.025, 0.2) }}
      className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6]"
    >
      <button
        type="button"
        onClick={onOpen}
        className="flex-1 p-5 text-left transition-colors hover:bg-[#EFE8DC]"
      >
        <div className="flex items-start justify-between gap-2">
          <span className="font-mono-num flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] text-sm font-semibold text-[#181715]">
            {String(lab.order).padStart(2, '0')}
          </span>
          <span className="font-mono-num rounded-full border border-[#E5DEC9] bg-[#FBF9F5] px-2.5 py-0.5 text-[11px] font-medium text-[#5C574F]">
            {lab.topicTag}
          </span>
        </div>

        <div className="font-mono-num mt-3 text-[11px] font-semibold uppercase tracking-wide text-[#B84A39]">
          {lab.sheetLabel}
        </div>
        <h2 className="font-editorial mt-1 text-xl font-semibold leading-snug text-[#181715]">
          {lab.title}
        </h2>
        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#5C574F]">
          {lab.overview}
        </p>

        <div className="mt-4 flex items-center justify-between text-xs">
          <span className="font-mono-num text-[#5C574F]">
            {lab.keyFormulas.length} formulas · {lab.workedExamples.length} examples
          </span>
          <span className="flex items-center gap-0.5 font-semibold text-[#181715]">
            Open <ChevronRight className="h-4 w-4 text-[#5C574F]" />
          </span>
        </div>
      </button>

      <div className="flex items-center justify-between border-t border-[#E5DEC9] bg-[#FBF9F5]/75 px-4 py-2.5">
        <span
          className={`font-mono-num text-[11px] font-semibold ${
            acc === null
              ? 'text-[#5C574F]'
              : acc >= 75
                ? 'text-[#2E5A44]'
                : 'text-[#A66E1B]'
          }`}
        >
          {mastered}/{qs.length} Qs{acc !== null ? ` · ${acc}%` : ''}
        </span>
        <button
          type="button"
          onClick={onStartSprint}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#B84A39] px-3 py-1.5 text-xs font-semibold text-[#FBF9F5] hover:bg-[#A33E2F]"
        >
          <Timer className="h-3.5 w-3.5" />
          Timed Drill
        </button>
      </div>
    </motion.article>
  );
};
