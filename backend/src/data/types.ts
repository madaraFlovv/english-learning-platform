export type CEFRLevelCode = "A1" | "A2" | "B1" | "B2" | "C1";
export type Level = { id: string; code: CEFRLevelCode; title: string; description: string; order: number };
export type Topic = { id: string; levelId: string; title: string; description: string; order: number };
export type LessonContentBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "rule"; title: string; description: string }
  | { type: "example"; english: string; translation?: string; note?: string };
export type Lesson = {
  id: string; topicId: string; title: string; description: string;
  order: number; estimatedMinutes: number; content: LessonContentBlock[];
};
export type MultipleChoiceExercise = {
  id: string; lessonId: string; order: number; type: "multiple-choice";
  question: string; options: string[]; correctAnswer: string; explanation: string;
};
export type FillInTheBlanksExercise = {
  id: string; lessonId: string; order: number; type: "fill-in-the-blanks";
  sentence: string; correctAnswer: string; acceptedAnswers?: string[]; explanation: string;
};
export type ExerciseQuestion = MultipleChoiceExercise | FillInTheBlanksExercise;
export type LearningData = { levels: Level[]; topics: Topic[]; lessons: Lesson[]; exercises: ExerciseQuestion[] };
