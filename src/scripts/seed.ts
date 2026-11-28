import dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })
dotenv.config()

import fs from 'node:fs'
import path from 'node:path'
import { getPayload, type Payload } from 'payload'
import { pageFixtures, type PageFixture } from './fixtures/pages'
import { headerFixture, type HeaderFixtureItem } from './fixtures/header'
import { templates, type TemplateKey } from '../template/registry'
import { slugify } from '../lib/slug/slugify'
import { isValidNamespace, type RouteNamespaceValue } from '../lib/routes/namespaces'
import { CHARACTER_LIMITS } from '../lib/constants/limits'

export interface SeedPageCandidate {
  title: string
  slug: string
  urlNamespace?: RouteNamespaceValue | null
  template: TemplateKey
}

/**
 * Ensures page title strictly conforms to Payload CMS schema constraints (max 50 chars).
 */
export function formatSeedTitle(rawTitle: string): string {
  if (!rawTitle || typeof rawTitle !== 'string') return 'Page'
  const trimmed = rawTitle.trim()
  if (trimmed.length <= CHARACTER_LIMITS.TITLE) return trimmed

  const shortened = trimmed
    .replace(' - KMCT College of Engineering', ' - KMCT')
    .replace('KMCT College of Engineering', 'KMCT')
    .replace('Innovation & Entrepreneurship Development Centre (IEDC)', 'IEDC Cell')
    .replace('Institution\'s Innovation Council (IIC)', 'IIC Cell')

  if (shortened.length <= CHARACTER_LIMITS.TITLE) return shortened
  return shortened.slice(0, CHARACTER_LIMITS.TITLE - 3) + '...'
}

/**
 * Builds a deduplicated list of candidate pages to seed into Payload CMS.
 */
export function getSeedCandidates(): SeedPageCandidate[] {
  const candidateMap = new Map<string, SeedPageCandidate>()

  for (const fixture of pageFixtures) {
    const normalizedSlug = slugify(fixture.slug)
    if (!normalizedSlug) continue

    const ns = fixture.urlNamespace && isValidNamespace(fixture.urlNamespace) ? fixture.urlNamespace : 'none'
    const uniqueKey = `${ns}:${normalizedSlug}`

    if (!candidateMap.has(uniqueKey) && fixture.template in templates) {
      candidateMap.set(uniqueKey, {
        title: formatSeedTitle(fixture.title),
        slug: normalizedSlug,
        urlNamespace: ns,
        template: fixture.template,
      })
    }
  }

  return Array.from(candidateMap.values())
}

/**
 * Idempotent seed runner for Payload CMS pages collection.
 * Safely inspects existing database pages and creates missing pages without
 * modifying or overwriting existing administrator customizations.
 */
