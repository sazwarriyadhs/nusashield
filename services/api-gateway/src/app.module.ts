import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { ConfigModule } from "@nestjs/config";
import { DatabaseModule } from "./database/database.module";
import { HealthModule } from "./health/health.module";
import { DashboardModule } from "./dashboard/dashboard.module";
import { ReportsModule } from "./reports/reports.module";
import { SiemModule } from "./siem/siem.module";
import { DetectionModule } from "./detection/detection.module";
import { ThreatIntelligenceModule } from "./threat-intelligence/threat-intelligence.module";
import { IdentityModule } from "./identity/identity.module";
import { VulnerabilitiesModule } from "./vulnerabilities/vulnerabilities.module";
import { ComplianceModule } from "./compliance/compliance.module";
import { AuthModule } from "./auth/auth.module";
import { JwtAuthGuard } from "./auth/jwt-auth.guard";
import { PermissionsGuard } from "./auth/permissions.guard";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: "../../.env",
    }),
    AuthModule,
    DatabaseModule,
    HealthModule,
    DashboardModule,
    ReportsModule,
    SiemModule,
    DetectionModule,
    ThreatIntelligenceModule,
    IdentityModule,
    VulnerabilitiesModule,
    ComplianceModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: PermissionsGuard },
  ],
})
export class AppModule {}