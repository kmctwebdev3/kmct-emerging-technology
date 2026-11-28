import { getPayload } from '../lib/payload/getPayload'
import { isValidNamespace } from '../lib/routes/namespaces'

export interface MigrationReport {
  checked: number
  updated: number
  skipped: number
  conflicts: string[]
}

/**
 * Idempotent, safe migration that converts legacy multi-segment slugs (e.g. "people/team")
 * into separate urlNamespace ("people") and single-segment slug ("team").
 * Validates uniqueness before updating to prevent data corruption.
 */
export async function migrateSlugsAndNamespaces(): Promise<MigrationReport> {
  const report: MigrationReport = {
    checked: 0,
    updated: 0,
    skipped: 0,
    conflicts: [],
  }

  try {
    const payload = await getPayload()

    const result = await payload.find({
      collection: 'pages',
      limit: 1000,
      depth: 0,
    })

    report.checked = result.docs.length

    for (const page of result.docs as any[]) {
      const rawSlug = page.slug || ''
      if (typeof rawSlug === 'string' && rawSlug.includes('/')) {
        const segments = rawSlug
          .split('/')
          .map((s: string) => s.trim())
          .filter(Boolean)
        const firstSegment = segments[0]
        const lastSegment = segments[segments.length - 1]

        let targetNamespace = page.urlNamespace || 'none'
        if (isValidNamespace(firstSegment)) {
          targetNamespace = firstSegment
        }

        const targetSlug = lastSegment

        // Check for potential duplicate conflict
        const cleanNs = targetNamespace !== 'none' ? targetNamespace : null
        const conflictCheck = await payload.find({
          collection: 'pages',
          where: {
            and: [
              { slug: { equals: targetSlug } },
              cleanNs
                ? { urlNamespace: { equals: cleanNs } }
                : { or: [{ urlNamespace: { equals: 'none' } }, { urlNamespace: { exists: false } }] },
              { id: { not_equals: page.id } },
            ],
          },
          limit: 1,
          depth: 0,
        })

        if (conflictCheck.docs.length > 0) {
          const conflictMsg = `Conflict for page "${page.title}" (${page.id}): target path "/${cleanNs ? cleanNs + '/' : ''}${targetSlug}" already claimed by page ID ${conflictCheck.docs[0].id}`
          report.conflicts.push(conflictMsg)
          report.skipped++
          continue
        }

        await payload.update({
          collection: 'pages',
          id: page.id,
          data: {
            urlNamespace: targetNamespace,
            slug: targetSlug,
          },
        })

        report.updated++
      } else {
        report.skipped++
      }
    }
  } catch (err: any) {
    report.conflicts.push(`Migration error: ${err?.message || String(err)}`)
  }

  return report
}
