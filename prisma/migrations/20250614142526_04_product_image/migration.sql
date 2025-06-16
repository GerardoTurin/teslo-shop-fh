/*
  Warnings:

  - You are about to drop the column `isMain` on the `ProductImage` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "ProductImage_isMain_idx";

-- AlterTable
ALTER TABLE "ProductImage" DROP COLUMN "isMain";
