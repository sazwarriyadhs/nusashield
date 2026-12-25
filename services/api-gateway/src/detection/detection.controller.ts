import {
  Controller,
  Get,
  Post,
  UseGuards,
} from "@nestjs/common";
import { DetectionService } from "./detection.service";
import { SiemApiKeyGuard } from "../siem/siem-api-key.guard";

@Controller("siem/detection")
@UseGuards(SiemApiKeyGuard)
export class DetectionController {
  constructor(
    private readonly detectionService: DetectionService,
  ) {}

  @Get("rules")
  getRules() {
    return this.detectionService.getRules();
  }

  @Post("evaluate")
  evaluate() {
    return this.detectionService.evaluate();
  }
}