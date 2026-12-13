-- Add the topic reference material and assessments used by the curriculum seed.
ALTER TABLE "CurriculumTopic"
ADD COLUMN "reference" JSONB,
ADD COLUMN "assessment" JSONB;
