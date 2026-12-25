import { BadRequestException, Injectable } from "@nestjs/common";
import {
  Prisma,
  SecuritySeverity,
  ThreatIndicatorType,
} from "@prisma/client";
import { PrismaService } from "../database/prisma.service";

const TENANT = process.env.SIEM_DEFAULT_TENANT_ID || "nusashield-demo";
const ALERT_TITLE = "THREAT_INTELLIGENCE_IOC_MATCH";

type IndicatorInput = {
  type: string;
  value: string;
  source?: string;
  confidence?: number;
  severity?: string;
  expiresAt?: string | null;
};

@Injectable()
export class ThreatIntelligenceService {
  constructor(private readonly prisma: PrismaService) {}

  private validate(input: IndicatorInput) {
    const allowedTypes = ["IPV4", "DOMAIN", "URL", "SHA256"];
    const allowedSeverities = ["INFO", "LOW", "MEDIUM", "HIGH", "CRITICAL"];

    if (!input || !allowedTypes.includes(input.type)) {
      throw new BadRequestException("Unsupported IOC type.");
    }

    if (typeof input.value !== "string" || !input.value.trim()) {
      throw new BadRequestException("IOC value is required.");
    }

    const type = input.type as ThreatIndicatorType;
    let value = input.value.trim();

    if (type === "DOMAIN") value = value.toLowerCase().replace(/\.$/, "");
    if (type === "SHA256") value = value.toLowerCase();

    if (type === "IPV4" &&
      !/^(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)$/.test(value)) {
      throw new BadRequestException("Invalid IPv4 indicator.");
    }

    if (type === "DOMAIN" &&
      !/^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(value)) {
      throw new BadRequestException("Invalid domain indicator.");
    }

    if (type === "SHA256" && !/^[a-f0-9]{64}$/.test(value)) {
      throw new BadRequestException("Invalid SHA256 indicator.");
    }

    if (type === "URL") {
      let parsed: URL;
      try {
        parsed = new URL(value);
      } catch {
        throw new BadRequestException("Invalid URL indicator.");
      }

      if (!["http:", "https:"].includes(parsed.protocol)) {
        throw new BadRequestException("Only HTTP and HTTPS URLs are supported.");
      }
    }

    const confidence = input.confidence ?? 50;
    if (!Number.isInteger(confidence) || confidence < 0 || confidence > 100) {
      throw new BadRequestException("Confidence must be between 0 and 100.");
    }

    const severity = input.severity ?? "MEDIUM";
    if (!allowedSeverities.includes(severity)) {
      throw new BadRequestException("Invalid severity.");
    }

    let expiresAt: Date | null = null;
    if (input.expiresAt) {
      expiresAt = new Date(input.expiresAt);
      if (Number.isNaN(expiresAt.getTime())) {
        throw new BadRequestException("Invalid expiration date.");
      }
    }

    return {
      type,
      value,
      confidence,
      severity: severity as SecuritySeverity,
      source: (input.source || "MANUAL_SYNTHETIC_FEED").slice(0, 255),
      expiresAt,
    };
  }

  async ingest(body: { indicators?: IndicatorInput[] }) {
    if (!Array.isArray(body?.indicators) ||
      body.indicators.length < 1 ||
      body.indicators.length > 500) {
      throw new BadRequestException("Provide between 1 and 500 indicators.");
    }

    const results = [];
    let created = 0;
    let updated = 0;

    for (const raw of body.indicators) {
      const item = this.validate(raw);

      const record = await this.prisma.threatIndicator.upsert({
        where: {
          tenantId_type_value: {
            tenantId: TENANT,
            type: item.type,
            value: item.value,
          },
        },
        create: {
          tenantId: TENANT,
          ...item,
        },
        update: {
          source: item.source,
          confidence: item.confidence,
          severity: item.severity,
          expiresAt: item.expiresAt,
          status: "ACTIVE",
          lastSeenAt: new Date(),
        },
      });

      if (record.createdAt.getTime() >= Date.now() - 3000) {
        created++;
      } else {
        updated++;
      }

      results.push({
        id: record.id,
        type: record.type,
        value: record.value,
        confidence: record.confidence,
        severity: record.severity,
        status: record.status,
      });
    }

    await this.prisma.auditLog.create({
      data: {
        tenantId: TENANT,
        action: "THREAT_INTELLIGENCE_FEED_INGESTED",
        resource: "THREAT_INDICATOR",
        metadata: {
          submitted: body.indicators.length,
          created,
          updated,
          source: "API",
        },
      },
    });

    return {
      submitted: body.indicators.length,
      created,
      updated,
      indicators: results,
    };
  }

