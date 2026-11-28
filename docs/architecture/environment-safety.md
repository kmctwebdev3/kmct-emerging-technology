# Environment Safety & Secrets Management

## Overview

This document defines the secrets and environment variable safety architecture for the **KI2C Production Foundation**.

---

## Safety Principles

1. **Server-Only Secrets**: Sensitive credentials (`DATABASE_URL`, `PAYLOAD_SECRET`) must never be imported into or exposed to client components, API responses, or browser bundles.
2. **Fail Fast & Explicit**: Missing or malformed required environment variables cause application startup to fail immediately with a sanitized error message.
3. **No Secret Fallbacks**: No hardcoded secrets or empty string fallbacks (`process.env.PAYLOAD_SECRET || ''`) are allowed in application source code.
4. **Zero Secrets in Source Control**: Local `.env` files, production credentials, and connection strings must never be committed to Git repositories.

---

## Environment Variable Classification

| Variable Name | Type | Required | Purpose | Exposure Boundary |
|---|---|---|---|---|
| `DATABASE_URL` | String (URI) | Yes | MongoDB connection string | **Server Only** |
| `PAYLOAD_SECRET` | String | Yes | Payload session signing & encryption key (32+ chars in prod) | **Server Only** |
| `NEXT_PUBLIC_SERVER_URL` | String (URL) | Optional | Public application base URL | **Client Safe** (`NEXT_PUBLIC_`) |

---

## Validation Architecture

Server environment variables are validated at runtime initialization via `src/lib/env/server.ts`:

```ts
import { getServerEnv } from '@/lib/env/server'

const env = getServerEnv()
// env.DATABASE_URL
// env.PAYLOAD_SECRET
```

### Safety Features
- Checks `typeof window !== 'undefined'` to prevent client-side execution.
- Throws sanitized error messages listing missing variable names without revealing secret values.
- Enforces a minimum length constraint (16+ chars) on `PAYLOAD_SECRET` in production environments.

---

## Local Development & Secret Rotation

### Local Setup
1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Populate `.env.local` with local development database URLs and secrets.

### Credential Rotation Guidelines
If a production credential (such as a MongoDB connection string or Payload secret) is ever exposed in logs or commits:
1. **Rotate MongoDB Credentials**: Immediately invalidate the compromised database user in MongoDB Atlas / database management console and generate a new password.
2. **Rotate Payload Secret**: Update `PAYLOAD_SECRET` in deployment environment settings. Note that changing `PAYLOAD_SECRET` invalidates active user sessions, requiring users to log in again.
3. **Deploy Updated Secrets**: Supply the updated values via cloud host environment settings (Vercel, Render, AWS, Docker).
