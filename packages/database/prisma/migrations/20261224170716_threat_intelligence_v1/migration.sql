-- CreateEnum
CREATE TYPE "ThreatIndicatorType" AS ENUM ('IPV4', 'DOMAIN', 'URL', 'SHA256');

-- CreateEnum
CREATE TYPE "ThreatIndicatorStatus" AS ENUM ('ACTIVE', 'INACTIVE', 'EXPIRED', 'REVOKED');

-- CreateTable
CREATE TABLE "threat_indicators" (
    "id" UUID NOT NULL,
    "tenantId" VARCHAR(100) NOT NULL,
    "type" "ThreatIndicatorType" NOT NULL,
    "value" VARCHAR(2048) NOT NULL,
    "source" VARCHAR(255) NOT NULL,
    "confidence" INTEGER NOT NULL DEFAULT 50,
    "severity" "SecuritySeverity" NOT NULL DEFAULT 'MEDIUM',
    "status" "ThreatIndicatorStatus" NOT NULL DEFAULT 'ACTIVE',
    "firstSeenAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastSeenAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "threat_indicators_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "threat_indicators_tenantId_status_severity_idx" ON "threat_indicators"("tenantId", "status", "severity");

-- CreateIndex
CREATE INDEX "threat_indicators_type_value_idx" ON "threat_indicators"("type", "value");

-- CreateIndex
CREATE INDEX "threat_indicators_expiresAt_idx" ON "threat_indicators"("expiresAt");

-- CreateIndex
CREATE UNIQUE INDEX "threat_indicators_tenant_type_value_key" ON "threat_indicators"("tenantId", "type", "value");
