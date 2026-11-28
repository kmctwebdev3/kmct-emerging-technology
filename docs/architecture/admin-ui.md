# KI2C Admin UI Architecture & Branding Guide

## Overview

The KI2C Payload CMS Admin Dashboard visual identity and UI management is designed as a **code-owned**, developer-controlled architecture. It ensures that CMS editors can focus on content management while the application's visual identity remains secure, maintainable, and upgrade-ready.

---

## Core Rules & Safety Boundaries

1. **Developer Ownership**: Admin branding (logos, favicons, SCSS design tokens, sidebar styling, theme overrides) is managed in code under `src/admin/`.
2. **No CMS Branding Fields**: No Payload fields or globals (such as `admin_logo` or `admin_theme`) are created in the database.
3. **Upgrade Resilience**: All SCSS overrides map to Payload's official CSS custom properties (`--theme-bg`, `--theme-elevation-50`, `--theme-text`, `--theme-brand`, etc.) rather than internal DOM selectors.
4. **No Core Hacks**: Standard Payload 3.x APIs and Next.js App Router conventions are used exclusively.

---

## Directory Structure

```
src/
├── admin/
│   ├── components/
│   │   ├── Logo/
│   │   │   └── Logo.tsx            # Custom KI2C Logo React Component
│   │   ├── Icon/
│   │   │   └── Icon.tsx            # Compact Emblem Mark React Component
│   │   └── Dashboard/
│   │       └── DashboardWelcome.tsx # Custom CMS Welcome & Navigation Card
│   ├── styles/
│   │   ├── variables.scss          # Design Tokens (Palette, Spacing, Radius, Typography)
│   │   ├── overrides.scss          # Payload CSS Variable Overrides & Card Styling
│   │   └── admin.scss              # Main SCSS Entrypoint
│   └── README.md
│
├── app/
│   └── (payload)/
│       ├── custom.scss             # Imports src/admin/styles/admin.scss
│       └── layout.tsx              # Next.js App Router Root Layout for Payload
└── payload.config.ts               # Payload Configuration (Meta, Graphics, Components)
```

---

## Branding Configuration (`src/payload.config.ts`)

The admin interface branding is registered using Payload's standard `admin` options:

```ts
admin: {
  user: Users.slug,
  importMap: {
    baseDir: path.resolve(dirname),
  },
  meta: {
    titleSuffix: ' - KI2C Admin',
    icons: [
      {
        rel: 'icon',
        type: 'image/svg+xml',
        url: '/ki2c-icon.svg',
      },
    ],
  },
  components: {
    graphics: {
      Logo: '/admin/components/Logo/Logo#Logo',
      Icon: '/admin/components/Icon/Icon#Icon',
    },
    beforeDashboard: [
      '/admin/components/Dashboard/DashboardWelcome#DashboardWelcome',
    ],
  },
}
```

---

## Design Tokens & Styling Architecture

- **`variables.scss`**: Defines canonical KI2C design tokens (Deep Navy `#0E1E38`, Electric Blue `#1D61E7`, Cyan Accent `#00C49F`, typography, spacing, border radii).
- **`overrides.scss`**: Maps Payload CSS custom properties for Light and Dark modes:
  - `--theme-bg`
  - `--theme-elevation-50` (Card/Surface)
  - `--theme-border`
  - `--theme-text`
  - `--theme-success-500`
- **`custom.scss`**: Connects `src/admin/styles/admin.scss` into Next.js App Router's `@payloadcms/next/css` bundle.

---

## Reusability & Portability

To reuse this admin UI setup in future Next.js + Payload CMS projects:
1. Copy the `src/admin/` folder into your new project.
2. Place your brand assets in `public/`.
3. Update `src/admin/styles/variables.scss` with your brand colors.
4. Reference the component string paths in `payload.config.ts`.
5. Run `npm run generate:importmap` to update Payload's client import map.
