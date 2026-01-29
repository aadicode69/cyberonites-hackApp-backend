/*
  Warnings:

  - Added the required column `round` to the `Score` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `score` ADD COLUMN `round` VARCHAR(191) NOT NULL;
