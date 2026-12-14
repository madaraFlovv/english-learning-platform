import { PrismaClient, CEFRLevel } from "../src/generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "dotenv";
import { learningData } from "../src/data/learningData.js";
import { lessonContent } from "../src/data/exercises/lessons/lessonContent.js";
import { topicReference } from "../src/data/topicReference.js";
import { topicAssessments } from "../src/data/topicAssessments.js";

const asJson = (value: unknown) => JSON.parse(JSON.stringify(value));

config();
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("DATABASE_URL is required to seed curriculum.");
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: databaseUrl }) });

const validateCurriculum = () => {
  const assertUniqueIds = (label: string, ids: string[]) => {
    if (new Set(ids).size !== ids.length) throw new Error(`Duplicate ${label} ID detected.`);
  };

  assertUniqueIds("level", learningData.levels.map((item) => item.id));
  assertUniqueIds("topic", learningData.topics.map((item) => item.id));
  assertUniqueIds("lesson", learningData.lessons.map((item) => item.id));
  assertUniqueIds("exercise", learningData.exercises.map((item) => item.id));

  if (learningData.levels.length !== 5 || learningData.topics.length !== 20 || learningData.lessons.length !== 62) {
    throw new Error("The CEFR curriculum must contain 5 levels, 20 topics and 62 lessons.");
  }

  const levelIds = new Set(learningData.levels.map((item) => item.id));
  const topicIds = new Set(learningData.topics.map((item) => item.id));
  const lessonIds = new Set(learningData.lessons.map((item) => item.id));
  const invalidTopics = learningData.topics.filter((topic) => !levelIds.has(topic.levelId));
  const invalidLessons = learningData.lessons.filter((lesson) => !topicIds.has(lesson.topicId));
  const invalidExercises = learningData.exercises.filter((exercise) => !lessonIds.has(exercise.lessonId));
  if (invalidTopics.length || invalidLessons.length || invalidExercises.length) {
    throw new Error("Curriculum contains a topic, lesson or exercise with a missing parent record.");
  }

  const lessonsWithWrongQuestionCount = learningData.lessons
    .map((lesson) => ({
      lessonId: lesson.id,
      count: learningData.exercises.filter((exercise) => exercise.lessonId === lesson.id).length,
    }))
    .filter((item) => item.count !== 4);
  if (lessonsWithWrongQuestionCount.length > 0) {
    throw new Error(
      `Every lesson must have exactly 4 practice questions: ${lessonsWithWrongQuestionCount.map((item) => `${item.lessonId} (${item.count})`).join(", ")}`,
    );
  }

  const topicsWithoutAssessment = learningData.topics.filter(
    (topic) => !topicAssessments.some((assessment) => assessment.topicId === topic.id && assessment.questions.length > 0),
  );
  if (topicsWithoutAssessment.length > 0) {
    throw new Error(
      `Missing topic assessments for topics: ${topicsWithoutAssessment.map((topic) => topic.id).join(", ")}`,
    );
  }

  for (const topic of learningData.topics) {
    const assessment = buildTopicAssessment(topic.id);
    const questions = assessment?.questions ?? [];
    assertUniqueIds(`assessment question in ${topic.id}`, questions.map((question) => question.id));
    if (questions.length === 0 || questions.length > 10 || questions.some((question) =>
      !question.question.trim() || typeof question.correctAnswer !== "string" ||
      question.options.length !== 4 || question.options.some((option) => !option.trim())
    )) {
      throw new Error(`Invalid assessment questions for topic: ${topic.id}`);
    }
  }

  for (const exercise of learningData.exercises) {
    if (!exercise.correctAnswer.trim() || !exercise.explanation.trim()) {
      throw new Error(`Exercise ${exercise.id} is missing its answer or explanation.`);
    }
    if (exercise.type === "multiple-choice" && (exercise.options.length < 2 || !exercise.question.trim())) {
      throw new Error(`Multiple-choice exercise ${exercise.id} is invalid.`);
    }
    if (exercise.type === "fill-in-the-blanks" && !exercise.sentence.trim()) {
      throw new Error(`Fill-in-the-blanks exercise ${exercise.id} is invalid.`);
    }
  }
};

