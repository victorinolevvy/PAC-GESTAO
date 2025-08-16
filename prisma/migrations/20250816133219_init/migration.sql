-- CreateTable
CREATE TABLE "public"."Province" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Province_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."District" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "provinceId" INTEGER NOT NULL,

    CONSTRAINT "District_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."AdministrativePost" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "districtId" INTEGER NOT NULL,

    CONSTRAINT "AdministrativePost_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."GasStation" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "administrativePostId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GasStation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Manager" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Manager_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."StationManager" (
    "id" SERIAL NOT NULL,
    "gasStationId" INTEGER NOT NULL,
    "managerId" INTEGER NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3),

    CONSTRAINT "StationManager_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Rent" (
    "id" SERIAL NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3),
    "gasStationId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Rent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Payment" (
    "id" SERIAL NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "paymentDate" TIMESTAMP(3) NOT NULL,
    "month" INTEGER NOT NULL,
    "year" INTEGER NOT NULL,
    "gasStationId" INTEGER NOT NULL,
    "stationManagerId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Payment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Fine" (
    "id" SERIAL NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "reason" TEXT NOT NULL,
    "paymentId" INTEGER NOT NULL,
    "gasStationId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Fine_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Province_name_key" ON "public"."Province"("name");

-- CreateIndex
CREATE UNIQUE INDEX "District_name_provinceId_key" ON "public"."District"("name", "provinceId");

-- CreateIndex
CREATE UNIQUE INDEX "AdministrativePost_name_districtId_key" ON "public"."AdministrativePost"("name", "districtId");

-- CreateIndex
CREATE UNIQUE INDEX "Manager_email_key" ON "public"."Manager"("email");

-- CreateIndex
CREATE UNIQUE INDEX "StationManager_gasStationId_managerId_startDate_key" ON "public"."StationManager"("gasStationId", "managerId", "startDate");

-- CreateIndex
CREATE UNIQUE INDEX "Rent_gasStationId_startDate_key" ON "public"."Rent"("gasStationId", "startDate");

-- CreateIndex
CREATE UNIQUE INDEX "Payment_gasStationId_month_year_key" ON "public"."Payment"("gasStationId", "month", "year");

-- CreateIndex
CREATE UNIQUE INDEX "Fine_paymentId_key" ON "public"."Fine"("paymentId");

-- AddForeignKey
ALTER TABLE "public"."District" ADD CONSTRAINT "District_provinceId_fkey" FOREIGN KEY ("provinceId") REFERENCES "public"."Province"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."AdministrativePost" ADD CONSTRAINT "AdministrativePost_districtId_fkey" FOREIGN KEY ("districtId") REFERENCES "public"."District"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."GasStation" ADD CONSTRAINT "GasStation_administrativePostId_fkey" FOREIGN KEY ("administrativePostId") REFERENCES "public"."AdministrativePost"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."StationManager" ADD CONSTRAINT "StationManager_gasStationId_fkey" FOREIGN KEY ("gasStationId") REFERENCES "public"."GasStation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."StationManager" ADD CONSTRAINT "StationManager_managerId_fkey" FOREIGN KEY ("managerId") REFERENCES "public"."Manager"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Rent" ADD CONSTRAINT "Rent_gasStationId_fkey" FOREIGN KEY ("gasStationId") REFERENCES "public"."GasStation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Payment" ADD CONSTRAINT "Payment_gasStationId_fkey" FOREIGN KEY ("gasStationId") REFERENCES "public"."GasStation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Payment" ADD CONSTRAINT "Payment_stationManagerId_fkey" FOREIGN KEY ("stationManagerId") REFERENCES "public"."StationManager"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Fine" ADD CONSTRAINT "Fine_paymentId_fkey" FOREIGN KEY ("paymentId") REFERENCES "public"."Payment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Fine" ADD CONSTRAINT "Fine_gasStationId_fkey" FOREIGN KEY ("gasStationId") REFERENCES "public"."GasStation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
