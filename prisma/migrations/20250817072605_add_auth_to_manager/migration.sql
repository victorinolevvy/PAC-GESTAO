/*
  Warnings:

  - Added the required column `password` to the `Manager` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."Role" AS ENUM ('ADMIN', 'MANAGER');

-- AlterTable
ALTER TABLE "public"."Manager" ADD COLUMN     "password" TEXT NOT NULL,
ADD COLUMN     "role" "public"."Role" NOT NULL DEFAULT 'MANAGER';
