import { Controller, Get, Query } from "@nestjs/common";
import { VulnerabilitiesService } from "./vulnerabilities.service";

@Controller("vulnerabilities")
export class VulnerabilitiesController {
  constructor(private readonly vulnerabilities: VulnerabilitiesService) {}

  @Get("summary")
  summary() {
    return this.vulnerabilities.summary();
  }

  @Get("assets")
  assets(@Query("limit") limit?: string) {
    return this.vulnerabilities.assets(limit);
  }

  @Get("findings")
  findings(@Query("limit") limit?: string) {
    return this.vulnerabilities.findings(limit);
  }
}