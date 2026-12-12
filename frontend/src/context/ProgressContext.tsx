import { createContext, useContext, useState, type ReactNode } from "react";
import { useAuth } from "./AuthContext";
import { completeLessonProgress, getProgress, recordVerifiedLevelProgress, selectCurrentLevelProgress } from "../services/progressService";
import type { UserProgress } from "../types/learning";

type ProgressContextValue = {
  progress: UserProgress;
  completeLesson: (lessonId: string, score: number) => void;
  setCurrentLevel: (levelId: string) => void;
  recordVerifiedLevel: (levelId: string) => void;
};
const ProgressContext = createContext<ProgressContextValue | null>(null);
type ProgressProviderProps = { children: ReactNode };
type ProgressState = { userId: string; progress: UserProgress };

export const ProgressProvider = ({ children }: ProgressProviderProps) => {
  const { user } = useAuth();
  const userId = user?.id ?? "";
  const [state, setState] = useState<ProgressState>(() => ({
    userId,
    progress: getProgress(userId),
  }));

  // The key prevents progress from one signed-in account appearing in another account.
  const progress = state.userId === userId ? state.progress : getProgress(userId);
  const updateProgress = (updater: (current: UserProgress) => UserProgress) => {
    setState({ userId, progress: updater(progress) });
  };

  const setCurrentLevel = (levelId: string) => {
    updateProgress((current) => selectCurrentLevelProgress(current, levelId));
  };
  const recordVerifiedLevel = (levelId: string) => {
    updateProgress((current) => recordVerifiedLevelProgress(current, levelId));
  };
  const completeLesson = (lessonId: string, score: number) => {
    updateProgress((current) => completeLessonProgress(current, lessonId, score));
  };

  return (
    <ProgressContext.Provider value={{ progress, completeLesson, setCurrentLevel, recordVerifiedLevel }}>
      {children}
    </ProgressContext.Provider>
  );
};

// This hook is exported with the provider for feature pages.
// eslint-disable-next-line react-refresh/only-export-components
export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) throw new Error("useProgress must be used within a ProgressProvider");
  return context;
};