  async list() {
    const now = new Date();

    await this.prisma.threatIndicator.updateMany({
      where: {
        tenantId: TENANT,
        status: "ACTIVE",
        expiresAt: { lte: now },
      },
      data: { status: "EXPIRED" },
    });

    return this.prisma.threatIndicator.findMany({
      where: { tenantId: TENANT },
      orderBy: { createdAt: "desc" },
      take: 500,
    });
  }

  async evaluate() {
    const now = new Date();

    await this.prisma.threatIndicator.updateMany({
      where: {
        tenantId: TENANT,
        status: "ACTIVE",
        expiresAt: { lte: now },
      },
      data: { status: "EXPIRED" },
    });

    const indicators = await this.prisma.threatIndicator.findMany({
      where: {
        tenantId: TENANT,
        status: "ACTIVE",
        OR: [{ expiresAt: null }, { expiresAt: { gt: now } }],
      },
    });

    const events = await this.prisma.securityEvent.findMany({
      where: {
        tenantId: TENANT,
        occurredAt: {
          gte: new Date(now.getTime() - 24 * 60 * 60 * 1000),
        },
      },
      orderBy: { occurredAt: "desc" },
      take: 1000,
    });

    const matches: Array<Record<string, unknown>> = [];

    for (const event of events) {
      const payload =
        event.rawPayload &&
        typeof event.rawPayload === "object" &&
        !Array.isArray(event.rawPayload)
          ? event.rawPayload as Record<string, unknown>
          : {};

      const candidates = [
        payload.sourceIp,
        payload.sourceIP,
        payload.ipAddress,
        payload.ip,
        payload.domain,
        payload.hostname,
        payload.url,
        payload.sha256,
        payload.fileHash,
        payload.hash,
      ].filter((value): value is string =>
        typeof value === "string" && value.trim().length > 0
      ).map(value => value.trim().toLowerCase());

      for (const indicator of indicators) {
        if (!candidates.includes(indicator.value.toLowerCase())) continue;

        const existing = await this.prisma.securityAlert.findFirst({
          where: {
            tenantId: TENANT,
            eventId: event.id,
            title: ALERT_TITLE,
          },
        });

        let alertId = existing?.id;

        if (!existing) {
          try {
            const alert = await this.prisma.$transaction(async tx => {
              const createdAlert = await tx.securityAlert.create({
                data: {
                  tenantId: TENANT,
                  title: ALERT_TITLE,
                  description:
                    `IOC match: ${indicator.type} ${indicator.value}. ` +
                    `Confidence ${indicator.confidence}%. Source: ${indicator.source}.`,
                  severity: indicator.severity,
                  eventId: event.id,
                },
              });

              await tx.auditLog.create({
                data: {
                  tenantId: TENANT,
                  action: "THREAT_INTELLIGENCE_MATCH",
                  resource: "SECURITY_ALERT",
                  resourceId: createdAlert.id,
                  metadata: {
                    indicatorId: indicator.id,
                    indicatorType: indicator.type,
                    confidence: indicator.confidence,
                    source: indicator.source,
                    eventId: event.id,
                  },
                },
              });

              return createdAlert;
            });

            alertId = alert.id;
          } catch (error) {
            if (
              error instanceof Prisma.PrismaClientKnownRequestError &&
              error.code === "P2002"
            ) {
              // Concurrent evaluator already created this event alert.
            } else {
              throw error;
            }
          }
        }

        matches.push({
          eventId: event.id,
          indicatorId: indicator.id,
          type: indicator.type,
          value: indicator.value,
          confidence: indicator.confidence,
          severity: indicator.severity,
          ...(alertId ? { alertId } : {}),
        });
      }
    }

    return {
      engine: "NUSASHIELD_THREAT_INTELLIGENCE_V1",
      evaluatedAt: now.toISOString(),
      tenantId: TENANT,
      indicatorsEvaluated: indicators.length,
      eventsEvaluated: events.length,
      matchesFound: matches.length,
      matches,
      note: "IOC matching only. No autonomous blocking or response actions.",
    };
  }
}