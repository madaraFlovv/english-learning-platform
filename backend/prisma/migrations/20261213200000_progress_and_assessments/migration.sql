ALTER TABLE "UserProgress" ADD COLUMN "lastActivityDate" DATE;

CREATE TABLE "TopicAssessmentAttempt" (
  "id" UUID NOT NULL,
  "userId" UUID NOT NULL,
  "topicId" TEXT NOT NULL,
  "correctAnswers" INTEGER NOT NULL,
  "totalQuestions" INTEGER NOT NULL,
  "score" INTEGER NOT NULL,
  "passed" BOOLEAN NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "TopicAssessmentAttempt_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "TopicAssessmentAttempt_userId_topicId_createdAt_idx"
ON "TopicAssessmentAttempt"("userId", "topicId", "createdAt");

ALTER TABLE "TopicAssessmentAttempt"
ADD CONSTRAINT "TopicAssessmentAttempt_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
