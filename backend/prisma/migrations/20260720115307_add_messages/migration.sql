/*
  Warnings:

  - You are about to drop the column `imageUrl` on the `messages` table. All the data in the column will be lost.
  - Added the required column `updatedAt` to the `messages` table without a default value. This is not possible if the table is not empty.
  - Made the column `content` on table `messages` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "messages" DROP COLUMN "imageUrl",
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "content" SET NOT NULL;

-- CreateIndex
CREATE INDEX "messages_circleId_createdAt_idx" ON "messages"("circleId", "createdAt");
