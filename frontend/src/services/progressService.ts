import { apiRequest } from "./apiClient";
import { createInitialProgress } from "../data/initialProgress";
import { getLevels } from "./curriculumService";
import type { LessonProgress, UserProgress } from "../types/learning";

type ProgressResponse = {
  progress: Omit<UserProgress, "userId"> & {
    lessonProgress: (Omit<LessonProgress, "status"> & { status: string })[];
  };
};

export const getProgress = (userId: string): UserProgress => createInitialProgress(userId);

export const fetchProgress = async (userId: string): Promise<UserProgress> => {
  const response = await apiRequest<ProgressResponse>("/users/me/progress");
  return {
    userId,
    ...response.progress,
    lessonProgress: response.progress.lessonProgress.map((item) => ({
      ...item,
      status: item.status as LessonProgress["status"],
    })),
  };
};

export type ExerciseCheckResult = { isCorrect: boolean; correctAnswer: string; explanation: string };

export const checkLessonExerciseAnswer = (lessonId: string, exerciseId: string, answer: string) =>
  apiRequest<{ result: ExerciseCheckResult }>(
    "/lessons/" + encodeURIComponent(lessonId) + "/exercise-checks",
    { method: "POST", body: JSON.stringify({ exerciseId, answer }) },
  );

export const saveLessonProgress = (lessonId: string, answers: Record<string, string>) =>
  apiRequest<{
    correctAnswers: number; totalQuestions: number; score: number; streakDays: number;
    lastActivityDate: string | null; lessonProgress: LessonProgress;
  }>(
    "/users/me/progress/lessons/" + encodeURIComponent(lessonId) + "/attempts",
    { method: "POST", body: JSON.stringify({ answers }) },
  );

export const submitTopicAssessment = (topicId: string, answers: Record<string, string>) =>
  apiRequest<{ attempt: { id: string; correctAnswers: number; totalQuestions: number; score: number; passed: boolean; createdAt: string } }>(
    "/topics/" + encodeURIComponent(topicId) + "/assessment-attempts",
    { method: "POST", body: JSON.stringify({ answers }) },
  );

export const saveCurrentLevel = (levelId: string) =>
  apiRequest<{ currentLevelId: string }>("/users/me/progress/current-level", {
    method: "PUT",
    body: JSON.stringify({ levelId }),
  });

export const selectCurrentLevelProgress = (currentProgress: UserProgress, levelId: string): UserProgress => {
  const levels = getLevels();
  const requestedLevel = levels.find((level) => level.id === levelId);
  if (!requestedLevel) return currentProgress;
  const verifiedLevel = levels.find((level) => level.id === currentProgress.highestVerifiedLevelId);
  const maximumAllowedOrder = verifiedLevel?.order ?? levels[0]?.order ?? 1;
  if (requestedLevel.order > maximumAllowedOrder) return currentProgress;
  return { ...currentProgress, currentLevelId: levelId };
};

export const recordVerifiedLevelProgress = (currentProgress: UserProgress, levelId: string): UserProgress => {
  const levels = getLevels();
  const requestedLevel = levels.find((level) => level.id === levelId);
  if (!requestedLevel) return currentProgress;
  const currentVerifiedLevel = levels.find((level) => level.id === currentProgress.highestVerifiedLevelId);
  if (currentVerifiedLevel && requestedLevel.order <= currentVerifiedLevel.order) return currentProgress;
  return {
    ...currentProgress,
    highestVerifiedLevelId: levelId,
    currentLevelId: currentVerifiedLevel ? currentProgress.currentLevelId : levelId,
  };
};

export const completeLessonProgress = (currentProgress: UserProgress, lessonId: string, score: number): UserProgress => {
  const normalizedScore = Number.isFinite(score) ? Math.min(100, Math.max(0, Math.round(score))) : 0;
  const existingLessonProgress = currentProgress.lessonProgress.find((item) => item.lessonId === lessonId);
  const updatedLessonProgress: LessonProgress = {
    lessonId,
    status: "completed",
    bestScore: Math.max(existingLessonProgress?.bestScore ?? 0, normalizedScore),
    completedAt: new Date().toISOString(),
  };
  const lessonProgress = existingLessonProgress
    ? currentProgress.lessonProgress.map((item) => item.lessonId === lessonId ? updatedLessonProgress : item)
    : [...currentProgress.lessonProgress, updatedLessonProgress];
  return {
    ...currentProgress,
    lessonProgress,
    completedLessonsCount: lessonProgress.filter((item) => item.status === "completed").length,
  };
};
