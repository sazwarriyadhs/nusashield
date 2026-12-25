import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { REQUIRED_PERMISSIONS } from "./decorators/permissions.decorator";
import type { Request } from "express";
import type { AuthPrincipal } from "./jwt-auth.guard";

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<string[]>(
      REQUIRED_PERMISSIONS,
      [context.getHandler(), context.getClass()],
    );

    if (!required?.length) return true;

    const request = context.switchToHttp().getRequest<
      Request & { user?: AuthPrincipal }
    >();

    const principal = request.user;

    if (!principal) {
      throw new ForbiddenException("Authenticated principal required.");
    }

    const granted = new Set(principal.permissions ?? []);

    if (!required.every((permission) => granted.has(permission))) {
      throw new ForbiddenException("Insufficient permissions.");
    }

    return true;
  }
}