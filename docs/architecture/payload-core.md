# Payload Core Configuration Architecture

## Overview

This document details the core configuration architecture for **Payload CMS 3.88.0** in the **KI2C** project.

The architecture emphasizes modularity, developer-owned admin UI customization, server-side Payload Local API data access, minimal dependencies, and explicit type safety.

---

## Directory & File Structure

```
src/
├── payload.config.ts             # Central root composition & Payload buildConfig
│
├── collections/                  # Foundation & Business collections
│   ├── Users.ts                  # Auth & User management collection
│   ├── Media.ts                  # Media uploads collection
│   └── index.ts                  # Explicit collection exports array
│
├── access/                       # Centralized type-safe access control utilities
│   ├── isAdmin.ts
│   ├── isAdminOrEditor.ts
│   ├── authenticated.ts
│   ├── adminOrSelf.ts
│   └── index.ts
│
├── admin/                        # Developer-owned admin UI branding & components
│   ├── components/               # Custom React components (Logo, Icon, DashboardWelcome)
│   ├── styles/                   # Design tokens SCSS & theme overrides
│   └── README.md
│
└── lib/
    ├── env/
    │   └── server.ts            # Server-side environment variable validator
    ├── auth/
    │   └── preview.ts           # Server-side preview authorization checker
    └── payload/
        └── getPayload.ts        # Server-side Payload Local API helper
```

---

## Key Architectural Decisions

### 1. Modular Configuration Composition
`src/payload.config.ts` serves strictly as the central composition root. Collections, access control, environment validation, and admin components are declared in dedicated modules under `src/` and imported explicitly into `payload.config.ts`. Dynamic filesystem auto-loading is avoided.

### 2. Payload Local API vs. API Routes
For internal server-side data fetching (Server Components, Route Handlers, Server Actions), the project uses the **Payload Local API** via `@/lib/payload/getPayload`:

```ts
import { getPayload } from '@/lib/payload/getPayload'

const payload = await getPayload()
const users = await payload.find({ collection: 'users' })
```

This bypasses HTTP network overhead and avoids duplicating Next.js API routes internally.

### 3. REST API & GraphQL Policy
* **REST API**: Retained for external integrations and standard CMS REST operations.
* **GraphQL**: **Disabled** (`graphQL: { disable: true }` in `payload.config.ts`). The KI2C architecture relies exclusively on REST and Payload Local API.

### 4. MongoDB Adapter & DNS Resolution
* Database adapter: `@payloadcms/db-mongodb` with `mongooseAdapter`.
* Environment variable: `DATABASE_URL` validated server-side by `@/lib/env/server`.
* Unconditional global `dns.setServers` overrides have been removed from `payload.config.ts` to preserve standard Node.js & container networking behavior across development and cloud deployment environments.

### 5. Developer-Owned Admin Branding
Admin UI styling (design tokens, colors, sidebar geometry, logos, dashboard cards) is code-owned under `src/admin/`. No CMS fields or Admin Settings globals are created in the database for CMS editors to alter visual identity.
