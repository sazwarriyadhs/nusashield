import { Module } from "@nestjs/common";
import { DatabaseModule } from "../database/database.module";
import { ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { JwtAuthGuard } from "./jwt-auth.guard";
import { PermissionsGuard } from "./permissions.guard";

@Module({
  imports: [
    DatabaseModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const secret = config.get<string>("AUTH_JWT_SECRET");

        if (!secret || Buffer.byteLength(secret, "utf8") < 32) {
          throw new Error(
            "AUTH_JWT_SECRET must contain at least 32 bytes.",
          );
        }

        return {
          secret,
          signOptions: {
            issuer: "nusashield-bankguard",
            audience: "nusashield-applications",
            expiresIn: 900,
          },
          verifyOptions: {
            issuer: "nusashield-bankguard",
            audience: "nusashield-applications",
          },
        };
      },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtAuthGuard, PermissionsGuard],
  exports: [JwtModule, AuthService, JwtAuthGuard, PermissionsGuard],
})
export class AuthModule {}