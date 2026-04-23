/*
  Warnings:

  - A unique constraint covering the columns `[propertyId,type]` on the table `Convenience` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Convenience_propertyId_type_key" ON "Convenience"("propertyId", "type");
