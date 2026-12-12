import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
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

export const ProgressProvider = ({ children }: ProgressProviderProps) => {
  const { user } = useAuth();
  const userId = user?.id ?? "";
  const [progress, setProgress] = useState<UserProgress>(() => getProgress(userId));

  useEffect(() => {
    setProgress(getProgress(userId));
  }, [userId]);

  // Avoid briefly showing another account's in-memory progress while the effect runs.
  const visibleProgress = progress.userId === userId ? progress : getProgress(userId);

  const setCurrentLevel = (levelId: string) => {
    setProgress((current) => selectCurrentLevelProgress(current, levelId));
  };
  const recordVerifiedLevel = (levelId: string) => {
    setProgress((current) => recordVerifiedLevelProgress(current, levelId));
  };
  const completeLesson = (lessonId: string, score: number) => {
    setProgress((current) => completeLessonProgress(current, lessonId, score));
  };

  return (
    <ProgressContext.Provider value={{ progress: visibleProgress, completeLesson, setCurrentLevel, recordVerifiedLevel }}>
      {children}
    </ProgressContext.Provider>
  );
};

// This hook is exported with the provider for feature pages.
export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) throw new Error("useProgress must be used within a ProgressProvider");
  return context;
};