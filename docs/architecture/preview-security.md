# Preview Security Architecture

## Overview

This document details the security model and authorization implementation for draft content previews in the **KI2C Payload CMS** website project.

Public visitors must never be able to access draft content or invoke preview handlers. Draft preview is strictly restricted to authenticated `admin` and `editor` CMS users.

---

## Preview Architecture & Security Flow

```
Payload Admin (Edit Draft)
          ↓
  Click "Live Preview"
          ↓
GET /preview?slug=[slug] (Server Component)
          ↓
Server-Side Session Check (verifyPreviewAuthorization)
          ├── ❌ Unauthenticated / Non-CMS Role ➔ 403 Access Denied (No Draft Leak)
          └── ✅ Authenticated Admin / Editor ➔ Render Live Preview
                                                       ↓
                                    LivePreviewComponent (@payloadcms/live-preview-react)
                                                       ↓
                                     Origin-validated postMessage Live Refresh
```

---

## Server-Side Authorization (`src/lib/auth/preview.ts`)

Preview authorization is enforced server-side before any draft data fetch or component rendering:

```ts
export async function verifyPreviewAuthorization(headers: Headers): Promise<PreviewAuthResult> {
  const payload = await getPayload({ config: await config })
  const { user } = await payload.auth({ headers })

  if (!user) return { authorized: false, user: null }

  const role = (user as User).role
  if (role === 'admin' || role === 'editor') {
    return { authorized: true, user }
  }

  return { authorized: false, user: null }
}
```

---

## Cache Safety & Cache Prevention

To prevent draft content from being cached publicly by Next.js, CDNs, or browser caches:
- Preview route (`src/app/(frontend)/preview/page.tsx`) explicitly sets:
  ```ts
  export const dynamic = 'force-dynamic'
  export const revalidate = 0
  ```
- All preview responses emit `Cache-Control: no-store, max-age=0` headers.

---

## Iframe & PostMessage Origin Security

In `src/app/(frontend)/preview/LivePreviewComponent.tsx`:
- `postMessage` event handlers validate `event.origin` against `process.env.NEXT_PUBLIC_SERVER_URL` or `window.location.origin`.
- Messages from untrusted external origins are discarded automatically.
- No secrets (`PAYLOAD_SECRET`, `DATABASE_URL`) are ever passed to the browser or embedded into client components.
