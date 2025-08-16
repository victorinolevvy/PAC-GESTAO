-- CreateTable
CREATE TABLE "public"."FineConfiguration" (
    "id" SERIAL NOT NULL,
    "daysAfterDueDate" INTEGER NOT NULL,
    "percentage" DOUBLE PRECISION NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FineConfiguration_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "FineConfiguration_daysAfterDueDate_key" ON "public"."FineConfiguration"("daysAfterDueDate");
