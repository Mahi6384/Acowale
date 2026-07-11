-- CreateEnum
CREATE TYPE "Category" AS ENUM ('BUG', 'FEATURE_REQUEST', 'GENERAL', 'COMPLAINT', 'PRAISE');

-- CreateEnum
CREATE TYPE "Status" AS ENUM ('NEW', 'REVIEWED');

-- CreateTable
CREATE TABLE "Feedback" (
    "id" TEXT NOT NULL,
    "category" "Category" NOT NULL,
    "comment" TEXT NOT NULL,
    "email" TEXT,
    "rating" INTEGER,
    "status" "Status" NOT NULL DEFAULT 'NEW',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Feedback_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Feedback_category_idx" ON "Feedback"("category");

-- CreateIndex
CREATE INDEX "Feedback_createdAt_idx" ON "Feedback"("createdAt");
