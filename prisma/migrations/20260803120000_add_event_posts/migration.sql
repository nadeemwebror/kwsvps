-- AlterEnum
-- Postgres 12+ allows ADD VALUE inside a transaction as long as the new value
-- is not referenced in the same transaction. Nothing below references 'EVENT'.
ALTER TYPE "PostType" ADD VALUE 'EVENT';

-- AlterTable
ALTER TABLE "Post" ADD COLUMN "eventDate" TIMESTAMP(3);

-- CreateIndex
CREATE INDEX "Post_type_status_eventDate_idx" ON "Post"("type", "status", "eventDate");
