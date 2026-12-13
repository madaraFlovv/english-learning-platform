-- Create curriculum tables
CREATE TABLE "CurriculumLevel" (
  "id" TEXT NOT NULL,
  "code" "CEFRLevel" NOT NULL,
  "title" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "order" INTEGER NOT NULL,
  CONSTRAINT "CurriculumLevel_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "CurriculumTopic" (
  "id" TEXT NOT NULL,
  "levelId" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "order" INTEGER NOT NULL,
  "reference" JSONB,
  "assessment" JSONB,
  CONSTRAINT "CurriculumTopic_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "CurriculumLesson" (
  "id" TEXT NOT NULL,
  "topicId" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "order" INTEGER NOT NULL,
  "estimatedMinutes" INTEGER NOT NULL,
  "content" JSONB NOT NULL,
  CONSTRAINT "CurriculumLesson_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "CurriculumExercise" (
  "id" TEXT NOT NULL,
  "lessonId" TEXT NOT NULL,
  "order" INTEGER NOT NULL,
  "type" TEXT NOT NULL,
  "data" JSONB NOT NULL,
  CONSTRAINT "CurriculumExercise_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "CurriculumLevel_code_key" ON "CurriculumLevel"("code");
CREATE INDEX "CurriculumLevel_order_idx" ON "CurriculumLevel"("order");
CREATE INDEX "CurriculumTopic_levelId_order_idx" ON "CurriculumTopic"("levelId", "order");
CREATE INDEX "CurriculumLesson_topicId_order_idx" ON "CurriculumLesson"("topicId", "order");
CREATE INDEX "CurriculumExercise_lessonId_order_idx" ON "CurriculumExercise"("lessonId", "order");
ALTER TABLE "CurriculumTopic" ADD CONSTRAINT "CurriculumTopic_levelId_fkey" FOREIGN KEY ("levelId") REFERENCES "CurriculumLevel"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CurriculumLesson" ADD CONSTRAINT "CurriculumLesson_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "CurriculumTopic"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "CurriculumExercise" ADD CONSTRAINT "CurriculumExercise_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "CurriculumLesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;