export async function seedPages(payload: Payload) {
  console.log('====================================================')
  console.log('[Seed] Starting Payload CMS Page Seeding')
  console.log('====================================================')

  const candidates = getSeedCandidates()
  console.log(`[Seed] Found ${candidates.length} candidate page configurations to verify.`)

  let createdCount = 0
  let skippedCount = 0
  let errorCount = 0

  for (const candidate of candidates) {
    const cleanNs =
      candidate.urlNamespace && candidate.urlNamespace !== 'none'
        ? candidate.urlNamespace
        : null

    const publicUrl = cleanNs ? `/${cleanNs}/${candidate.slug}` : `/${candidate.slug}`

    try {
      // Uniqueness check matching Payload's unique (urlNamespace + slug) index
      const whereCondition: any = {
        and: [
          { slug: { equals: candidate.slug } },
          cleanNs
            ? { urlNamespace: { equals: cleanNs } }
            : { or: [{ urlNamespace: { equals: 'none' } }, { urlNamespace: { exists: false } }] },
        ],
      }

      const existing = await payload.find({
        collection: 'pages',
        where: whereCondition,
        limit: 1,
        depth: 0,
        draft: true,
      })

      if (existing.docs.length > 0) {
        const doc = existing.docs[0]
        console.log(
          `[Seed: SKIP] Page already in database: "${doc.title}" (URL: ${publicUrl}, ID: ${doc.id})`,
        )
        skippedCount++
        continue
      }

      // Verify that the candidate template is registered
      if (!(candidate.template in templates)) {
        console.warn(
          `[Seed: WARN] Template "${candidate.template}" is not registered in templates registry. Skipping "${candidate.title}".`,
        )
        skippedCount++
        continue
      }

      // Create missing page document with published status
      const created = await payload.create({
        collection: 'pages',
        data: {
          title: formatSeedTitle(candidate.title),
          slug: candidate.slug,
          urlNamespace: (candidate.urlNamespace || 'none') as any,
          pageType: 'template',
          template: candidate.template as any,
          _status: 'published',
        },
        draft: false,
      })

      console.log(
        `[Seed: CREATE] Created page: "${created.title}" (URL: ${publicUrl}, ID: ${created.id}, Template: ${created.template})`,
      )
      createdCount++
    } catch (err: any) {
      console.error(
        `[Seed: ERROR] Failed to seed page "${candidate.title}" (URL: ${publicUrl}):`,
        err?.message || err,
      )
      errorCount++
    }
  }

  console.log('====================================================')
  console.log('[Seed] Page Migration Summary:')
  console.log(`- Total Candidates Evaluated: ${candidates.length}`)
  console.log(`- Existing Pages Preserved:   ${skippedCount}`)
  console.log(`- New Pages Created:          ${createdCount}`)
  console.log(`- Errors:                     ${errorCount}`)
  console.log('====================================================')

  if (errorCount > 0) {
    throw new Error(`Seed completed with ${errorCount} error(s).`)
  }
}

/**
 * Idempotent seeder for SiteHeader global navigation.
 *
 * PRODUCTION SAFETY GUARD:
 * - If `site-header` navigation is already populated, it SKIPS execution to
 *   preserve any manual customizations made by content editors in Payload Admin.
 * - In fresh databases or CI environments where header is empty, it resolves all
 *   page relationships dynamically and seeds the complete canonical navigation.
 * - Pass `force: true` (or `--reset-header`) to explicitly overwrite if needed.
 */
