const levelOrder = ["A1", "A2", "B1", "B2", "C1"] as const;

export const canAccessLessonLevel = (lessonLevel: string, highestVerifiedLevelId: string | null) => {
  const lessonOrder = levelOrder.indexOf(lessonLevel.toUpperCase() as typeof levelOrder[number]);
  const verifiedOrder = Math.max(0, levelOrder.indexOf((highestVerifiedLevelId ?? "a1").toUpperCase() as typeof levelOrder[number]));
  return lessonOrder >= 0 && lessonOrder <= verifiedOrder;
};

export const calculateStreakDays = (currentStreak: number, lastActivityDate: Date | null, activityDate: Date) => {
  if (!lastActivityDate) return 1;
  const dayDifference = Math.round((activityDate.getTime() - lastActivityDate.getTime()) / 86400000);
  if (dayDifference > 1) return 1;
  if (dayDifference === 1) return currentStreak + 1;
  return currentStreak;
};
