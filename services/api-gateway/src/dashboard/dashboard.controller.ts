import { Controller, Get, Query } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service";

const ACTIVE_STATUSES = ["NEW", "INVESTIGATING", "ESCALATED"] as const;
const SEVERITIES = ["INFO", "LOW", "MEDIUM", "HIGH", "CRITICAL"] as const;

@Controller("dashboard")
export class DashboardController {
  constructor(private readonly prisma: PrismaService) {}

  @Get("summary")
  async summary() {
    const [
      totalEvents,
      criticalEvents,
      activeAlerts,
      totalAlerts,
      totalUsers,
      severityGroups,
      alertStatusGroups,
    ] = await Promise.all([
      this.prisma.securityEvent.count(),
      this.prisma.securityEvent.count({
        where: { severity: "CRITICAL" },
      }),
      this.prisma.securityAlert.count({
        where: { status: { in: [...ACTIVE_STATUSES] } },
      }),
      this.prisma.securityAlert.count(),
      this.prisma.user.count(),
      this.prisma.securityEvent.groupBy({
        by: ["severity"],
        _count: { _all: true },
      }),
      this.prisma.securityAlert.groupBy({
        by: ["status"],
        _count: { _all: true },
      }),
    ]);

    const severityBreakdown = Object.fromEntries(
      SEVERITIES.map((severity) => [
        severity,
        severityGroups.find((item) => item.severity === severity)?._count._all ?? 0,
      ]),
    );

    const alertStatusBreakdown = Object.fromEntries(
      alertStatusGroups.map((item) => [
        item.status,
        item._count._all,
      ]),
    );

    return {
      generatedAt: new Date().toISOString(),
      totalEvents,
      criticalEvents,
      activeAlerts,
      totalAlerts,
      totalUsers,
      severityBreakdown,
      alertStatusBreakdown,
    };
  }

  @Get("events")
  async events(
    @Query("limit") requestedLimit?: string,
    @Query("severity") severity?: string,
  ) {
    const parsedLimit = Number(requestedLimit ?? 10);
    const limit = Number.isFinite(parsedLimit)
      ? Math.min(Math.max(Math.floor(parsedLimit), 1), 100)
      : 10;

    const normalizedSeverity = severity?.toUpperCase();

    const where =
      normalizedSeverity && SEVERITIES.includes(normalizedSeverity as typeof SEVERITIES[number])
        ? { severity: normalizedSeverity as typeof SEVERITIES[number] }
        : {};

    const items = await this.prisma.securityEvent.findMany({
      where,
      orderBy: { occurredAt: "desc" },
      take: limit,
      select: {
        id: true,
        source: true,
        eventType: true,
        severity: true,
        description: true,
        occurredAt: true,
      },
    });

    return {
      count: items.length,
      items,
    };
  }

  @Get("alerts")
  async alerts(@Query("limit") requestedLimit?: string) {
    const parsedLimit = Number(requestedLimit ?? 10);
    const limit = Number.isFinite(parsedLimit)
      ? Math.min(Math.max(Math.floor(parsedLimit), 1), 100)
      : 10;

    const items = await this.prisma.securityAlert.findMany({
      orderBy: { createdAt: "desc" },
      take: limit,
      select: {
        id: true,
        title: true,
        description: true,
        severity: true,
        status: true,
        createdAt: true,
        resolvedAt: true,
      },
    });

    return {
      count: items.length,
      items,
    };
  }
}
