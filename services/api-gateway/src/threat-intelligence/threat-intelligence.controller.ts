import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  UseGuards,
} from "@nestjs/common";
import { SiemApiKeyGuard } from "../siem/siem-api-key.guard";
import { ThreatIntelligenceService } from "./threat-intelligence.service";

@Controller("threat-intelligence")
@UseGuards(SiemApiKeyGuard)
export class ThreatIntelligenceController {
  constructor(private readonly service: ThreatIntelligenceService) {}

  @Post("indicators")
  @HttpCode(201)
  ingest(@Body() body: {
    indicators?: Array<{
      type: string;
      value: string;
      source?: string;
      confidence?: number;
      severity?: string;
      expiresAt?: string | null;
    }>;
  }) {
    return this.service.ingest(body);
  }

  @Get("indicators")
  list() {
    return this.service.list();
  }

  @Post("evaluate")
  @HttpCode(200)
  evaluate() {
    return this.service.evaluate();
  }
}