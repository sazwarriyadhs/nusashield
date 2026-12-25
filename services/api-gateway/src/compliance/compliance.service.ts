import { Injectable } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service";

@Injectable()
export class ComplianceService {
  constructor(private readonly prisma: PrismaService) {}

  private get tenantId(): string {
    return process.env.SIEM_DEFAULT_TENANT_ID ?? "nusashield-demo";
  }

  async summary() {
    const tenantId = this.tenantId;

    const [
      totalFrameworks,
      totalControls,
      compliantControls,
      partiallyCompliantControls,
      nonCompliantControls,
      notAssessedControls,
      totalRisks,
      openRisks,
      mitigatingRisks,
      acceptedRisks,
      totalEvidence,
      pendingEvidence,
      verifiedEvidence,
    ] = await Promise.all([
      this.prisma.complianceFramework.count({ where: { tenantId } }),
      this.prisma.complianceControl.count({ where: { tenantId } }),
      this.prisma.complianceControl.count({
        where: { tenantId, status: "COMPLIANT" },
      }),
      this.prisma.complianceControl.count({
        where: { tenantId, status: "PARTIALLY_COMPLIANT" },
      }),
      this.prisma.complianceControl.count({
        where: { tenantId, status: "NON_COMPLIANT" },
      }),
      this.prisma.complianceControl.count({
        where: { tenantId, status: "NOT_ASSESSED" },
      }),
      this.prisma.riskRegister.count({ where: { tenantId } }),
      this.prisma.riskRegister.count({
        where: { tenantId, status: "IDENTIFIED" },
      }),
      this.prisma.riskRegister.count({
        where: { tenantId, status: "MITIGATING" },
      }),
      this.prisma.riskRegister.count({
        where: { tenantId, status: "ACCEPTED" },
      }),
      this.prisma.complianceEvidence.count({ where: { tenantId } }),
      this.prisma.complianceEvidence.count({
        where: { tenantId, status: "PENDING" },
      }),
      this.prisma.complianceEvidence.count({
        where: { tenantId, status: "VERIFIED" },
      }),
    ]);

    return {
      generatedAt: new Date().toISOString(),
      frameworks: totalFrameworks,
      controls: {
        total: totalControls,
        COMPLIANT: compliantControls,
        PARTIALLY_COMPLIANT: partiallyCompliantControls,
        NON_COMPLIANT: nonCompliantControls,
        NOT_ASSESSED: notAssessedControls,
      },
      risks: {
        total: totalRisks,
        IDENTIFIED: openRisks,
        MITIGATING: mitigatingRisks,
        ACCEPTED: acceptedRisks,
      },
      evidence: {
        total: totalEvidence,
        PENDING: pendingEvidence,
        VERIFIED: verifiedEvidence,
      },
    };
  }

  async frameworks() {
    const items = await this.prisma.complianceFramework.findMany({
      where: { tenantId: this.tenantId },
      orderBy: { code: "asc" },
    });

    return { count: items.length, items };
  }

  async controls(requestedLimit?: string) {
    const parsed = Number(requestedLimit ?? 50);
    const take = Number.isFinite(parsed)
      ? Math.min(Math.max(Math.floor(parsed), 1), 100)
      : 50;

    const items = await this.prisma.complianceControl.findMany({
      where: { tenantId: this.tenantId },
      orderBy: { updatedAt: "desc" },
      take,
    });

    return { count: items.length, items };
  }

  async risks(requestedLimit?: string) {
    const parsed = Number(requestedLimit ?? 50);
    const take = Number.isFinite(parsed)
      ? Math.min(Math.max(Math.floor(parsed), 1), 100)
      : 50;

    const items = await this.prisma.riskRegister.findMany({
      where: { tenantId: this.tenantId },
      orderBy: { updatedAt: "desc" },
      take,
    });

    return { count: items.length, items };
  }

  async evidence(requestedLimit?: string) {
    const parsed = Number(requestedLimit ?? 50);
    const take = Number.isFinite(parsed)
      ? Math.min(Math.max(Math.floor(parsed), 1), 100)
      : 50;

    const items = await this.prisma.complianceEvidence.findMany({
      where: { tenantId: this.tenantId },
      orderBy: { createdAt: "desc" },
      take,
    });

    return { count: items.length, items };
  }
}