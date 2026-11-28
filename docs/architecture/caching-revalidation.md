# Caching & Revalidation Architecture

## Overview

This document details the production-ready **Caching & Revalidation Architecture** for the **KI2C** application (Next.js 16.3.3 + Payload CMS 3.88.0 + MongoDB).

The application uses **Next.js native caching and revalidation** (`unstable_cache`, `revalidateTag`, `revalidatePath`) to deliver fast public page loads while keeping database operations in MongoDB as the single source of truth.

---

## 1. Data Flow Architecture

```
                 MongoDB (Source of Truth)
                            ↓
               Payload CMS (Local API / Drafts)
                            ↓
               Published / Draft Data Stream
                            ↓
              Next.js Data Access Layer (src/lib/payload/content.ts)
                            ↓
 ┌─────────────────────────────────────────────────────┐
 │                CACHE BOUNDARY SPLIT                 │
 ├──────────────────────────┬──────────────────────────┤
 │      Public Request      │     Preview Request      │
 │            ↓             │            ↓             │
 │ Next.js Data Cache       │ Direct Database Fetch    │
 │ (`unstable_cache`)       │ (`force-dynamic`)        │
 │            ↓             │            ↓             │
 │ Public Visitors / CDN    │ Authenticated Editors    │
 └──────────────────────────┴──────────────────────────┘
```

---

## 2. Draft vs. Public Cache Separation

> [!IMPORTANT]
> **Strict Security Boundary**: Draft content is **never** written to or served from the public Next.js cache.

| Concept | Public Requests | Preview / Editorial Requests |
| :--- | :--- | :--- |
| **Data Fetcher** | `getPublishedContent()` | `getDraftContent()` |
| **Query Filter** | `_status: 'published'`, `draft: false` | `draft: true`, `overrideAccess: true` |
| **Cache Strategy** | Wrapped in `unstable_cache` with tags | Bypasses `unstable_cache` completely |
| **Route Dynamic Mode** | Static / Cached Server Components | `export const dynamic = 'force-dynamic'` |
| **HTTP Headers** | Cacheable by CDN / Browsers | `Cache-Control: no-store, max-age=0` |

---

## 3. Revalidation & Invalidation Rules

When an editor performs actions in Payload CMS, collection hooks (`afterChange`, `afterDelete` in `src/hooks/revalidate.ts`) trigger targeted Next.js cache revalidations:

### Event Trigger Matrix

| Event | Action Triggered | Cache Invalidations |
| :--- | :--- | :--- |
| **Publish New Document** | `afterChange` (`_status === 'published'`) | `revalidateTag('collection:[collection]')`<br>`revalidateTag('doc:[collection]:[slug]')`<br>`revalidateTag('sitemap')`<br>`revalidatePath('/[slug]')` |
| **Update Published Doc** | `afterChange` (`_status === 'published'`) | `revalidateTag('doc:[collection]:[slug]')`<br>`revalidatePath('/[slug]')` |
| **Change Slug** | `afterChange` (`previousDoc.slug !== doc.slug`) | `revalidateTag('doc:[collection]:[new-slug]')`<br>`revalidatePath('/[new-slug]')`<br>`revalidateTag('doc:[collection]:[old-slug]')`<br>`revalidatePath('/[old-slug]')` |
| **Unpublish / Save Draft** | `afterChange` (`wasPublished && !isPublished`) | `revalidateTag('collection:[collection]')`<br>`revalidateTag('doc:[collection]:[slug]')`<br>`revalidatePath('/[slug]')` |
| **Delete Document** | `afterDelete` (`wasPublished`) | `revalidateTag('collection:[collection]')`<br>`revalidateTag('doc:[collection]:[slug]')`<br>`revalidateTag('sitemap')`<br>`revalidatePath('/[slug]')` (Triggers `notFound()`) |

---

## 4. Resilience & Error Handling

Collection hooks wrap `revalidateTag` and `revalidatePath` inside safe try/catch handlers (`safelyRevalidateTag`, `safelyRevalidatePath`). 

If revalidation fails (for instance, when CMS database operations run inside CLI migration scripts or standalone background workers outside the Next.js HTTP server context), the error is logged as a non-fatal warning. **Database mutations and CMS publishing actions are never interrupted or rolled back by cache revalidation failures.**

---

## 5. Global Content & SEO

- **Sitemap (`src/app/(frontend)/sitemap.ts`)**: Generates entries exclusively for published routes. Invalidated dynamically via `TAGS.sitemap` when published pages change or are deleted.
- **Global Content & Navigation**: Globals use `getGlobalCacheTag(globalSlug)` (`global:header`, `global:footer`) to ensure site-wide chrome components update when global settings are edited.

---

## 6. Deployment Safety

This application depends purely on the standard **Next.js Caching API**. 

- **No Custom Cache Servers**: Does not require Redis, Memcached, Kafka, or custom MongoDB cache collections.
- **Platform Agnostic**: Deploys cleanly to Vercel, Node.js Docker containers, or self-hosted servers using Next.js native revalidation handling.
