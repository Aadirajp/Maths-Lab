import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Timer, ScanSearch } from 'lucide-react';
import type { WebProgress } from '../utils/webStorage';

export type WebTab = 'explorer' | 'timed' | 'checker';

interface NavbarProps {
  activeTab: WebTab;
  onSelectTab: (tab: WebTab) => void;
  progress: WebProgress;
}

const TABS: {
  id: WebTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'explorer', label: 'Lab Explorer', icon: BookOpen },
  { id: 'timed', label: 'Timed Tests', icon: Timer },
  { id: 'checker', label: 'AI Answer Checker', icon: ScanSearch },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  progress,
}) => {
  const accuracy =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : null;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DEC9] bg-[#FBF9F5]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onSelectTab('explorer')}
          className="flex items-center gap-3 text-left"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B84A39] text-lg font-bold text-[#FBF9F5] shadow-xs">
            &Sigma;
          </span>
          <div>
            <div className="font-editorial text-xl font-semibold leading-none text-[#181715]">
              NST Maths Lab
            </div>
            <div className="font-mono-num mt-1 text-[11px] uppercase tracking-wider text-[#5C574F]">
              12 Lab Sheets · Web Studio
            </div>
          </div>
        </button>

        {/* Navigation Tabs */}
        <nav
          aria-label="Main navigation"
          className="order-3 flex w-full items-center gap-1 rounded-2xl border border-[#E5DEC9] bg-[#F4EFE6] p-1 md:order-2 md:w-auto"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`relative flex flex-1 items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors md:flex-initial sm:text-sm ${
                  active ? 'text-[#181715]' : 'text-[#5C574F] hover:text-[#181715]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="web-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl border border-[#E5DEC9] bg-[#FBF9F5] shadow-2xs"
                  />
                )}
                <Icon
                  className={`relative z-10 h-4 w-4 ${
                    active ? 'text-[#B84A39]' : 'text-[#5C574F]'
                  }`}
                />
                <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Telemetry Pill */}
        <div className="order-2 flex items-center gap-2 md:order-3">
          <div className="font-mono-num rounded-xl border border-[#E5DEC9] bg-[#F4EFE6] px-3 py-1.5 text-xs text-[#5C574F]">
            <span className="font-semibold text-[#2E5A44]">
              {progress.masteredIds.length}/60
            </span>{' '}
            mastered
            {accuracy !== null ? ` · ${accuracy}%` : ''}
          </div>
        </div>
      </div>
    </header>
  );
};
