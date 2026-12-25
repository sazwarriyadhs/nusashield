import { Injectable } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service";

@Injectable()
export class IdentityService {
  constructor(private readonly prisma: PrismaService) {}

  private get tenantId(): string {
    return process.env.SIEM_DEFAULT_TENANT_ID ?? "nusashield-demo";
  }

  async summary() {
    const tenantId = this.tenantId;

    const [
      totalUsers,
      totalRoles,
      totalReviews,
      pendingReviews,
      approvedReviews,
      rejectedReviews,
      revokedReviews,
    ] = await Promise.all([
      this.prisma.user.count({ where: { tenantId } }),
      this.prisma.identityRole.count({ where: { tenantId } }),
      this.prisma.identityAccessReview.count({ where: { tenantId } }),
      this.prisma.identityAccessReview.count({
        where: { tenantId, status: "PENDING" },
      }),
      this.prisma.identityAccessReview.count({
        where: { tenantId, status: "APPROVED" },
      }),
      this.prisma.identityAccessReview.count({
        where: { tenantId, status: "REJECTED" },
      }),
      this.prisma.identityAccessReview.count({
        where: { tenantId, status: "REVOKED" },
      }),
    ]);

    return {
      generatedAt: new Date().toISOString(),
      totalUsers,
      totalRoles,
      totalReviews,
      pendingReviews,
      reviewStatus: {
        APPROVED: approvedReviews,
        REJECTED: rejectedReviews,
        REVOKED: revokedReviews,
        PENDING: pendingReviews,
      },
    };
  }

  async users(requestedLimit?: string) {
    const parsed = Number(requestedLimit ?? 20);
    const take = Number.isFinite(parsed)
      ? Math.min(Math.max(Math.floor(parsed), 1), 100)
      : 20;

    const items = await this.prisma.user.findMany({
      where: { tenantId: this.tenantId },
      orderBy: { createdAt: "desc" },
      take,
      select: {
        id: true,
        createdAt: true,
      },
    });

    return {
      count: items.length,
      items,
      privacy: "Personal information is intentionally excluded.",
    };
  }

  async roles() {
    const items = await this.prisma.identityRole.findMany({
      where: { tenantId: this.tenantId },
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        description: true,
        permissions: true,
        isSystem: true,
        createdAt: true,
      },
    });

    return { count: items.length, items };
  }

  async accessReviews(requestedLimit?: string) {
    const parsed = Number(requestedLimit ?? 20);
    const take = Number.isFinite(parsed)
      ? Math.min(Math.max(Math.floor(parsed), 1), 100)
      : 20;

    const items = await this.prisma.identityAccessReview.findMany({
      where: { tenantId: this.tenantId },
      orderBy: { createdAt: "desc" },
      take,
      select: {
        id: true,
        userId: true,
        reviewerId: true,
        roleName: true,
        status: true,
        reason: true,
        reviewedAt: true,
        dueDate: true,
        createdAt: true,
      },
    });

    return { count: items.length, items };
  }
}