import type {
  PrincipalDeskPageData,
  PrincipalDeskHeroData,
  PrincipalDeskMessageData,
  PrincipalDeskSectionsVisibility,
} from './types'
import { principalDeskDefaults } from './defaults'
import { resolveMediaField, resolveHeroData } from '../shared/resolve'

export function resolvePrincipalDeskData(
  overrides?: Record<string, unknown>,
): PrincipalDeskPageData {
  let dataGroup = (overrides || {}) as Record<string, any>

  // Unpack if overrides is the full doc
  if (
    !('hero' in dataGroup || 'desk' in dataGroup) &&
    (dataGroup['principal-desk'] || dataGroup.principalDesk || dataGroup['principal-message'])
  ) {
    dataGroup =
      dataGroup['principal-desk'] ||
      dataGroup.principalDesk ||
      dataGroup['principal-message']
  }

  const rawOverrides = (dataGroup || {}) as Record<string, unknown>

  const visibilityOverride = (rawOverrides.visibility && typeof rawOverrides.visibility === 'object'
    ? rawOverrides.visibility
    : {}) as Record<string, unknown>

  const heroOverride = (rawOverrides.hero && typeof rawOverrides.hero === 'object'
    ? rawOverrides.hero
    : {}) as Record<string, unknown>

  const deskOverride = (rawOverrides.desk && typeof rawOverrides.desk === 'object'
    ? rawOverrides.desk
    : rawOverrides.profileSummary && typeof rawOverrides.profileSummary === 'object'
      ? rawOverrides.profileSummary
      : {}) as Record<string, unknown>

  // 1. Resolve Section Visibility
  const visibility: PrincipalDeskSectionsVisibility = {
    hero:
      typeof heroOverride.enabled === 'boolean'
        ? heroOverride.enabled
        : typeof visibilityOverride.hero === 'boolean'
          ? visibilityOverride.hero
          : (principalDeskDefaults.visibility?.hero ?? true),
    desk:
      typeof deskOverride.enabled === 'boolean'
        ? deskOverride.enabled
        : typeof visibilityOverride.desk === 'boolean'
          ? visibilityOverride.desk
          : (principalDeskDefaults.visibility?.desk ?? true),
  }

  // 2. Resolve Hero Data
  const hero = resolveHeroData(heroOverride, principalDeskDefaults.hero)

  // 3. Resolve Message Paragraphs
  const rawParagraphs = deskOverride.paragraphs
  let resolvedParagraphs: string[] = principalDeskDefaults.desk.paragraphs
  if (Array.isArray(rawParagraphs) && rawParagraphs.length > 0) {
    resolvedParagraphs = rawParagraphs
      .map((p) => (typeof p === 'string' ? p : p?.paragraph))
      .filter((p): p is string => typeof p === 'string' && p.trim().length > 0)
  } else if (typeof deskOverride.description === 'string' && deskOverride.description.trim().length > 0) {
    resolvedParagraphs = deskOverride.description
      .split('\n\n')
      .map((p: string) => p.trim())
      .filter((p: string) => p.length > 0)
  }

  // 4. Resolve Desk & Message Data
  const photoResolved = resolveMediaField(deskOverride.photo || deskOverride.image)
  const desk: PrincipalDeskMessageData = {
    photo: photoResolved || principalDeskDefaults.desk.photo,
    photoAlt:
      typeof deskOverride.photoAlt === 'string' && deskOverride.photoAlt.trim().length > 0
        ? deskOverride.photoAlt.trim()
        : principalDeskDefaults.desk.photoAlt,
    eyebrow:
      typeof deskOverride.eyebrow === 'string' && deskOverride.eyebrow.trim().length > 0
        ? deskOverride.eyebrow.trim()
        : principalDeskDefaults.desk.eyebrow,
    title:
      typeof deskOverride.title === 'string' && deskOverride.title.trim().length > 0
        ? deskOverride.title.trim()
        : principalDeskDefaults.desk.title,
    byline:
      typeof deskOverride.byline === 'string' && deskOverride.byline.trim().length > 0
        ? deskOverride.byline.trim()
        : principalDeskDefaults.desk.byline,
    paragraphs: resolvedParagraphs.length > 0 ? resolvedParagraphs : principalDeskDefaults.desk.paragraphs,
    closingSalutation:
      typeof deskOverride.closingSalutation === 'string' && deskOverride.closingSalutation.trim().length > 0
        ? deskOverride.closingSalutation.trim()
        : principalDeskDefaults.desk.closingSalutation,
    name:
      typeof deskOverride.name === 'string' && deskOverride.name.trim().length > 0
        ? deskOverride.name.trim()
        : principalDeskDefaults.desk.name,
    qualifications:
      typeof deskOverride.qualifications === 'string' && deskOverride.qualifications.trim().length > 0
        ? deskOverride.qualifications.trim()
        : principalDeskDefaults.desk.qualifications,
    badge:
      typeof deskOverride.badge === 'string' && deskOverride.badge.trim().length > 0
        ? deskOverride.badge.trim()
        : typeof deskOverride.role === 'string' && deskOverride.role.trim().length > 0
          ? deskOverride.role.trim()
          : principalDeskDefaults.desk.badge,
  }

  return {
    hero,
    desk,
    visibility,
  }
}
