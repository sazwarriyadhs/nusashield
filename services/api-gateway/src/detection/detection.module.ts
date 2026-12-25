import { Module } from "@nestjs/common";
import { DetectionController } from "./detection.controller";
import { DetectionService } from "./detection.service";
import { SiemApiKeyGuard } from "../siem/siem-api-key.guard";

@Module({
  controllers: [DetectionController],
  providers: [DetectionService, SiemApiKeyGuard],
})
export class DetectionModule {}