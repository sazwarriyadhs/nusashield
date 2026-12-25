import {
  Injectable,
  UnauthorizedException,
  ServiceUnavailableException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { PrismaService } from "../database/prisma.service";
import * as argon2 from "argon2";

interface AuthAccount {
  id: string;
  tenant_id: string;
  email: string;
  password_hash: string;
  role: string;
  permissions: string[];
  is_active: boolean;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  private async audit(
    account: AuthAccount | null,
    email: string,
    action: string,
    success: boolean,
  ) {
    try {
      await this.prisma.$executeRaw`
        INSERT INTO auth_audit_logs
          (tenant_id, account_id, email, action, success)
        VALUES (
          ${account?.tenant_id ?? null},
          ${account?.id ?? null}::uuid,
          ${email},
          ${action},
          ${success}
        )
      `;
    } catch {
      // Audit storage failures must be monitored.
      // Never log passwords, tokens, or password hashes.
    }
  }

  async login(emailInput: string, password: string, tenantInput: string) {
    const email = emailInput.trim().toLowerCase();
    const tenantId = tenantInput.trim();

    if (
      !email ||
      !password ||
      !tenantId ||
      email.length > 255 ||
      tenantId.length > 100 ||
      password.length > 1024
    ) {
      throw new UnauthorizedException("Invalid credentials.");
    }

    let accounts: AuthAccount[];

    try {
      accounts = await this.prisma.$queryRaw<AuthAccount[]>`
        SELECT id, tenant_id, email, password_hash, role,
               permissions, is_active
        FROM auth_accounts
        WHERE tenant_id = ${tenantId}
          AND email = ${email}
        LIMIT 1
      `;
    } catch {
      throw new ServiceUnavailableException(
        "Authentication storage is unavailable.",
      );
    }

    const account = accounts[0] ?? null;

    let valid = false;

    if (account) {
      try {
        valid = await argon2.verify(account.password_hash, password);
      } catch {
        valid = false;
      }
    }

    if (!account || !valid || !account.is_active) {
      await this.audit(account, email, "LOGIN", false);
      throw new UnauthorizedException("Invalid credentials.");
    }

    const payload = {
      sub: account.id,
      tenantId: account.tenant_id,
      email: account.email,
      role: account.role,
      permissions: account.permissions ?? [],
    };

    const accessToken = await this.jwt.signAsync(payload);

    await this.prisma.$executeRaw`
      UPDATE auth_accounts
      SET last_login_at = NOW(), updated_at = NOW()
      WHERE id = ${account.id}::uuid
        AND tenant_id = ${account.tenant_id}
    `;

    await this.audit(account, email, "LOGIN", true);

    return {
      accessToken,
      tokenType: "Bearer",
      expiresIn: 900,
      user: {
        id: account.id,
        email: account.email,
        tenantId: account.tenant_id,
        role: account.role,
        permissions: account.permissions ?? [],
      },
    };
  }
}