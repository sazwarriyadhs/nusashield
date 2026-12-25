import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UnauthorizedException,
} from "@nestjs/common";
import type { Request } from "express";
import { AuthService } from "./auth.service";
import { Public } from "./decorators/public.decorator";
import type { AuthPrincipal } from "./jwt-auth.guard";

@Controller("auth")
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Public()
  @Post("login")
  login(
    @Body()
    body: { email?: string; password?: string; tenantId?: string },
  ) {
    if (
      typeof body?.email !== "string" ||
      typeof body?.password !== "string" ||
      typeof body?.tenantId !== "string"
    ) {
      throw new UnauthorizedException("Invalid credentials.");
    }

    return this.auth.login(body.email, body.password, body.tenantId);
  }

  @Get("me")
  me(
    @Req() request: Request & { user?: AuthPrincipal },
  ) {
    if (!request.user) {
      throw new UnauthorizedException();
    }

    const { sub, email, tenantId, role, permissions } = request.user;

    return { id: sub, email, tenantId, role, permissions };
  }
}