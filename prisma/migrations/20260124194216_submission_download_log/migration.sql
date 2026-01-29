/*
  Warnings:

  - You are about to drop the column `liveUrl` on the `submission` table. All the data in the column will be lost.
  - You are about to drop the column `repoUrl` on the `submission` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `submission` table. All the data in the column will be lost.
  - Made the column `pptUrl` on table `submission` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `submission` DROP COLUMN `liveUrl`,
    DROP COLUMN `repoUrl`,
    DROP COLUMN `updatedAt`,
    MODIFY `pptUrl` VARCHAR(191) NOT NULL;

-- CreateTable
CREATE TABLE `SubmissionDownloadLog` (
    `id` VARCHAR(191) NOT NULL,
    `submissionId` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `downloadedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `SubmissionDownloadLog_submissionId_userId_idx`(`submissionId`, `userId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `SubmissionDownloadLog` ADD CONSTRAINT `SubmissionDownloadLog_submissionId_fkey` FOREIGN KEY (`submissionId`) REFERENCES `Submission`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `SubmissionDownloadLog` ADD CONSTRAINT `SubmissionDownloadLog_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
