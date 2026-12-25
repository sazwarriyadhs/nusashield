import {
  BadRequestException,
  Injectable,
  ServiceUnavailableException,
} from "@nestjs/common";
import { Prisma, SecuritySeverity } from "@prisma/client";
import { PrismaService } from "../database/prisma.service";

const SEVERITIES = [
  "INFO",
  "LOW",
  "MEDIUM",
  "HIGH",
  "CRITICAL",
] as const;

type Severity = (typeof SEVERITIES)[number];

interface ValidatedEvent {
  source: string;
  eventType: string;
  severity: Severity;
  description: string;
  occurredAt: Date;
  rawPayload: Record<string, unknown>;
}

@Injectable()
export class SiemService {
  constructor(private readonly prisma: PrismaService) {}

  private getTenantId(): string {
    const tenantId = process.env.SIEM_DEFAULT_TENANT_ID?.trim();

    if (!tenantId) {
      throw new ServiceUnavailableException(
        "SIEM tenant configuration is missing.",
      );
    }

    return tenantId;
  }

  private validateEvent(body: unknown): ValidatedEvent {
    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body)
    ) {
      throw new BadRequestException("Request body must be an object.");
    }

    const input = body as Record<string, unknown>;

    const source =
      typeof input.source === "string" ? input.source.trim() : "";

    const eventType =
      typeof input.eventType === "string" ? input.eventType.trim() : "";

    const description =
      typeof input.description === "string"
        ? input.description.trim()
        : "";

    const severity =
      typeof input.severity === "string"
        ? input.severity.toUpperCase()
        : "INFO";

    if (!source || source.length > 100) {
      throw new BadRequestException("Invalid source. Maximum length is 100.");
    }

    if (!eventType || eventType.length > 150) {
      throw new BadRequestException(
        "Invalid eventType. Maximum length is 150.",
      );
    }

    if (!description || description.length > 10000) {
      throw new BadRequestException("Invalid event description.");
    }

    if (!SEVERITIES.includes(severity as Severity)) {
      throw new BadRequestException("Unsupported severity.");
    }

    const occurredAt =
      input.occurredAt === undefined
        ? new Date()
        : new Date(String(input.occurredAt));

    if (Number.isNaN(occurredAt.getTime())) {
      throw new BadRequestException("Invalid occurredAt timestamp.");
    }

    const rawPayload = input.rawPayload;

    if (
      !rawPayload ||
      typeof rawPayload !== "object" ||
      Array.isArray(rawPayload)
    ) {
      throw new BadRequestException(
        "rawPayload must be a JSON object.",
      );
    }

    let serialized: string;

    try {
      serialized = JSON.stringify(rawPayload);
    } catch {
      throw new BadRequestException("rawPayload is not valid JSON.");
    }

    if (!serialized || serialized.length > 100000) {
      throw new BadRequestException(
        "rawPayload exceeds the 100 KB limit.",
      );
    }

    return {
      source,
      eventType,
      description,
      severity: severity as Severity,
      occurredAt,
      rawPayload: JSON.parse(serialized) as Record<string, unknown>,
    };
  }

  async ingest(body: unknown) {
    const input = this.validateEvent(body);
    const tenantId = this.getTenantId();

    return this.prisma.$transaction(async (tx) => {
      const event = await tx.securityEvent.create({
        data: {
          tenantId,
          source: input.source,
          eventType: input.eventType,
          severity: input.severity as SecuritySeverity,
          description: input.description,
          occurredAt: input.occurredAt,
          rawPayload: input.rawPayload as Prisma.InputJsonValue,
        },
      });

      let alert = null;

      if (
        input.severity === "HIGH" ||
        input.severity === "CRITICAL"
      ) {
        alert = await tx.securityAlert.create({
          data: {
            tenantId,
            eventId: event.id,
            title: `${input.severity}: ${input.eventType}`,
            description: input.description,
            severity: input.severity as SecuritySeverity,
            status: "NEW",
          },
        });
      }

      await tx.auditLog.create({
        data: {
          tenantId,
          action: "SIEM_EVENT_INGESTED",
          resource: "SECURITY_EVENT",
          resourceId: event.id,
          metadata: {
            source: input.source,
            eventType: input.eventType,
            severity: input.severity,
            alertCreated: alert !== null,
          },
        },
      });

      return {
        accepted: true,
        event,
        alert,
      };
    });
  }

  async listEvents(query: {
    page?: string;
    limit?: string;
    severity?: string;
    source?: string;
    search?: string;
  }) {
    const tenantId = this.getTenantId();

    const page = Math.max(1, Number.parseInt(query.page ?? "1", 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Number.parseInt(query.limit ?? "20", 10) || 20),
    );

    const where: Prisma.SecurityEventWhereInput = { tenantId };

    if (query.severity) {
      const severity = query.severity.toUpperCase();

      if (!SEVERITIES.includes(severity as Severity)) {
        throw new BadRequestException("Unsupported severity filter.");
      }

      where.severity = severity as SecuritySeverity;
    }

    if (query.source?.trim()) {
      where.source = { contains: query.source.trim(), mode: "insensitive" };
    }

    if (query.search?.trim()) {
      const search = query.search.trim();

      where.OR = [
        { description: { contains: search, mode: "insensitive" } },
        { eventType: { contains: search, mode: "insensitive" } },
        { source: { contains: search, mode: "insensitive" } },
      ];
    }

    const [total, items] = await Promise.all([
      this.prisma.securityEvent.count({ where }),
      this.prisma.securityEvent.findMany({
        where,
        orderBy: { occurredAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          source: true,
          eventType: true,
          severity: true,
          description: true,
          occurredAt: true,
          ingestedAt: true,
        },
      }),
    ]);

    return {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      items,
    };
  }

  async listAlerts(query: {
    page?: string;
    limit?: string;
    status?: string;
    severity?: string;
  }) {
    const tenantId = this.getTenantId();

    const page = Math.max(1, Number.parseInt(query.page ?? "1", 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Number.parseInt(query.limit ?? "20", 10) || 20),
    );

    const where: Prisma.SecurityAlertWhereInput = { tenantId };

    if (query.status) {
      const statuses = [
        "NEW",
        "INVESTIGATING",
        "ESCALATED",
        "RESOLVED",
        "FALSE_POSITIVE",
      ];

      const status = query.status.toUpperCase();

      if (!statuses.includes(status)) {
        throw new BadRequestException("Unsupported alert status.");
      }

      if (status !== undefined) {
        where.status = status as NonNullable<Prisma.EnumAlertStatusFilter["equals"]>;
      }
    }

    if (query.severity) {
      const severity = query.severity.toUpperCase();

      if (!SEVERITIES.includes(severity as Severity)) {
        throw new BadRequestException("Unsupported severity filter.");
      }

      where.severity = severity as SecuritySeverity;
    }

    const [total, items] = await Promise.all([
      this.prisma.securityAlert.count({ where }),
      this.prisma.securityAlert.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);

    return {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      items,
    };
  }
}