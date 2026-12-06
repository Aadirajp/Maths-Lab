import { useEffect, useState } from 'react';
import { Navbar, type WebTab } from './components/Navbar';
import { LabExplorer } from './components/LabExplorer';
import {
  TimedTestSuite,
  type TimedLaunchPreset,
} from './components/TimedTestSuite';
import { AiAnswerChecker } from './components/AiAnswerChecker';
import {
  loadWebProgress,
  recordWebAttempts,
  saveWebProgress,
  type WebProgress,
} from './utils/webStorage';
import type { QuizQuestion } from './types/maths';

export function App() {
  const [activeTab, setActiveTab] = useState<WebTab>('explorer');
  const [progress, setProgress] = useState<WebProgress>(() => loadWebProgress());
  const [timedLaunchPreset, setTimedLaunchPreset] =
    useState<TimedLaunchPreset | null>(null);
  const [checkerQuestionId, setCheckerQuestionId] = useState<string | null>(
    null,
  );

  useEffect(() => {
    saveWebProgress(progress);
  }, [progress]);

  const handleLaunchLabSprint = (labId: string) => {
    setTimedLaunchPreset({ nonce: Date.now(), labId });
    setActiveTab('timed');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendToChecker = (questionId: string) => {
    setCheckerQuestionId(questionId);
    setActiveTab('checker');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordSession = (
    presetLabel: string,
    attempts: { question: QuizQuestion; isCorrect: boolean }[],
    avgSecondsPerQ: number,
  ) => {
    const correctCount = attempts.filter((a) => a.isCorrect).length;
    setProgress((prev) =>
      recordWebAttempts(prev, attempts, {
        id: `${Date.now()}`,
        presetLabel,
        total: attempts.length,
        correct: correctCount,
        avgSecondsPerQ: Math.round(avgSecondsPerQ * 10) / 10,
        completedAt: new Date().toISOString(),
      }),
    );
  };

  return (
    <div className="min-h-dvh bg-[#FBF9F5] text-[#181715]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        progress={progress}
      />

      <main className="pb-12">
        {activeTab === 'explorer' && (
          <LabExplorer
            progress={progress}
            onLaunchLabSprint={handleLaunchLabSprint}
            onSendQuestionToChecker={handleSendToChecker}
          />
        )}

        {activeTab === 'timed' && (
          <TimedTestSuite
            launchPreset={timedLaunchPreset}
            onRecordSession={handleRecordSession}
            onSendQuestionToChecker={handleSendToChecker}
          />
        )}

        {activeTab === 'checker' && (
          <AiAnswerChecker preselectedQuestionId={checkerQuestionId} />
        )}
      </main>
    </div>
  );
}

export default App;
