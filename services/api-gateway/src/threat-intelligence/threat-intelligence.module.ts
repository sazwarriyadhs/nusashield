import { Module } from "@nestjs/common";
import { SiemApiKeyGuard } from "../siem/siem-api-key.guard";
import { ThreatIntelligenceController } from "./threat-intelligence.controller";
import { ThreatIntelligenceService } from "./threat-intelligence.service";

@Module({
  controllers: [ThreatIntelligenceController],
  providers: [ThreatIntelligenceService, SiemApiKeyGuard],
})
export class ThreatIntelligenceModule {}