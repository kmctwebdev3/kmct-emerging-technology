import dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })
dotenv.config()

import fs from 'node:fs'
import path from 'node:path'
import { getPayload } from 'payload'
import configPromise from '../payload.config'

export interface FixtureNavLink {
  label: string
  linkType?: 'internal' | 'external'
  url?: string
  pageLookup?: {
    slug: string
    urlNamespace?: string
  }
  children?: FixtureNavLink[]
}

export interface HeaderFixture {
  navigation: FixtureNavLink[]
  primaryCTA?: {
    label: string
    linkType: 'internal' | 'external'
    url?: string
    pageLookup?: {
      slug: string
      urlNamespace?: string
    }
  }
  utilityLinks?: FixtureNavLink[]
  accreditationBadge?: {
    enabled: boolean
    title: string
    subtitle: string
  }
}

function transformItem(item: any): FixtureNavLink {
  const result: FixtureNavLink = {
    label: item.label,
  }

  const link = item.link
  if (link && link.type) {
    result.linkType = link.type
    if (link.type === 'external' && link.url) {
      result.url = link.url
    } else if (link.type === 'internal' && link.page) {
      const pageObj = typeof link.page === 'object' ? link.page : null
      if (pageObj && pageObj.slug) {
        result.pageLookup = {
          slug: pageObj.slug,
          urlNamespace: pageObj.urlNamespace || 'none',
        }
      }
    }
  }

  if (Array.isArray(item.children) && item.children.length > 0) {
    result.children = item.children.map(transformItem)
  }

  return result
}

async function exportHeader() {
  console.log('[Export] Connecting to Payload CMS...')
  const payload = await getPayload({ config: configPromise })

  const header: any = await payload.findGlobal({
    slug: 'site-header',
    depth: 2,
  })

  if (!header) {
    console.error('[Export Error] SiteHeader global not found.')
    process.exit(1)
  }

  const navItems: FixtureNavLink[] = Array.isArray(header.navigation)
    ? header.navigation.map(transformItem)
    : []

  let primaryCTA: HeaderFixture['primaryCTA'] = undefined
  if (header.primaryCTA?.label) {
    const ctaLink = header.primaryCTA.link
    primaryCTA = {
      label: header.primaryCTA.label,
      linkType: ctaLink?.type || 'internal',
    }
    if (ctaLink?.type === 'external') {
      primaryCTA.url = ctaLink.url
    } else if (ctaLink?.type === 'internal' && ctaLink?.page) {
      const pageObj = typeof ctaLink.page === 'object' ? ctaLink.page : null
      if (pageObj?.slug) {
        primaryCTA.pageLookup = {
          slug: pageObj.slug,
          urlNamespace: pageObj.urlNamespace || 'none',
        }
      }
    }
  }

  const utilityLinks: FixtureNavLink[] = Array.isArray(header.utilityLinks)
    ? header.utilityLinks.map(transformItem)
    : []

  const exportedData: HeaderFixture = {
    navigation: navItems,
    ...(primaryCTA ? { primaryCTA } : {}),
    ...(utilityLinks.length > 0 ? { utilityLinks } : {}),
    ...(header.accreditationBadge ? { accreditationBadge: header.accreditationBadge } : {}),
  }

  const outputPath = path.resolve(process.cwd(), 'src/scripts/fixtures/header.json')
  fs.writeFileSync(outputPath, JSON.stringify(exportedData, null, 2), 'utf-8')
  console.log(`[Export] Successfully exported current SiteHeader to ${outputPath}`)
  process.exit(0)
}

exportHeader().catch((err) => {
  console.error('[Export Fatal Error]', err)
  process.exit(1)
})
