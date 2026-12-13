import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { useAuth } from "./AuthContext";
import {
  completeLessonProgress,
  fetchProgress,
  getProgress,
  recordVerifiedLevelProgress,
  saveCurrentLevel,
  saveLessonProgress,
  selectCurrentLevelProgress,
} from "../services/progressService";
import type { UserProgress } from "../types/learning";

type ProgressContextValue = {
  progress: UserProgress;
  isProgressLoading: boolean;
  progressError: string | null;
  completeLesson: (lessonId: string, score: number) => Promise<void>;
  setCurrentLevel: (levelId: string) => Promise<void>;
  recordVerifiedLevel: (levelId: string) => void;
  refreshProgress: () => Promise<void>;
};
const ProgressContext = createContext<ProgressContextValue | null>(null);
type ProgressProviderProps = { children: ReactNode };
type ProgressState = { userId: string; progress: UserProgress };

export const ProgressProvider = ({ children }: ProgressProviderProps) => {
  const { user, status } = useAuth();
  const userId = user?.id ?? "";
  const [state, setState] = useState<ProgressState>(() => ({
    userId,
    progress: getProgress(userId),
  }));
  const [isProgressLoading, setIsProgressLoading] = useState(false);
  const [progressError, setProgressError] = useState<string | null>(null);

  const progress = state.userId === userId ? state.progress : getProgress(userId);

  const refreshProgress = useCallback(async () => {
    if (!userId) return;
    setIsProgressLoading(true);
    setProgressError(null);
    try {
      const savedProgress = await fetchProgress(userId);
      setState({ userId, progress: savedProgress });
    } catch {
      setProgressError("Не удалось загрузить сохранённый прогресс. Проверь подключение и обнови страницу.");
    } finally {
      setIsProgressLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    if (status === "authenticated" && userId) {
      void refreshProgress();
    } else if (status === "unauthenticated") {
      setState({ userId: "", progress: getProgress("") });
      setProgressError(null);
    }
  }, [status, userId, refreshProgress]);

  const setCurrentLevel = async (levelId: string) => {
    const next = selectCurrentLevelProgress(progress, levelId);
    if (next.currentLevelId === progress.currentLevelId) return;
    setState({ userId, progress: next });
    try {
      await saveCurrentLevel(levelId);
    } catch {
      setState({ userId, progress });
      setProgressError("Не удалось сохранить выбранный уровень.");
    }
  };

  const recordVerifiedLevel = (levelId: string) => {
    setState((current) => ({
      userId,
      progress: recordVerifiedLevelProgress(
        current.userId === userId ? current.progress : getProgress(userId),
        levelId,
      ),
    }));
  };

  const completeLesson = async (lessonId: string, score: number) => {
    const previous = progress;
    const optimistic = completeLessonProgress(previous, lessonId, score);
    setState({ userId, progress: optimistic });
    try {
      const response = await saveLessonProgress(lessonId, score);
      setState((current) => {
        if (current.userId !== userId) return current;
        const saved = response.lessonProgress;
        const lessonProgress = current.progress.lessonProgress.map((item) =>
          item.lessonId === lessonId ? { ...item, ...saved } : item,
        );
        if (!lessonProgress.some((item) => item.lessonId === lessonId)) {
          lessonProgress.push(saved);
        }
        return {
          userId,
          progress: {
            ...current.progress,
            lessonProgress,
            completedLessonsCount: lessonProgress.filter((item) => item.status === "completed").length,
          },
        };
      });
    } catch {
      setState({ userId, progress: previous });
      setProgressError("Не удалось сохранить результат урока. Попробуй завершить его ещё раз.");
      throw new Error("Progress could not be saved.");
    }
  };

  return (
    <ProgressContext.Provider value={{
      progress,
      isProgressLoading,
      progressError,
      completeLesson,
      setCurrentLevel,
      recordVerifiedLevel,
      refreshProgress,
    }}>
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
