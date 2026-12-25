import { Injectable } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service";

@Injectable()
export class VulnerabilitiesService {
  constructor(private readonly prisma: PrismaService) {}

  private get tenantId(): string {
    return process.env.SIEM_DEFAULT_TENANT_ID ?? "nusashield-demo";
  }

  async summary() {
    const tenantId = this.tenantId;

    const [
      totalAssets,
      activeAssets,
      totalFindings,
      openFindings,
      criticalFindings,
      highFindings,
      mediumFindings,
      lowFindings,
      remediatedFindings,
      acceptedFindings,
    ] = await Promise.all([
      this.prisma.securityAsset.count({ where: { tenantId } }),
      this.prisma.securityAsset.count({
        where: { tenantId, status: "ACTIVE" },
      }),
      this.prisma.vulnerabilityFinding.count({ where: { tenantId } }),
      this.prisma.vulnerabilityFinding.count({
        where: { tenantId, status: "OPEN" },
      }),
      this.prisma.vulnerabilityFinding.count({
        where: { tenantId, severity: "CRITICAL" },
      }),
      this.prisma.vulnerabilityFinding.count({
        where: { tenantId, severity: "HIGH" },
      }),
      this.prisma.vulnerabilityFinding.count({
        where: { tenantId, severity: "MEDIUM" },
      }),
      this.prisma.vulnerabilityFinding.count({
        where: { tenantId, severity: "LOW" },
      }),
      this.prisma.vulnerabilityFinding.count({
        where: { tenantId, status: "REMEDIATED" },
      }),
      this.prisma.vulnerabilityFinding.count({
        where: { tenantId, status: "ACCEPTED" },
      }),
    ]);

    return {
      generatedAt: new Date().toISOString(),
      totalAssets,
      activeAssets,
      totalFindings,
      openFindings,
      remediatedFindings,
      acceptedFindings,
      severityBreakdown: {
        CRITICAL: criticalFindings,
        HIGH: highFindings,
        MEDIUM: mediumFindings,
        LOW: lowFindings,
      },
    };
  }

  async assets(requestedLimit?: string) {
    const parsed = Number(requestedLimit ?? 20);
    const take = Number.isFinite(parsed)
      ? Math.min(Math.max(Math.floor(parsed), 1), 100)
      : 20;

    const items = await this.prisma.securityAsset.findMany({
      where: { tenantId: this.tenantId },
      orderBy: { updatedAt: "desc" },
      take,
      select: {
        id: true,
        assetKey: true,
        name: true,
        assetType: true,
        environment: true,
        owner: true,
        criticality: true,
        status: true,
        lastSeenAt: true,
        updatedAt: true,
      },
    });

    return { count: items.length, items };
  }

  async findings(requestedLimit?: string) {
    const parsed = Number(requestedLimit ?? 20);
    const take = Number.isFinite(parsed)
      ? Math.min(Math.max(Math.floor(parsed), 1), 100)
      : 20;

    const items = await this.prisma.vulnerabilityFinding.findMany({
      where: { tenantId: this.tenantId },
      orderBy: { firstDetectedAt: "desc" },
      take,
      select: {
        id: true,
        assetId: true,
        externalId: true,
        title: true,
        description: true,
        severity: true,
        cvssScore: true,
        status: true,
        source: true,
        remediation: true,
        firstDetectedAt: true,
        dueDate: true,
        remediatedAt: true,
        updatedAt: true,
      },
    });

    return { count: items.length, items };
  }
}