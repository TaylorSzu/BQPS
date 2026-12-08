-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "id_global" INTEGER NOT NULL,
    "password" TEXT NOT NULL,
    "department" TEXT NOT NULL,
    "sector" TEXT NOT NULL,
    "group" TEXT NOT NULL,
    "position" TEXT NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "quality_issues" (
    "id" SERIAL NOT NULL,
    "occurred_on" DATE NOT NULL,
    "model" TEXT NOT NULL,
    "vin" TEXT NOT NULL,
    "part_name" TEXT NOT NULL,
    "problem" TEXT NOT NULL,
    "photo_url" TEXT NOT NULL,
    "departament" TEXT NOT NULL,
    "status" TEXT NOT NULL,

    CONSTRAINT "quality_issues_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Vow" (
    "id" SERIAL NOT NULL,
    "occurred_on" DATE NOT NULL,
    "model" TEXT NOT NULL,
    "part_name" TEXT NOT NULL,
    "part_code" TEXT NOT NULL,
    "vin_start" TEXT NOT NULL,
    "sequence_start" TEXT NOT NULL,
    "vin_end" TEXT NOT NULL,
    "sequence_end" TEXT NOT NULL,
    "vehicle_qty" INTEGER NOT NULL,

    CONSTRAINT "Vow_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Part" (
    "id" SERIAL NOT NULL,
    "part_name" TEXT NOT NULL,
    "part_code" TEXT NOT NULL,

    CONSTRAINT "Part_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_id_global_key" ON "User"("id_global");
