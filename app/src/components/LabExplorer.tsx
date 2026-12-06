import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, X, ChevronRight, Play, Sparkles, BookOpenCheck } from 'lucide-react';
import { LAB_SHEETS } from '../data/labs';
import { getQuestionsByLab } from '../data/questions';
import type { LabSheet, UserProgress } from '../types/maths';

interface LabExplorerProps {
  progress: UserProgress;
  onSelectLab: (labId: string) => void;
  onStartLabQuiz: (labId: string) => void;
}

export const LabExplorer: React.FC<LabExplorerProps> = ({
  progress,
  onSelectLab,
  onStartLabQuiz,
}) => {
  const [query, setQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>('All');

  const topics = useMemo(() => {
    const unique = Array.from(new Set(LAB_SHEETS.map((l) => l.topicTag)));
    return ['All', ...unique];
  }, []);

  const filteredLabs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LAB_SHEETS.filter((lab) => {
      if (selectedTopic !== 'All' && lab.topicTag !== selectedTopic) {
        return false;
      }
      if (!q) return true;
      const haystack = [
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
  }, [query, selectedTopic]);

  const totalMastered = progress.masteredIds.length;

  return (
    <div className="mx-auto max-w-2xl px-4 pb-28 pt-4 safe-top">
      {/* Editorial Masthead */}
      <header className="mb-5 border-b border-[#E5DEC9] pb-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-num inline-flex items-center gap-1.5 rounded-full border border-[#E5DEC9] bg-[#F4EFE6] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-[#5C574F]">
            <Sparkles className="h-3 w-3 text-[#B84A2E]" />
            NST Year 1 · Offline Ready
          </span>
          <span className="font-mono-num text-xs text-[#5C574F]">
            {totalMastered}/60 Mastered
          </span>
        </div>
        <h1 className="font-editorial mt-2.5 text-[28px] font-semibold leading-tight tracking-tight text-[#181715]">
          Maths Lab &amp; Field Notes
        </h1>
        <p className="mt-1 text-sm leading-relaxed text-[#5C574F]">
          All 12 lab sheets with verified formulas, worked derivations, and exam pitfalls extracted directly from your PDFs.
        </p>
      </header>

      {/* Search Bar */}
      <div className="relative mb-3">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C574F]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search lab, formula, Vieta, Luhn, asymptote..."
          aria-label="Search labs and formulas"
          className="min-h-[48px] w-full rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] pl-10 pr-10 text-sm text-[#181715] placeholder:text-[#5C574F]/70 focus:border-[#B84A2E] focus:bg-[#FBF9F5] focus:outline-none transition-colors"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-[#5C574F] hover:bg-[#EDE5D8]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Topic Filter Chips */}
      <div className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {topics.map((topic) => {
          const active = selectedTopic === topic;
          return (
            <button
              key={topic}
              type="button"
              onClick={() => setSelectedTopic(topic)}
              className={`shrink-0 min-h-[38px] rounded-full border px-3.5 text-xs font-medium transition-colors ${
                active
                  ? 'border-[#181715] bg-[#181715] text-[#FBF9F5]'
                  : 'border-[#E5DEC9] bg-[#F4EFE6] text-[#5C574F] hover:text-[#181715]'
              }`}
            >
              {topic}
            </button>
          );
        })}
      </div>

      {/* Lab Cards */}
      {filteredLabs.length === 0 ? (
        <div className="rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-8 text-center">
          <BookOpenCheck className="mx-auto h-8 w-8 text-[#5C574F]" />
          <p className="font-editorial mt-3 text-lg font-semibold text-[#181715]">
            No matching lab sheets
          </p>
          <p className="mt-1 text-sm text-[#5C574F]">
            Try clearing the topic filter or searching another keyword like &ldquo;gcd&rdquo; or &ldquo;circle&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedTopic('All');
            }}
            className="mt-4 min-h-[44px] rounded-xl bg-[#B84A2E] px-5 text-sm font-medium text-[#FBF9F5]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredLabs.map((lab, index) => (
            <LabCard
              key={lab.id}
              lab={lab}
              index={index}
              progress={progress}
              onSelect={() => onSelectLab(lab.id)}
              onStartQuiz={() => onStartLabQuiz(lab.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface LabCardProps {
  lab: LabSheet;
  index: number;
  progress: UserProgress;
  onSelect: () => void;
  onStartQuiz: () => void;
}

const LabCard: React.FC<LabCardProps> = ({
  lab,
  index,
  progress,
  onSelect,
  onStartQuiz,
}) => {
  const stats = progress.labStats[lab.id];
  const labQuestions = getQuestionsByLab(lab.id);
  const masteredInLab = labQuestions.filter((q) =>
    progress.masteredIds.includes(q.id),
  ).length;
  const accuracy =
    stats && stats.answered > 0
      ? Math.round((stats.correct / stats.answered) * 100)
      : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, delay: Math.min(index * 0.03, 0.24) }}
      className="overflow-hidden rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6]"
    >
      <button
        type="button"
        onClick={onSelect}
        className="w-full p-4 text-left transition-colors hover:bg-[#EFE8DC] active:bg-[#E9E0D1]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="font-mono-num flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] text-sm font-semibold text-[#181715]">
              {String(lab.order).padStart(2, '0')}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono-num text-[11px] font-medium uppercase tracking-wide text-[#B84A2E]">
                  {lab.sheetLabel}
                </span>
                <span className="text-[#E5DEC9]">•</span>
                <span className="text-[11px] font-medium text-[#5C574F]">
                  {lab.topicTag}
                </span>
              </div>
              <h2 className="font-editorial mt-0.5 text-[19px] font-semibold leading-snug text-[#181715]">
                {lab.title}
              </h2>
            </div>
          </div>
          <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-[#5C574F]" />
        </div>

        <p className="mt-2.5 line-clamp-2 text-[13.5px] leading-relaxed text-[#5C574F]">
          {lab.overview}
        </p>

        {/* Mastery bar + Counts */}
        <div className="mt-3.5 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-[#5C574F]">
            <span className="font-mono-num rounded-md bg-[#FBF9F5] px-2 py-0.5 border border-[#E5DEC9] text-[11px]">
              {lab.keyFormulas.length} formulas
            </span>
            <span className="font-mono-num rounded-md bg-[#FBF9F5] px-2 py-0.5 border border-[#E5DEC9] text-[11px]">
              {lab.workedExamples.length} examples
            </span>
          </div>
          <span
            className={`font-mono-num text-[11px] font-semibold ${
              accuracy === null
                ? 'text-[#5C574F]'
                : accuracy >= 75
                  ? 'text-[#2D5A43]'
                  : 'text-[#A66E1B]'
            }`}
          >
            {masteredInLab}/{labQuestions.length} Qs
            {accuracy !== null ? ` · ${accuracy}%` : ''}
          </span>
        </div>
      </button>

      {/* Bottom Action Strip */}
      <div className="flex items-center justify-between border-t border-[#E5DEC9] bg-[#FBF9F5]/65 px-4 py-2">
        <span className="font-mono-num truncate text-[11px] text-[#5C574F]">
          {lab.pdfHeaderTitle}
        </span>
        <button
          type="button"
          onClick={onStartQuiz}
          className="ml-2 inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl bg-[#B84A2E] px-3.5 text-xs font-semibold text-[#FBF9F5] shadow-xs transition-transform active:scale-[0.97]"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          Quiz ({labQuestions.length})
        </button>
      </div>
    </motion.article>
  );
};
