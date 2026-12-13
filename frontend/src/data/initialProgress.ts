import type { UserProgress } from "../types/learning";

// Empty client-side baseline shown only while the authenticated API state loads.
export const createInitialProgress = (userId: string): UserProgress => ({
  userId,
  currentLevelId: "a1",
  highestVerifiedLevelId: null,
  streakDays: 0,
  lastActivityDate: null,
  coins: 0,
  completedLessonsCount: 0,
  lessonProgress: [],
});