export async function seedHeader(payload: Payload, options?: { force?: boolean }) {
  console.log('====================================================')
  console.log('[Seed] Checking SiteHeader Global Navigation')
  console.log('====================================================')

  const existingHeader: any = await payload.findGlobal({
    slug: 'site-header',
    depth: 0,
  })

  const hasExistingNav = Array.isArray(existingHeader?.navigation) && existingHeader.navigation.length > 0

  if (hasExistingNav && !options?.force) {
    console.log(
      `[Seed: SKIP] SiteHeader already populated with ${existingHeader.navigation.length} root items. Preserving existing database.`,
    )
    console.log('[Seed: INFO] To force reset header to code fixture, run: npm run seed -- --reset-header')
    return
  }

  if (options?.force) {
    console.log('[Seed: WARN] --reset-header flag detected. Overwriting SiteHeader with code fixture...')
  } else {
    console.log('[Seed] SiteHeader is unconfigured (empty). Initializing baseline navigation...')
  }

  // Load all pages to resolve relationship IDs dynamically across environments
  const allPages = await payload.find({
    collection: 'pages',
    limit: 100,
    depth: 0,
    draft: true,
  })

  const pageLookupMap = new Map<string, string | number>()
  for (const pageDoc of allPages.docs) {
    const ns = pageDoc.urlNamespace && pageDoc.urlNamespace !== 'none' ? pageDoc.urlNamespace : 'none'
    pageLookupMap.set(`${ns}:${pageDoc.slug}`, pageDoc.id)
  }

  function resolveItemLink(item: HeaderFixtureItem) {
    if (item.linkType === 'external' && item.url) {
      return {
        type: 'external',
        url: item.url,
      }
    }
    if (item.linkType === 'internal') {
      if (item.pageLookup) {
        const ns = item.pageLookup.urlNamespace || 'none'
        const pageId = pageLookupMap.get(`${ns}:${item.pageLookup.slug}`)
        if (pageId) {
          return {
            type: 'internal',
            page: pageId,
          }
        }
      }
    }
    return undefined
  }

  function mapFlyoutItem(flyout: HeaderFixtureItem): any {
    const link = resolveItemLink(flyout)
    return {
      label: flyout.label,
      ...(link ? { link } : {}),
    }
  }

  function mapChildItem(child: HeaderFixtureItem): any {
    const link = resolveItemLink(child)
    const result: any = {
      label: child.label,
      ...(link ? { link } : {}),
    }
    if (Array.isArray(child.children) && child.children.length > 0) {
      result.children = child.children.map(mapFlyoutItem)
    }
    return result
  }

  function mapRootItem(root: HeaderFixtureItem): any {
    const link = resolveItemLink(root)
    const result: any = {
      label: root.label,
      ...(link ? { link } : {}),
    }
    if (Array.isArray(root.children) && root.children.length > 0) {
      result.children = root.children.map(mapChildItem)
    }
    return result
  }

  const resolvedNavigation = headerFixture.navigation.map(mapRootItem)

  let resolvedCTA: any = undefined
  if (headerFixture.primaryCTA) {
    const cta = headerFixture.primaryCTA
    const ctaLink = resolveItemLink({
      label: cta.label,
      linkType: cta.linkType,
      url: cta.url,
      pageLookup: cta.pageLookup,
    })
    if (ctaLink) {
      resolvedCTA = {
        label: cta.label,
        link: ctaLink,
      }
    }
  }

  const resolvedUtilityLinks: any[] = []
  if (Array.isArray(headerFixture.utilityLinks)) {
    for (const item of headerFixture.utilityLinks) {
      const link = resolveItemLink(item)
      resolvedUtilityLinks.push({
        label: item.label,
        ...(link ? { link } : {}),
      })
    }
  }

  await payload.updateGlobal({
    slug: 'site-header',
    data: {
      navigation: resolvedNavigation,
      ...(resolvedCTA ? { primaryCTA: resolvedCTA } : {}),
      ...(resolvedUtilityLinks.length > 0 ? { utilityLinks: resolvedUtilityLinks } : {}),
      ...(headerFixture.accreditationBadge ? { accreditationBadge: headerFixture.accreditationBadge } : {}),
    },
  })

  console.log(
    `[Seed: CREATE] Successfully initialized SiteHeader with ${resolvedNavigation.length} navigation sections.`,
  )
}

/**
 * Clears .next/cache if present so that any running development server
 * immediately serves the freshly seeded database content without stale cache misses.
 */
function clearLocalNextCache() {
  const cachePath = path.resolve(process.cwd(), '.next/cache')
  if (fs.existsSync(cachePath)) {
    try {
      fs.rmSync(cachePath, { recursive: true, force: true })
      console.log('[Seed] Cleared .next/cache to invalidate stale Next.js cache.')
    } catch {
      // Non-fatal if a file is temporarily locked by active dev server
    }
  }
}

/**
 * Main seed coordinator.
 */
export async function seedAll(options?: { forceHeader?: boolean }) {
  const { default: configPromise } = await import('../payload.config')
  const payload = await getPayload({ config: configPromise })

  await seedPages(payload)
  await seedHeader(payload, { force: options?.forceHeader })
  clearLocalNextCache()
}

// Execute directly if run as a CLI script
if (process.argv[1]?.replace(/\\/g, '/').endsWith('src/scripts/seed.ts')) {
  const forceHeader =
    process.argv.includes('--force-header') || process.argv.includes('--reset-header')

  seedAll({ forceHeader })
    .then(() => {
      console.log('====================================================')
      console.log('[Seed] All seeding tasks completed successfully.')
      console.log('====================================================')
      process.exit(0)
    })
    .catch((err) => {
      console.error('[Seed Fatal Error]', err)
      process.exit(1)
    })
}
