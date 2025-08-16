-- DropForeignKey
ALTER TABLE "public"."Fine" DROP CONSTRAINT "Fine_paymentId_fkey";

-- AlterTable
ALTER TABLE "public"."Fine" ALTER COLUMN "paymentId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."Fine" ADD CONSTRAINT "Fine_paymentId_fkey" FOREIGN KEY ("paymentId") REFERENCES "public"."Payment"("id") ON DELETE SET NULL ON UPDATE CASCADE;
