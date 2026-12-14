import type { LearningData } from "../types/learning";

import { learningData as roadmapData } from "./roadmap";
import { presentSimpleQuestions } from "./exercises/lessons/presentSimple";
import { foundationQuestions } from "./exercises/lessons/foundations";
import { additionalLessonExercises } from "./exercises/lessons/additionalLessons";

// Combine roadmap structure with exercises from individual lessons.
export const learningData: LearningData = {
  ...roadmapData,
  exercises: [...foundationQuestions, ...presentSimpleQuestions, ...additionalLessonExercises],
};
