import { PrismaClient, CEFRLevel } from "../src/generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "dotenv";
import { learningData } from "../../frontend/src/data/learningData.ts";
import { lessonContent } from "../../frontend/src/data/exercises/lessons/lessonContent.ts";
import { topicReference } from "../../frontend/src/data/topicReference.ts";
import { topicAssessments } from "../../frontend/src/data/topicAssessments.ts";

const asJson = (value: unknown) => JSON.parse(JSON.stringify(value));

config();
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("DATABASE_URL is required to seed curriculum.");
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: databaseUrl }) });

const validateCurriculum = () => {
  const exerciseIds = new Set<string>();
  for (const exercise of learningData.exercises) {
    if (exerciseIds.has(exercise.id)) {
      throw new Error(`Duplicate exercise id: ${exercise.id}`);
    }
    exerciseIds.add(exercise.id);
  }

  const lessonsWithoutPractice = learningData.lessons.filter(
    (lesson) => learningData.exercises.filter((exercise) => exercise.lessonId === lesson.id).length === 0,
  );
  if (lessonsWithoutPractice.length > 0) {
    throw new Error(
      `Missing practice exercises for lessons: ${lessonsWithoutPractice.map((lesson) => lesson.id).join(", ")}`,
    );
  }

  const topicsWithoutAssessment = learningData.topics.filter((topic) => {
    const assessment = buildTopicAssessment(topic.id);
    return !assessment || assessment.questions.length < 4;
  });
  if (topicsWithoutAssessment.length > 0) {
    throw new Error(
      `Missing topic assessments for topics: ${topicsWithoutAssessment.map((topic) => topic.id).join(", ")}`,
    );
  }
};

const buildTopicAssessment = (topicId: string) => {
  const base = topicAssessments.find((item) => item.topicId === topicId);
  if (!base) return undefined;

  const topicLessonIds = new Set(
    learningData.lessons.filter((lesson) => lesson.topicId === topicId).map((lesson) => lesson.id),
  );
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
    minimumQuestionsPerTopicAssessment: 4,\n    topicAssessmentQuestionCounts: learningData.topics.map((topic) => ({ topicId: topic.id, count: buildTopicAssessment(topic.id)?.questions.length ?? 0 })),
  });
};

main().catch((error) => { console.error("Curriculum seed failed:", error); process.exitCode = 1; }).finally(async () => { await prisma.$disconnect(); });
