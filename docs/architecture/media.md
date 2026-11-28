# Media Architecture & Storage Strategy

## Overview

This document details the production-ready **Media Architecture** for the **KI2C Payload CMS** project.

Media is modeled as a provider-independent CMS asset entity. Business collections (Pages, Events, Partners, etc.) reference Media records by ID rather than storing provider-specific URLs, S3 keys, or Cloudinary IDs.

---

## Supported Media Formats & Limits

File size limits and allowed MIME types are defined centrally in `@/lib/media/policy`:

| Category | Supported MIME Types | Max Size Limit | Purpose |
| :--- | :--- | :--- | :--- |
| **Images** | `image/jpeg`, `image/png`, `image/webp`, `image/avif`, `image/gif` | **10 MB** | Photos, graphics, logos |
| **Videos** | `video/mp4`, `video/webm`, `video/quicktime` | **100 MB** | Event recordings, demo clips |
| **Documents** | `application/pdf` | **25 MB** | Reports, brochures, whitepapers |

> [!CAUTION]
> **SVG Upload Security**: SVG uploads are explicitly **disabled** to protect against cross-site scripting (XSS) and malicious script injection embedded inside XML vectors.

---

## Image Variants Policy: Opt-in Only

* **Default Behavior**: On upload, Payload stores **the original image only**.
* **No Unnecessary Derived Files**: Automatic global generation of thumbnails, medium, or large variants for every upload is explicitly **disabled**.
* **Future Variant Readiness**: The Media collection schema and `<MediaRenderer />` component remain ready for explicit, opt-in image size configurations when specific content requirements demand them.

---

## Server-Side File Size & Format Validation

All uploaded media is validated server-side during the `beforeValidate` collection hook:
1. **MIME Verification**: Verifies the uploaded file against allowed MIME types.
2. **Per-Type File Size Enforcement**: Enforces `10MB` for images, `100MB` for videos, and `25MB` for PDFs.
3. **Accessibility Alt Text**: Requires non-empty `alt` text for images (used for screen readers and SEO). Automatically populates fallback titles for videos and PDFs if omitted.
4. **Automatic Categorization**: Populates `mediaType` (`'image' | 'video' | 'pdf'`) automatically.

---

## Access Control Matrix

| Role | Create | Read | Update | Delete |
| :--- | :--- | :--- | :--- | :--- |
| **Admin** | ✅ Allowed | ✅ Allowed | ✅ Allowed | ✅ Allowed |
| **Editor** | ✅ Allowed | ✅ Allowed | ✅ Allowed | ✅ Allowed |
| **Public / Unauthenticated** | ❌ Denied | ✅ Allowed (Published media) | ❌ Denied | ❌ Denied |

---

## Storage Provider Independence & S3/R2/Cloudinary Migration Strategy

### Current Setup (Phase 1)
Media assets are stored locally in `public/media/` via Payload's local upload adapter.

### Future Storage Migration Strategy
When migrating from local storage to S3, Cloudinary, or Cloudflare R2:
1. Add the official Payload storage adapter (e.g. `@payloadcms/storage-s3`) to `src/payload.config.ts`.
2. **No changes required** to business schemas (Pages, Events, Partners), Media relationships, or frontend components (`<MediaRenderer />`).
3. Existing physical media files can be synced to the object storage bucket without breaking database asset references.
