-- Add topic reference content and assessments without changing the already-applied curriculum migration.
ALTER TABLE "CurriculumTopic"
  ADD COLUMN "reference" JSONB,
  ADD COLUMN "assessment" JSONB;
