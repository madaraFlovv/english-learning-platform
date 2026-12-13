import { apiRequest } from "./apiClient";
import type {
  ExerciseQuestion,
  LearningData,
  Lesson,
  LessonContentBlock,
  Level,
  Topic,
} from "../types/learning";

type CurriculumExercise = ExerciseQuestion;
type CurriculumLesson = Lesson & { exercises: CurriculumExercise[] };
type CurriculumTopic = Topic & { lessons: CurriculumLesson[] };
type CurriculumLevel = Level & { topics: CurriculumTopic[] };
type CurriculumResponse = { levels: CurriculumLevel[] };

const EMPTY_CURRICULUM: LearningData = {
  levels: [],
  topics: [],
  lessons: [],
  exercises: [],
};

let curriculum: LearningData | null = null;
let loading: Promise<LearningData> | null = null;

export const initializeCurriculum = async (): Promise<LearningData> => {
  if (curriculum) return curriculum;
  if (loading) return loading;

  loading = apiRequest<CurriculumResponse>("/curriculum")
    .then(({ levels }) => {
      if (!Array.isArray(levels) || levels.length === 0) {
        throw new Error("The curriculum API returned no learning levels.");
      }

      const topics: Topic[] = [];
      const lessons: Lesson[] = [];
      const exercises: ExerciseQuestion[] = [];

      for (const level of levels) {
        for (const topic of level.topics ?? []) {
          const { lessons: topicLessons = [], ...topicData } = topic;
          topics.push(topicData);

          for (const lesson of topicLessons) {
            const { exercises: lessonExercises = [], ...lessonData } = lesson;
            lessons.push({
              ...lessonData,
              content: Array.isArray(lessonData.content)
                ? lessonData.content as LessonContentBlock[]
                : [],
            });
            exercises.push(...lessonExercises);
          }
        }
      }

      curriculum = { levels: levels.map((item) => { const { topics: nestedTopics, ...level } = item; void nestedTopics; return level; }), topics, lessons, exercises };
      return curriculum;
    })
    .catch((error: unknown) => {
      loading = null;
      throw error;
    });

  return loading;
};

export const isCurriculumLoaded = (): boolean => curriculum !== null;

export const getLearningData = (): LearningData => curriculum ?? EMPTY_CURRICULUM;
export const getLevels = (): Level[] => getLearningData().levels;

export const getLevelById = (levelId: string): Level | undefined =>
  getLearningData().levels.find((level) => level.id === levelId);

export const getTopicById = (topicId: string): Topic | undefined =>
  getLearningData().topics.find((topic) => topic.id === topicId);

export const getLessonById = (lessonId: string): Lesson | undefined =>
  getLearningData().lessons.find((lesson) => lesson.id === lessonId);

export const getLessonContent = (lessonId: string): LessonContentBlock[] =>
  getLessonById(lessonId)?.content ?? [];

export const getTopicsByLevel = (levelId: string): Topic[] =>
  getLearningData().topics
    .filter((topic) => topic.levelId === levelId)
    .sort((first, second) => first.order - second.order);

export const getLessonsByTopic = (topicId: string): Lesson[] =>
  getLearningData().lessons
    .filter((lesson) => lesson.topicId === topicId)
    .sort((first, second) => first.order - second.order);

export const getExercisesByLesson = (lessonId: string): ExerciseQuestion[] =>
  getLearningData().exercises
    .filter((exercise) => exercise.lessonId === lessonId)
    .sort((first, second) => first.order - second.order);
