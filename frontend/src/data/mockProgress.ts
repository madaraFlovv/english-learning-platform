import type { UserProgress } from "../types/learning";

export const createInitialProgress = (userId: string): UserProgress => ({
  userId,
  currentLevelId: "a1",
  highestVerifiedLevelId: null,
  streakDays: 0,
  coins: 0,
  completedLessonsCount: 0,
  lessonProgress: [],
});