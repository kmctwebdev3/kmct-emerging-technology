# Draft / Publish / Versions Architecture

## Overview

This document details the production architecture for **Drafts, Publishing, and Version History** in the **KI2C Payload CMS** project.

The system relies strictly on Payload CMS 3.88.0 native draft versioning (`versions: { drafts: true }`) and the native `_status` field (`'draft' | 'published'`). No custom `status` or duplicate draft collections are created.

---

## Content Lifecycle & Role Permissions

```
     Draft (Editor / Admin Edit)
                 ↓
     Preview (Server Auth Check: Admin | Editor)
                 ↓
     Review (Internal Editorial Review)
                 ↓
   Publish (Admin / Editor Triggers Publish)
                 ↓
     Public (Public Visitors & Crawlers)
```

### Role Matrix

| Action | Admin | Editor | Public Visitor |
| :--- | :--- | :--- | :--- |
| **Create Draft** | ✅ Allowed | ✅ Allowed | ❌ Denied |
| **Edit Draft** | ✅ Allowed | ✅ Allowed | ❌ Denied |
| **Preview Draft** | ✅ Allowed | ✅ Allowed | ❌ Denied (403 Forbidden) |
| **Publish Content** | ✅ Allowed | ✅ Allowed | ❌ Denied |
| **View Published** | ✅ Allowed | ✅ Allowed | ✅ Allowed |
| **View Version History** | ✅ Allowed | ✅ Allowed | ❌ Denied |

---

## Editing a Published Document Lifecycle

When an existing published document is edited by an Admin or Editor:
1. **Payload creates a new draft version** while retaining the existing published record.
2. **Preview Environment** (`/preview?slug=[slug]`) fetches the latest draft state for authorized editors (`draft: true`).
3. **Public Website** (`/`) continues serving the existing published version (`_status === 'published'`).
4. **Publish Event**: When the editor clicks "Publish", Payload updates the published record state, replacing the previous public version.

---

## Data Access Layer (`src/lib/payload/content.ts`)

Server-side queries maintain a strict security separation between public responses and editorial previews:

* **Public Web Content (`getPublishedContent`)**:
  ```ts
  const data = await payload.find({
    collection: 'pages',
    where: { _status: { equals: 'published' } },
    draft: false,
    overrideAccess: false,
  })
  ```

* **Editorial Draft Preview (`getDraftContent`)**:
  ```ts
  const draftData = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    draft: true,
    overrideAccess: true,
  })
  ```

---

## Public Sitemap, SEO & Crawlers

* **Sitemap (`src/app/(frontend)/sitemap.ts`)**: Generated dynamically from published documents only. Drafts are excluded server-side.
* **Robots.txt (`src/app/(frontend)/robots.ts`)**: Explicitly disallows search engine crawlers from indexing `/preview/` or `/admin/` routes.
* **Public Metadata**: SEO titles, meta descriptions, and OpenGraph tags for public routes resolve exclusively from published document states.

---

## Cache Boundary Strategy

* **Public Routes**: Eligible for standard Next.js caching and static revalidation.
* **Preview Route (`/preview`)**: Enforces `export const dynamic = 'force-dynamic'` and `export const revalidate = 0` (`Cache-Control: no-store, max-age=0`), ensuring draft content is never cached on public CDNs.
