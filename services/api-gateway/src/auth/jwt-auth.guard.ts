import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { JwtService } from "@nestjs/jwt";
import { IS_PUBLIC_KEY } from "./decorators/public.decorator";
import type { Request } from "express";

export interface AuthPrincipal {
  sub: string;
  tenantId: string;
  email: string;
  role: string;
  permissions: string[];
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly jwt: JwtService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(
      IS_PUBLIC_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (isPublic) return true;

    const request = context.switchToHttp().getRequest<
      Request & { user?: AuthPrincipal }
    >();

    const header = request.headers.authorization;

    if (!header?.startsWith("Bearer ")) {
      throw new UnauthorizedException("Bearer token required.");
    }

    const token = header.slice(7).trim();

    if (!token || token.length > 8192) {
      throw new UnauthorizedException("Invalid access token.");
    }

    try {
      const payload = await this.jwt.verifyAsync<AuthPrincipal>(token, {
        issuer: "nusashield-bankguard",
        audience: "nusashield-applications",
      });

      if (
        !payload.sub ||
        !payload.tenantId ||
        !payload.email ||
        !payload.role ||
        !Array.isArray(payload.permissions)
      ) {
        throw new Error("Invalid principal.");
      }

      request.user = payload;
      return true;
    } catch {
      throw new UnauthorizedException("Invalid or expired access token.");
    }
  }
}