import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Target, Award } from 'lucide-react';

export type AppTab = 'labs' | 'quiz' | 'mastery';

interface BottomNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  missedCount: number;
}

const NAV_ITEMS: { id: AppTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'labs', label: 'Lab Sheets', icon: BookOpen },
  { id: 'quiz', label: 'Practice Quiz', icon: Target },
  { id: 'mastery', label: 'Mastery', icon: Award },
];

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  missedCount,
}) => {
  return (
    <nav
      aria-label="Primary Navigation"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-[#E5DEC9] bg-[#FBF9F5]/95 backdrop-blur-md safe-bottom"
    >
      <div className="mx-auto flex max-w-2xl items-center justify-around px-3 pt-2 pb-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className="relative flex min-h-[52px] min-w-[88px] flex-col items-center justify-center rounded-2xl px-4 py-1.5 transition-colors active:scale-[0.97]"
            >
              {isActive && (
                <motion.span
                  layoutId="bottom-nav-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-2xl bg-[#F4EFE6] border border-[#E5DEC9]"
                />
              )}
              <span className="relative z-10 flex items-center gap-1">
                <Icon
                  className={`h-5 w-5 transition-colors ${
                    isActive ? 'text-[#B84A2E]' : 'text-[#5C574F]'
                  }`}
                />
                {item.id === 'mastery' && missedCount > 0 && (
                  <span className="font-mono-num -mt-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B84A2E] px-1 text-[10px] font-semibold text-[#FBF9F5]">
                    {missedCount}
                  </span>
                )}
              </span>
              <span
                className={`relative z-10 mt-1 text-[11px] font-medium tracking-tight transition-colors ${
                  isActive ? 'text-[#181715]' : 'text-[#5C574F]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