const buildTopicAssessment = (topicId: string) => {
  const base = topicAssessments.find((item) => item.topicId === topicId);
  if (!base) return undefined;

  const lessonQuestions = learningData.lessons
    .filter((lesson) => lesson.topicId === topicId)
    .map((lesson) => learningData.exercises.find((exercise) => exercise.lessonId === lesson.id && exercise.type === "multiple-choice"))
    .filter((exercise): exercise is Extract<(typeof learningData.exercises)[number], { type: "multiple-choice" }> => Boolean(exercise))
    .slice(0, 3)
    .map((exercise) => ({
      id: `${topicId}-${exercise.id}`,
      question: exercise.question,
      options: exercise.options.slice(0, 4),
      correctAnswer: exercise.correctAnswer,
      explanation: exercise.explanation,
    }));

  return { ...base, questions: [...base.questions, ...lessonQuestions] };
};
const buildContent = (lessonId: string, lesson: (typeof learningData.lessons)[number]) => {
  const authored = lessonContent[lessonId];
  if (authored?.length) return authored;
  const reference = topicReference[lesson.topicId];
  if (!reference) return [{ type: "heading", text: lesson.title }, { type: "paragraph", text: lesson.description }];
  const section = reference.sections[Math.min(Math.max(lesson.order - 1, 0), reference.sections.length - 1)];
  if (!section) return [{ type: "heading", text: lesson.title }, { type: "paragraph", text: reference.introduction }];
  return [
    { type: "heading", text: lesson.title },
    { type: "paragraph", text: reference.introduction },
    { type: "rule", title: section.title, description: section.explanation },
    ...section.examples.map((example) => ({ type: "example", english: example.english, translation: example.russian, note: example.note })),
  ];
};

const main = async () => {
  validateCurriculum();
  if (process.argv.includes("--validate-only")) {
    console.log("Curriculum validation passed:", {
      levels: learningData.levels.length,
      topics: learningData.topics.length,
      lessons: learningData.lessons.length,
      exercises: learningData.exercises.length,
      topicAssessments: learningData.topics.length,
    });
    return;
  }
  await prisma.$transaction(async (tx) => {
    for (const level of learningData.levels) {
      await tx.curriculumLevel.upsert({
        where: { id: level.id },
        update: { code: level.code as CEFRLevel, title: level.title, description: level.description, order: level.order },
        create: { ...level, code: level.code as CEFRLevel },
      });
    }
    for (const topic of learningData.topics) {
      const reference = topicReference[topic.id];
      const assessment = buildTopicAssessment(topic.id);
      const optionalContent = {
        ...(reference ? { reference: asJson(reference) } : {}),
        ...(assessment ? { assessment: asJson(assessment) } : {}),
      };
      await tx.curriculumTopic.upsert({
        where: { id: topic.id },
        update: { levelId: topic.levelId, title: topic.title, description: topic.description, order: topic.order, ...optionalContent },
        create: { ...topic, ...optionalContent },
      });
    }
    for (const lesson of learningData.lessons) {
      await tx.curriculumLesson.upsert({
        where: { id: lesson.id },
        update: { topicId: lesson.topicId, title: lesson.title, description: lesson.description, order: lesson.order, estimatedMinutes: lesson.estimatedMinutes, content: buildContent(lesson.id, lesson) },
        create: { ...lesson, content: buildContent(lesson.id, lesson) },
      });
    }
    for (const exercise of learningData.exercises) {
      const { id, lessonId, order, type, ...data } = exercise;
      await tx.curriculumExercise.upsert({
        where: { id },
        update: { lessonId, order, type, data },
        create: { id, lessonId, order, type, data },
      });
    }
  }, { maxWait: 10000, timeout: 120000 });
  console.log("Curriculum seed complete:", {
    levels: learningData.levels.length,
    topics: learningData.topics.length,
    lessons: learningData.lessons.length,
    exercises: learningData.exercises.length,
    topicAssessments: learningData.topics.length,
    questionsPerLessonTest: 4,
  });
};

main().catch((error) => { console.error("Curriculum seed failed:", error); process.exitCode = 1; }).finally(async () => { await prisma.$disconnect(); });
