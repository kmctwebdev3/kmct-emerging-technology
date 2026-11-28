# Error Handling & Observability Architecture

## Overview

This document details the production **Error Handling and Observability Architecture** for the **KI2C** application (Next.js 16.3.3 + Payload CMS 3.88.0 + MongoDB).

The architecture ensures that the application fails safely, predictably, and diagnosably in production without exposing sensitive credentials, database URLs, or system stack traces to end users.

---

## 1. Request Error Flow & Boundaries

```
                 Public Visitor / Client Request
                                ↓
                   Next.js App Router Route
                                ↓
                Data Access Layer / Payload API
                                ↓
                        MongoDB Execution
                                │
          ┌─────────────────────┴─────────────────────┐
          ↓                                           ↓
  Missing Resource                            Database / Query Crash
          ↓                                           ↓
      notFound()                              logger.error(...)
          ↓                                           ↓
  not-found.tsx (404 UI)                      error.tsx (500 Safe UI)
```

---

## 2. HTTP Error Classifications & Policies

| Code | Status Name | Cause | System Handling | User Response |
| :--- | :--- | :--- | :--- | :--- |
| **400** | Bad Request | Invalid input or malformed payload | Payload validation / Route check | User-friendly field error / JSON |
| **401** | Unauthorized | Unauthenticated request to protected route | Auth check (`verifyPreviewAuthorization`) | Redirect to `/admin/login` / 401 |
| **403** | Forbidden | Authenticated user lacks required role | Role check (`admin` / `editor`) | Clean access denied UI |
| **404** | Not Found | Requested CMS document or slug does not exist | `notFound()` in Server Component | `not-found.tsx` UI |
| **500** | Server Error | Unexpected DB crash or runtime exception | `logger.error` + Next.js Error Boundary | `error.tsx` safe 500 UI |

---

## 3. Data Access Policy: 404 vs 500 Distinction

> [!IMPORTANT]
> **Database failures MUST NEVER be swallowed to return empty fallbacks.**

- **Resource Not Found (404)**: When a database query succeeds but returns 0 matching published documents (`totalDocs === 0`), the Server Component invokes `notFound()`, triggering the 404 UI.
- **Database / System Failure (500)**: If MongoDB is unavailable or Payload throws an unhandled query exception, the exception is propagated to Next.js route error boundaries (`error.tsx`), triggering a 500 response while writing a diagnostic log to the server console.

---

## 4. Server Logging & Secret Redaction Policy

Server logging is handled exclusively via [`src/lib/logger.ts`](file:///d:/KMCT/kiic/src/lib/logger.ts).

### Redaction Rules
The logger automatically redacts sensitive data prior to output:
1. **Secrets**: `DATABASE_URL`, `PAYLOAD_SECRET`, passwords, access tokens, cookies, authorization headers.
2. **MongoDB URIs**: Redacts `mongodb://[user]:[pass]@` to `mongodb://[REDACTED_CREDENTIALS]@`.
3. **Bearer Tokens**: Redacts JWT values to `Bearer [REDACTED_TOKEN]`.

### Log Levels
- **`logger.info`**: Significant lifecycle events (e.g. server boot, cache invalidations).
- **`logger.warn`**: Recoverable warnings (e.g. revalidation running outside Next HTTP request context).
- **`logger.error`**: Critical database or runtime failures.

---

## 5. Development vs. Production Behavior

- **Development Mode**: Detailed error messages and React error overlays are displayed to developers for rapid debugging.
- **Production Mode**: Stack traces, file paths, and database internals are completely suppressed from client HTML and API JSON responses. Server logs retain sanitized diagnostics.
