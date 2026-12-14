export const placementAnswerKey: Record<string, string> = {
  "a1-1": "is", "a1-2": "are", "a1-3": "is", "a1-4": "children",
  "a2-1": "went", "a2-2": "much", "a2-3": "since", "a2-4": "more interesting",
  "b1-1": "have seen", "b1-2": "will stay", "b1-3": "should", "b1-4": "lived",
  "b2-1": "had started", "b2-2": "will be completed", "b2-3": "had known", "b2-4": "being",
  "c1-1": "have I heard", "c1-2": "would have acted", "c1-3": "which",
  "c1-4": "The results deteriorated considerably.",
};
export const placementLevels = ["A1", "A2", "B1", "B2", "C1"] as const;
export type PlacementLevel = (typeof placementLevels)[number];
export type PlacementEvaluation = {
  level: PlacementLevel;
  correctAnswers: number;
  totalQuestions: number;
  levelResults: { level: PlacementLevel; correctAnswers: number; totalQuestions: number; passed: boolean }[];
};
const normalize = (value: string) => value.trim().toLocaleLowerCase();

export const evaluatePlacementAnswers = (answers: Record<string, string>): PlacementEvaluation => {
  const ids = Object.keys(placementAnswerKey);
  if (ids.some((id) => typeof answers[id] !== "string") || Object.keys(answers).some((id) => !Object.hasOwn(placementAnswerKey, id))) {
    throw new Error("Placement answers must contain every known question exactly once.");
  }
  const levelResults = placementLevels.map((level) => {
    const levelIds = ids.filter((id) => id.startsWith(level.toLowerCase() + "-"));
    const correctAnswers = levelIds.filter((id) => normalize(answers[id] ?? "") === normalize(placementAnswerKey[id] ?? "")).length;
    return {
      level,
      correctAnswers,
      totalQuestions: levelIds.length,
      passed: correctAnswers >= Math.ceil(levelIds.length * 0.75),
    };
  });
  let level: PlacementLevel = "A1";
  for (const result of levelResults) {
    if (!result.passed) break;
    level = result.level;
  }
  const correctAnswers = ids.filter((id) => normalize(answers[id] ?? "") === normalize(placementAnswerKey[id] ?? "")).length;
  return { level, correctAnswers, totalQuestions: ids.length, levelResults };
};
