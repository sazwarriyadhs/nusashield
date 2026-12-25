import { Module } from "@nestjs/common";
import { SiemApiKeyGuard } from "./siem-api-key.guard";
import { SiemController } from "./siem.controller";
import { SiemService } from "./siem.service";

@Module({
  controllers: [SiemController],
  providers: [SiemService, SiemApiKeyGuard],
})
export class SiemModule {}