/*
  Warnings:

  - A unique constraint covering the columns `[code]` on the table `Team` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[userId]` on the table `TeamMember` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `code` to the `Team` table without a default value. This is not possible if the table is not empty.
  - Added the required column `maxMembers` to the `Team` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `teammember` DROP FOREIGN KEY `TeamMember_teamId_fkey`;

-- DropIndex
DROP INDEX `TeamMember_teamId_userId_key` ON `teammember`;

-- AlterTable
ALTER TABLE `team` ADD COLUMN `code` VARCHAR(191) NOT NULL,
    ADD COLUMN `maxMembers` INTEGER NOT NULL,
    ADD COLUMN `status` ENUM('ACTIVE', 'DISQUALIFIED') NOT NULL DEFAULT 'ACTIVE';

-- CreateIndex
CREATE UNIQUE INDEX `Team_code_key` ON `Team`(`code`);

-- CreateIndex
CREATE UNIQUE INDEX `TeamMember_userId_key` ON `TeamMember`(`userId`);

-- AddForeignKey
ALTER TABLE `Announcement` ADD CONSTRAINT `Announcement_createdBy_fkey_v2` FOREIGN KEY (`createdBy`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
