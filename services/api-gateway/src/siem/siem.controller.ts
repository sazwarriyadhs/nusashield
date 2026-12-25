import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Query,
  UseGuards,
} from "@nestjs/common";
import { SiemApiKeyGuard } from "./siem-api-key.guard";
import { SiemService } from "./siem.service";
import { Public } from "../auth/decorators/public.decorator";

@Public()
@Controller("siem")
@UseGuards(SiemApiKeyGuard)
export class SiemController {
  constructor(private readonly siem: SiemService) {}

  @Post("events")
  @HttpCode(201)
  ingestEvent(@Body() body: unknown) {
    return this.siem.ingest(body);
  }

  @Get("events")
  listEvents(
    @Query("page") page?: string,
    @Query("limit") limit?: string,
    @Query("severity") severity?: string,
    @Query("source") source?: string,
    @Query("search") search?: string,
  ) {
    return this.siem.listEvents({
      ...(page !== undefined ? { page } : {}),
      ...(limit !== undefined ? { limit } : {}),
      ...(severity !== undefined ? { severity } : {}),
      ...(source !== undefined ? { source } : {}),
      ...(search !== undefined ? { search } : {}),
    });
  }

  @Get("alerts")
  listAlerts(
    @Query("page") page?: string,
    @Query("limit") limit?: string,
    @Query("status") status?: string,
    @Query("severity") severity?: string,
  ) {
    return this.siem.listAlerts({
      ...(page !== undefined ? { page } : {}),
      ...(limit !== undefined ? { limit } : {}),
      ...(status !== undefined ? { status } : {}),
      ...(severity !== undefined ? { severity } : {}),
    });
  }
}