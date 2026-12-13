import { apiRequest } from "./apiClient";
import type { CEFRLevelCode } from "../types/learning";
import type { PlacementLevelResult, PlacementTestResult } from "../types/placement";

export const submitPlacementAttempt = async (
  answers: Record<string, string>,
): Promise<PlacementTestResult> => {
  const response = await apiRequest<{
    attempt: {
      level: CEFRLevelCode;
      levelId: string;
      correctAnswers: number;
      totalQuestions: number;
      levelResults: PlacementLevelResult[];
    };
  }>("/placement-tests/attempts", {
    method: "POST",
    body: JSON.stringify({ answers }),
  });
  return response.attempt;
};
