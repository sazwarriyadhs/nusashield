import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ServiceUnavailableException,
  UnauthorizedException,
} from "@nestjs/common";
import { timingSafeEqual } from "node:crypto";
import type { Request } from "express";

@Injectable()
export class SiemApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const configuredKey = process.env.SIEM_INGESTION_API_KEY;

    if (!configuredKey || configuredKey.length < 32) {
      throw new ServiceUnavailableException(
        "SIEM ingestion is not configured.",
      );
    }

    const request = context.switchToHttp().getRequest<Request>();
    const suppliedKey = request.header("x-api-key");

    if (!suppliedKey) {
      throw new UnauthorizedException("Missing SIEM API key.");
    }

    const expected = Buffer.from(configuredKey, "utf8");
    const actual = Buffer.from(suppliedKey, "utf8");

    if (
      expected.length !== actual.length ||
      !timingSafeEqual(expected, actual)
    ) {
      throw new UnauthorizedException("Invalid SIEM API key.");
    }

    return true;
  }
}