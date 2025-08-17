/*
  Warnings:

  - You are about to drop the `Fine` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Payment` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "public"."TransactionType" AS ENUM ('DEBIT', 'CREDIT');

-- DropForeignKey
ALTER TABLE "public"."Fine" DROP CONSTRAINT "Fine_gasStationId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Fine" DROP CONSTRAINT "Fine_paymentId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Payment" DROP CONSTRAINT "Payment_gasStationId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Payment" DROP CONSTRAINT "Payment_stationManagerId_fkey";

-- DropTable
DROP TABLE "public"."Fine";

-- DropTable
DROP TABLE "public"."Payment";

-- CreateTable
CREATE TABLE "public"."Transaction" (
    "id" SERIAL NOT NULL,
    "gasStationId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "type" "public"."TransactionType" NOT NULL,
    "description" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "paymentProofUrl" TEXT,
    "stationManagerId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Transaction_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Transaction" ADD CONSTRAINT "Transaction_gasStationId_fkey" FOREIGN KEY ("gasStationId") REFERENCES "public"."GasStation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Transaction" ADD CONSTRAINT "Transaction_stationManagerId_fkey" FOREIGN KEY ("stationManagerId") REFERENCES "public"."StationManager"("id") ON DELETE SET NULL ON UPDATE CASCADE;
