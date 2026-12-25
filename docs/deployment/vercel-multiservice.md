# Vercel Multi-Service Deployment Preparation

This branch prepares NusaShield BANKGUARD AI for a single-domain Vercel Services deployment.

## Service routing

| Service | Root | Public path |
|---|---|---|
| security-dashboard | `apps/security-dashboard` | `/` |
| bank-admin | `apps/bank-admin` | `/admin/*` |
| executive-console | `apps/executive-console` | `/executive/*` |
| customer-portal | `apps/customer-portal` | `/customer/*` |
| api-gateway | `services/api-gateway` | `/api/*` |

The three subpath-mounted Next.js applications use matching `basePath` values. The dashboard calls the API through the same origin at `/api/v1` in production. No service bindings are currently required because browser traffic reaches the API through the public `/api/*` rewrite.

## Required Vercel environment variables

Configure these in Vercel Project Settings. Use separate credentials for Production and Preview.

- `DATABASE_URL`: TLS-enabled connection string for the managed PostgreSQL service.
- `AUTH_JWT_SECRET`: a strong random secret (never commit it).
- `SIEM_INGESTION_API_KEY`: a strong ingestion key (never commit it).
- `NEXT_PUBLIC_API_URL`: set to `/api/v1` for production and preview, or leave unset to use the production fallback.

Do not use localhost database URLs in Vercel. Restrict database network access to the extent supported by the database provider and validate TLS certificates.

## Pre-deployment checks

1. Run `pnpm install --frozen-lockfile` from the repository root.
2. Run `pnpm build` from the repository root.
3. Verify the GitHub Actions workflow **Vercel Multi-Service Preflight** is green.
4. Confirm the Vercel Services configuration and all service paths.
5. Configure environment variables and managed PostgreSQL connectivity.
6. Test login, authorization, tenant isolation, health, SIEM API-key protection, and report exports before production exposure.

## Important security note

A public rewrite makes a service reachable from the internet; it does not make its endpoints authorized. The API Gateway must enforce authentication, RBAC, tenant isolation, rate limiting, and audit requirements before production use. Keep health checks limited to non-sensitive status information. Do not expose secrets in browser environment variables.

No Vercel deployment is triggered by this preparation branch. Review and merge the branch only after the preflight checks pass.
