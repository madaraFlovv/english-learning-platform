export type LessonExerciseForScoring = { id: string; type: string; data: unknown };
export type ExerciseCheckResult = { isCorrect: boolean; correctAnswer: string; explanation: string };
const normalizeAnswer = (value: string) => value.trim().toLocaleLowerCase("en-US");
const readExerciseData = (exercise: LessonExerciseForScoring) => {
  if (!exercise.data || typeof exercise.data !== "object" || Array.isArray(exercise.data)) throw new Error(`Exercise ${exercise.id} has invalid data.`);
  return exercise.data as Record<string, unknown>;
};
const getAcceptedAnswers = (exercise: LessonExerciseForScoring) => {
  const data = readExerciseData(exercise);
  if (typeof data.correctAnswer !== "string" || typeof data.explanation !== "string") throw new Error(`Exercise ${exercise.id} is missing its answer or explanation.`);
  const alternatives = Array.isArray(data.acceptedAnswers) ? data.acceptedAnswers.filter((answer): answer is string => typeof answer === "string") : [];
  return { correctAnswer: data.correctAnswer, explanation: data.explanation, acceptedAnswers: [data.correctAnswer, ...alternatives] };
};
export const checkLessonExerciseAnswer = (exercise: LessonExerciseForScoring, answer: string): ExerciseCheckResult => {
  if (exercise.type !== "multiple-choice" && exercise.type !== "fill-in-the-blanks") throw new Error(`Exercise ${exercise.id} has an unsupported type.`);
  const expected = getAcceptedAnswers(exercise);
  return { isCorrect: expected.acceptedAnswers.some((item) => normalizeAnswer(item) === normalizeAnswer(answer)), correctAnswer: expected.correctAnswer, explanation: expected.explanation };
};
export const evaluateLessonAnswers = (exercises: LessonExerciseForScoring[], answers: Record<string, string>) => {
  if (exercises.length === 0) throw new Error("This lesson has no exercises.");
  const ids = new Set(exercises.map((exercise) => exercise.id));
  const answerIds = Object.keys(answers);
  if (ids.size !== exercises.length || answerIds.length !== exercises.length || answerIds.some((id) => !ids.has(id)) || exercises.some((exercise) => typeof answers[exercise.id] !== "string")) {
    throw new Error("Answers must contain every exercise exactly once.");
  }
  const correctAnswers = exercises.reduce((total, exercise) => total + (checkLessonExerciseAnswer(exercise, answers[exercise.id] ?? "").isCorrect ? 1 : 0), 0);
  return { correctAnswers, totalQuestions: exercises.length, score: Math.round((correctAnswers / exercises.length) * 100) };
};
