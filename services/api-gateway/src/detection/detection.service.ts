import {
  Injectable,
  ServiceUnavailableException,
} from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { PrismaService } from "../database/prisma.service";

const LOOKBACK_MINUTES = 5;
const BRUTE_FORCE_THRESHOLD = 5;

const DIRECT_RULES = [
  {
    id: "PRIVILEGE_ESCALATION",
    eventType: "PRIVILEGE_ESCALATION",
    title: "PRIVILEGE_ESCALATION_DETECTED",
    severity: "CRITICAL" as const,
    description: "A privilege escalation event was reported.",
  },
  {
    id: "SUSPICIOUS_LOGIN",
    eventType: "SUSPICIOUS_LOGIN",
    title: "SUSPICIOUS_LOGIN_DETECTED",
    severity: "HIGH" as const,
    description: "A suspicious login event was reported.",
  },
  {
    id: "ACCOUNT_TAKEOVER",
    eventType: "ACCOUNT_TAKEOVER_INDICATOR",
    title: "ACCOUNT_TAKEOVER_INDICATOR_DETECTED",
    severity: "CRITICAL" as const,
    description: "An account takeover indicator was reported.",
  },
  {
    id: "MALICIOUS_CONNECTION",
    eventType: "MALICIOUS_CONNECTION",
    title: "MALICIOUS_CONNECTION_DETECTED",
    severity: "HIGH" as const,
    description: "A potentially malicious network connection was reported.",
  },
  {
    id: "IOC_MATCH",
    eventType: "IOC_MATCH",
    title: "THREAT_INTELLIGENCE_IOC_MATCH",
    severity: "HIGH" as const,
    description: "An event matched a reported indicator of compromise.",
  },
] as const;

@Injectable()
export class DetectionService {
  constructor(private readonly prisma: PrismaService) {}

  private getTenantId(): string {
    const tenantId = process.env.SIEM_DEFAULT_TENANT_ID;

    if (!tenantId) {
      throw new ServiceUnavailableException(
        "SIEM_DEFAULT_TENANT_ID is not configured.",
      );
    }

    return tenantId;
  }

  private getPayloadObject(
    value: Prisma.JsonValue,
  ): Prisma.JsonObject {
    if (
      value !== null &&
      typeof value === "object" &&
      !Array.isArray(value)
    ) {
      return value as Prisma.JsonObject;
    }

    return {};
  }

  private getPayloadString(
    payload: Prisma.JsonObject,
    keys: string[],
  ): string | undefined {
    for (const key of keys) {
      const value = payload[key];

      if (typeof value === "string" && value.trim().length > 0) {
        return value.trim();
      }
    }

    return undefined;
  }

