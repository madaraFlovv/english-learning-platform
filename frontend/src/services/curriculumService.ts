import { learningData } from "../data/learningData";
import { getTopicAssessment } from "../data/topicAssessments";
import type { ExerciseQuestion, LearningData, Level, Lesson, Topic } from "../types/learning";

export const getLearningData = (): LearningData => learningData;
export const getLevels = (): Level[] => learningData.levels;

export const getLevelById = (levelId: string): Level | undefined =>
  learningData.levels.find((level) => level.id === levelId);

export const getTopicById = (topicId: string): Topic | undefined =>
  learningData.topics.find((topic) => topic.id === topicId);

export const getLessonById = (lessonId: string): Lesson | undefined =>
  learningData.lessons.find((lesson) => lesson.id === lessonId);

export const getTopicsByLevel = (levelId: string): Topic[] =>
  learningData.topics
    .filter((topic) => topic.levelId === levelId)
    .sort((first, second) => first.order - second.order);

export const getLessonsByTopic = (topicId: string): Lesson[] =>
  learningData.lessons
    .filter((lesson) => lesson.topicId === topicId)
    .sort((first, second) => first.order - second.order);

export const getExercisesByLesson = (lessonId: string): ExerciseQuestion[] => {
  const existingExercises = learningData.exercises
    .filter((exercise) => exercise.lessonId === lessonId)
    .sort((first, second) => first.order - second.order);
  if (existingExercises.length > 0) return existingExercises;

  const lesson = getLessonById(lessonId);
  if (!lesson) return [];
  const assessment = getTopicAssessment(lesson.topicId);
  if (!assessment) return [];

  return assessment.questions.map((question, index) => ({
    id: question.id + "-" + lessonId,
    lessonId,
    order: index + 1,
    type: "multiple-choice" as const,
    question: question.question,
    options: [...question.options],
    correctAnswer: question.correctAnswer,
    explanation: question.explanation,
  }));
};
