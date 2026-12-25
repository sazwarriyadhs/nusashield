import { Controller, Get, Query } from "@nestjs/common";
import { ComplianceService } from "./compliance.service";

@Controller("compliance")
export class ComplianceController {
  constructor(private readonly compliance: ComplianceService) {}

  @Get("summary")
  summary() {
    return this.compliance.summary();
  }

  @Get("frameworks")
  frameworks() {
    return this.compliance.frameworks();
  }

  @Get("controls")
  controls(@Query("limit") limit?: string) {
    return this.compliance.controls(limit);
  }

  @Get("risks")
  risks(@Query("limit") limit?: string) {
    return this.compliance.risks(limit);
  }

  @Get("evidence")
  evidence(@Query("limit") limit?: string) {
    return this.compliance.evidence(limit);
  }
}