  private async createAlert(input: {
    tenantId: string;
    eventId: string;
    title: string;
    description: string;
    severity: "HIGH" | "CRITICAL";
    ruleId: string;
    matchedEventCount: number;
    windowMinutes: number;
  }) {
    try {
      return await this.prisma.$transaction(async (tx) => {
        const existing = await tx.securityAlert.findFirst({
          where: {
            tenantId: input.tenantId,
            eventId: input.eventId,
            title: input.title,
          },
        });

        if (existing) {
          return null;
        }

        const alert = await tx.securityAlert.create({
          data: {
            tenantId: input.tenantId,
            eventId: input.eventId,
            title: input.title,
            description: input.description,
            severity: input.severity,
            status: "NEW",
          },
        });

        await tx.auditLog.create({
          data: {
            tenantId: input.tenantId,
            action: "DETECTION_ALERT_CREATED",
            resource: "SECURITY_ALERT",
            resourceId: alert.id,
            metadata: {
              ruleId: input.ruleId,
              matchedEventCount: input.matchedEventCount,
              windowMinutes: input.windowMinutes,
              detectionEngine: "NUSASHIELD_DETECTION_V1",
            },
          },
        });

        return alert;
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        // Another concurrent evaluation created the same alert.
        // The failed transaction also rolls back its audit log.
        return null;
      }

      throw error;
    }
  }

  async evaluate() {
    const tenantId = this.getTenantId();
    const now = new Date();

    const createdAlerts: Array<{
      id: string;
      title: string;
      severity: string;
      eventId: string | null;
    }> = [];

    // Rule 1: repeated authentication failures.
    const bruteForceCutoff = new Date(
      now.getTime() - LOOKBACK_MINUTES * 60 * 1000,
    );

    const failedEvents = await this.prisma.securityEvent.findMany({
      where: {
        tenantId,
        eventType: {
          in: ["AUTHENTICATION_FAILED", "LOGIN_FAILED"],
        },
        occurredAt: {
          gte: bruteForceCutoff,
          lte: now,
        },
      },
      orderBy: {
        occurredAt: "desc",
      },
      take: 1000,
    });

    const groups = new Map<
      string,
      typeof failedEvents
    >();

    for (const event of failedEvents) {
      const payload = this.getPayloadObject(event.rawPayload);

      const account = this.getPayloadString(payload, [
        "accountId",
        "username",
        "userId",
      ]);

      const ip = this.getPayloadString(payload, [
        "sourceIp",
        "sourceIP",
        "ipAddress",
        "ip",
      ]);

      const keys: string[] = [];

      if (account) keys.push(`account:${account}`);
      if (ip) keys.push(`ip:${ip}`);

      for (const key of keys) {
        const group = groups.get(key) ?? [];
        group.push(event);
        groups.set(key, group);
      }
    }

    for (const [groupKey, events] of groups) {
      const uniqueEvents = [
        ...new Map(events.map((event) => [event.id, event])).values(),
      ];

      if (uniqueEvents.length < BRUTE_FORCE_THRESHOLD) {
        continue;
      }

      const latestEvent = uniqueEvents[0];

      if (!latestEvent) continue;

      const alert = await this.createAlert({
        tenantId,
        eventId: latestEvent.id,
        title: "BRUTE_FORCE_DETECTED",
        description:
          `Detected ${uniqueEvents.length} failed authentication events ` +
          `within ${LOOKBACK_MINUTES} minutes. Group: ${groupKey}.`,
        severity: "HIGH",
        ruleId: "AUTH_FAILURE_BURST",
        matchedEventCount: uniqueEvents.length,
        windowMinutes: LOOKBACK_MINUTES,
      });

      if (alert) {
        createdAlerts.push({
          id: alert.id,
          title: alert.title,
          severity: alert.severity,
          eventId: alert.eventId,
        });
      }
    }

    // Rules 2-6: explicit security event types.
    const directCutoff = new Date(
      now.getTime() - 24 * 60 * 60 * 1000,
    );

    const directEvents = await this.prisma.securityEvent.findMany({
      where: {
        tenantId,
        eventType: {
          in: DIRECT_RULES.map((rule) => rule.eventType),
        },
        occurredAt: {
          gte: directCutoff,
          lte: now,
        },
      },
      orderBy: {
        occurredAt: "desc",
      },
      take: 500,
    });

    for (const event of directEvents) {
      const rule = DIRECT_RULES.find(
        (item) => item.eventType === event.eventType,
      );

      if (!rule) continue;

      const alert = await this.createAlert({
        tenantId,
        eventId: event.id,
        title: rule.title,
        description: rule.description,
        severity: rule.severity,
        ruleId: rule.id,
        matchedEventCount: 1,
        windowMinutes: 1440,
      });

      if (alert) {
        createdAlerts.push({
          id: alert.id,
          title: alert.title,
          severity: alert.severity,
          eventId: alert.eventId,
        });
      }
    }

    return {
      engine: "NUSASHIELD_DETECTION_V1",
      evaluatedAt: now.toISOString(),
      tenantId,
      rulesEvaluated: [
        "AUTH_FAILURE_BURST",
        ...DIRECT_RULES.map((rule) => rule.id),
      ],
      eventsEvaluated: failedEvents.length + directEvents.length,
      alertsCreated: createdAlerts.length,
      alerts: createdAlerts,
      note: "Rule-based detection. No autonomous blocking or response actions.",
    };
  }

  getRules() {
    return [
      {
        id: "AUTH_FAILURE_BURST",
        name: "Brute Force Detection",
        description: "At least 5 failed login events within 5 minutes, grouped by account or IP.",
        severity: "HIGH",
        enabled: true,
      },
      ...DIRECT_RULES.map((rule) => ({
        id: rule.id,
        name: rule.title,
        description: rule.description,
        severity: rule.severity,
        enabled: true,
      })),
    ];
  }
}