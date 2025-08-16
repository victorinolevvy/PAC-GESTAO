-- CreateEnum
CREATE TYPE "public"."FuelType" AS ENUM ('GASOLINE', 'DIESEL');

-- CreateTable
CREATE TABLE "public"."FuelPrice" (
    "id" SERIAL NOT NULL,
    "fuelType" "public"."FuelType" NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endDate" TIMESTAMP(3),
    "gasStationId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FuelPrice_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "FuelPrice_gasStationId_fuelType_startDate_key" ON "public"."FuelPrice"("gasStationId", "fuelType", "startDate");

-- AddForeignKey
ALTER TABLE "public"."FuelPrice" ADD CONSTRAINT "FuelPrice_gasStationId_fkey" FOREIGN KEY ("gasStationId") REFERENCES "public"."GasStation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
