import type { ExerciseQuestion } from "../../../types/learning";

export type { ExerciseQuestion } from "../../../types/learning";

export const presentSimpleQuestions: ExerciseQuestion[] = [
  {
    id: "present-simple-1",
    lessonId: "present-simple",
    order: 1,
    type: "multiple-choice",
    question: "She ___ to school every morning.",
    options: ["go", "goes", "going", "is go"],
    correctAnswer: "goes",
    explanation:
      "With he, she and it, we add -s or -es to the verb in Present Simple.",
  },
  {
    id: "present-simple-2",
    lessonId: "present-simple",
    order: 2,
    type: "multiple-choice",
    question: "They ___ football on Sundays.",
    options: ["plays", "playing", "play", "are play"],
    correctAnswer: "play",
    explanation: "With they, we use the base form of the verb without -s.",
  },
  {
    id: "present-simple-3",
    lessonId: "present-simple",
    order: 3,
    type: "multiple-choice",
    question: "My brother ___ coffee.",
    options: ["don't like", "doesn't likes", "doesn't like", "not like"],
    correctAnswer: "doesn't like",
    explanation:
      "In negative sentences with he, she and it, we use doesn't + base verb.",
  },
  {
    id: "present-simple-4",
    lessonId: "present-simple",
    order: 4,
    type: "multiple-choice",
    question: "___ you speak English?",
    options: ["Does", "Do", "Are", "Is"],
    correctAnswer: "Do",
    explanation: "We use Do to form questions with I, you, we and they.",
  },
];
