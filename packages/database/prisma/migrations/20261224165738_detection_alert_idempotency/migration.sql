/*
  Warnings:

  - A unique constraint covering the columns `[tenantId,eventId,title]` on the table `security_alerts` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "security_alerts_idempotency_key" ON "security_alerts"("tenantId", "eventId", "title");
