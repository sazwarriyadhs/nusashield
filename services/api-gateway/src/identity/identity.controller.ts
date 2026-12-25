import { Controller, Get, Query } from "@nestjs/common";
import { IdentityService } from "./identity.service";

@Controller("identity")
export class IdentityController {
  constructor(private readonly identity: IdentityService) {}

  @Get("summary")
  summary() {
    return this.identity.summary();
  }

  @Get("users")
  users(@Query("limit") limit?: string) {
    return this.identity.users(limit);
  }

  @Get("roles")
  roles() {
    return this.identity.roles();
  }

  @Get("access-reviews")
  accessReviews(@Query("limit") limit?: string) {
    return this.identity.accessReviews(limit);
  }
}