/*
  Warnings:

  - You are about to alter the column `address` on the `businessinfo` table. The data in that column could be lost. The data in that column will be cast from `VarChar(250)` to `VarChar(191)`.
  - You are about to alter the column `logoUrl` on the `businessinfo` table. The data in that column could be lost. The data in that column will be cast from `VarChar(2048)` to `VarChar(191)`.
  - You are about to alter the column `url` on the `propertyimage` table. The data in that column could be lost. The data in that column will be cast from `VarChar(2048)` to `VarChar(191)`.

*/
-- AlterTable
ALTER TABLE `adminuser` MODIFY `username` VARCHAR(191) NOT NULL,
    MODIFY `password` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `businessinfo` MODIFY `name` VARCHAR(191) NOT NULL,
    MODIFY `phone` VARCHAR(191) NOT NULL,
    MODIFY `address` VARCHAR(191) NOT NULL,
    MODIFY `logoUrl` VARCHAR(191) NULL,
    ALTER COLUMN `updatedAt` DROP DEFAULT;

-- AlterTable
ALTER TABLE `inquiry` MODIFY `name` VARCHAR(191) NOT NULL,
    MODIFY `phone` VARCHAR(191) NOT NULL,
    MODIFY `message` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `property` MODIFY `title` VARCHAR(191) NOT NULL,
    MODIFY `description` VARCHAR(191) NOT NULL,
    MODIFY `location` VARCHAR(191) NOT NULL,
    MODIFY `type` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `propertyimage` MODIFY `url` VARCHAR(191) NOT NULL;
