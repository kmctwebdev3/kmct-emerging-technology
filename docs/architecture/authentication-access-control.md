# Authentication & Access Control Architecture

## Overview

This document details the authentication and authorization model for the **KI2C Payload CMS** internal management suite.

The CMS is internal and intended exclusively for KI2C staff. Unauthenticated public visitors cannot access the admin panel or mutate CMS data.

---

## Role Model

The application enforces a 2-tier role hierarchy:

| Role | Slug | Description | Access Summary |
|---|---|---|---|
| **Admin** | `admin` | System Administrator | Full CMS access, user creation/deletion, role assignment, collection & global management. |
| **Editor** | `editor` | Content Editor | Manage pages, media, events, draft/publish content, edit SEO. **No access** to user management or role assignment. |

---

## Collection Access Matrix

| Collection | Operation | Public | Editor | Admin | Access Function |
|---|---|---|---|---|---|
| **Users** | `create` | ❌ | ❌ | ✅ | `isAdmin` (except 1st user bootstrap) |
| | `read` | ❌ | 👤 Self Only | ✅ All | `adminOrSelf` |
| | `update` | ❌ | 👤 Self Only | ✅ All | `adminOrSelf` |
| | `delete` | ❌ | ❌ | ✅ | `isAdmin` |
| | `role field update` | ❌ | ❌ | ✅ | `isAdminFieldAccess` |
| **Media** | `create` | ❌ | ✅ | ✅ | `isAdminOrEditor` |
| | `read` | ✅ Public | ✅ | ✅ | `() => true` |
| | `update` | ❌ | ✅ | ✅ | `isAdminOrEditor` |
| | `delete` | ❌ | ✅ | ✅ | `isAdminOrEditor` |

---

## Access Control Helpers (`src/access/`)

- **`isAdmin`**: `req.user?.role === 'admin'`
- **`isAdminOrEditor`**: `req.user?.role === 'admin' || req.user?.role === 'editor'`
- **`authenticated`**: `Boolean(req.user)`
- **`adminOrSelf`**: `admin` returns `true`; `editor` returns `{ id: { equals: req.user.id } }`.

---

## Security Safeguards

1. **Self-Privilege Escalation Protection**:
   The `role` field on the `Users` collection has field-level access control (`isAdminFieldAccess`). Editors cannot modify their own `role` field or elevate their privileges via REST, GraphQL, Local API, or UI.

2. **Last Admin Deletion Safeguard**:
   A `beforeDelete` hook in `Users.ts` checks total users with `role: 'admin'`. Deleting the last remaining Admin account is blocked with a security exception.

3. **First Admin Bootstrap**:
   When no users exist in a fresh database, a `beforeValidate` hook automatically assigns `role: 'admin'` to the first user created, ensuring safe initial setup without lockout.
