import type { LearningData } from "./types.js";

import { learningData as roadmapData } from "./roadmap.js";
import { presentSimpleQuestions } from "./exercises/lessons/presentSimple.js";
import { foundationQuestions } from "./exercises/lessons/foundations.js";
import { additionalLessonExercises } from "./exercises/lessons/additionalLessons.js";

// Combine roadmap structure with exercises from individual lessons.
export const learningData: LearningData = {
  ...roadmapData,
  exercises: [...foundationQuestions, ...presentSimpleQuestions, ...additionalLessonExercises],
};
