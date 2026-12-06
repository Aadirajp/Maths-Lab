import { useEffect, useState } from 'react';
import { BottomNav, type AppTab } from './components/BottomNav';
import { LabDetail } from './components/LabDetail';
import { LabExplorer } from './components/LabExplorer';
import { MasteryDashboard } from './components/MasteryDashboard';
import { QuizEngine, type QuizLaunchRequest } from './components/QuizEngine';
import {
  DEFAULT_PROGRESS,
  appendQuizSession,
  applyQuestionAttempt,
  clearAllProgress,
  loadProgress,
  saveProgress,
  toggleQuestionBookmark,
} from './utils/storage';
import type { UserProgress } from './types/maths';

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('labs');
  const [selectedLabId, setSelectedLabId] = useState<string | null>(null);
  const [progress, setProgress] = useState<UserProgress>(DEFAULT_PROGRESS);
  const [hydrated, setHydrated] = useState(false);
  const [launchRequest, setLaunchRequest] = useState<QuizLaunchRequest | null>(null);

  useEffect(() => {
    let mounted = true;
    loadProgress().then((loaded) => {
      if (mounted) {
        setProgress(loaded);
        setHydrated(true);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    void saveProgress(progress);
  }, [progress, hydrated]);

  const handleLaunchLabQuiz = (labId: string) => {
    setLaunchRequest({
      nonce: Date.now(),
      mode: 'lab',
      labId,
    });
    setSelectedLabId(null);
    setActiveTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchRetry = () => {
    setLaunchRequest({
      nonce: Date.now(),
      mode: 'retry',
    });
    setActiveTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTab = (tab: AppTab) => {
    setActiveTab(tab);
    if (tab !== 'labs') {
      setSelectedLabId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAttempt = (labId: string, questionId: string, isCorrect: boolean) => {
    setProgress((prev) => applyQuestionAttempt(prev, labId, questionId, isCorrect));
  };

  const handleToggleBookmark = (questionId: string) => {
    setProgress((prev) => toggleQuestionBookmark(prev, questionId));
  };

  const handleCompleteSession = (
    mode: 'lab' | 'mixed' | 'retry',
    labId: string | undefined,
    total: number,
    correct: number,
  ) => {
    setProgress((prev) =>
      appendQuizSession(prev, {
        id: `${Date.now()}`,
        mode,
        labId,
        total,
        correct,
        completedAt: new Date().toISOString(),
      }),
    );
  };

  const handleResetProgress = async () => {
    const fresh = await clearAllProgress();
    setProgress(fresh);
  };

  return (
    <div className="min-h-dvh bg-[#FBF9F5] text-[#181715]">
      <main>
        {activeTab === 'labs' &&
          (selectedLabId ? (
            <LabDetail
              labId={selectedLabId}
              progress={progress}
              onBack={() => setSelectedLabId(null)}
              onStartQuiz={handleLaunchLabQuiz}
            />
          ) : (
            <LabExplorer
              progress={progress}
              onSelectLab={(id) => {
                setSelectedLabId(id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onStartLabQuiz={handleLaunchLabQuiz}
            />
          ))}

        {activeTab === 'quiz' && (
          <QuizEngine
            progress={progress}
            launchRequest={launchRequest}
            onAttempt={handleAttempt}
            onToggleBookmark={handleToggleBookmark}
            onCompleteSession={handleCompleteSession}
          />
        )}

        {activeTab === 'mastery' && (
          <MasteryDashboard
            progress={progress}
            onStartRetry={handleLaunchRetry}
            onStartLabQuiz={handleLaunchLabQuiz}
            onToggleBookmark={handleToggleBookmark}
            onResetProgress={() => void handleResetProgress()}
          />
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        missedCount={progress.missedIds.length}
      />
    </div>
  );
}

export default App;
