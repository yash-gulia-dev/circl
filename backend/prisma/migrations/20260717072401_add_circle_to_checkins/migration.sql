/*
  Warnings:

  - A unique constraint covering the columns `[userId,circleId,day]` on the table `check_ins` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `circleId` to the `check_ins` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "check_ins_userId_day_key";

-- AlterTable
ALTER TABLE "check_ins" ADD COLUMN     "circleId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "check_ins_userId_circleId_day_key" ON "check_ins"("userId", "circleId", "day");

-- AddForeignKey
ALTER TABLE "check_ins" ADD CONSTRAINT "check_ins_circleId_fkey" FOREIGN KEY ("circleId") REFERENCES "circles"("id") ON DELETE CASCADE ON UPDATE CASCADE;
