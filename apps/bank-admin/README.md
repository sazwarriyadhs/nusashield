# NusaShield Bank Admin

Bank Security Administration Portal for NusaShield BANKGUARD AI.

## Development

```powershell
pnpm --filter @nusashield/bank-admin dev
```

Open http://localhost:3003.

## Build

```powershell
pnpm --filter @nusashield/bank-admin build
```

## Scope

- User management
- Roles and permissions
- Access reviews
- Security policies
- Audit trail
- Organizations
- Platform settings

## Security

This application currently provides a UI foundation and preview state.
It does not perform live administrative operations.

Production deployment requires authenticated identity integration,
server-side authorization, tenant isolation, audit logging and
security review. Never expose SIEM ingestion secrets to the browser.