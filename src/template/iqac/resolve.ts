import type {
  IqacPageData,
  IqacHeroData,
  IqacCoordinatorData,
  IqacStatsData,
  IqacAboutData,
  IqacCompositionData,
  IqacAuditFrameworkData,
  IqacCoreFrameworkData,
  IqacInitiativesData,
  IqacCtaData,
  IqacSectionsVisibility,
} from './types'
import { iqacDefaults } from './defaults'
import { resolveMediaField, resolveHeroData } from '../shared/resolve'

export function resolveIqacData(overrides?: any): IqacPageData {
  const rawOverrides = (overrides?.iqac || overrides || {}) as Record<string, unknown>

  const heroOverride = rawOverrides.hero as Record<string, unknown> | undefined
  const coordinatorOverride = rawOverrides.coordinator as Record<string, unknown> | undefined
  const statsOverride = rawOverrides.stats as Record<string, unknown> | undefined
  const aboutOverride = rawOverrides.about as Record<string, unknown> | undefined
  const compositionOverride = rawOverrides.composition as Record<string, unknown> | undefined
  const auditOverride = rawOverrides.auditFramework as Record<string, unknown> | undefined
  const coreOverride = rawOverrides.coreFramework as Record<string, unknown> | undefined
  const initiativesOverride = rawOverrides.initiatives as Record<string, unknown> | undefined
  const ctaOverride = rawOverrides.cta as Record<string, unknown> | undefined

  // Visibility resolution
  const visibility: IqacSectionsVisibility = {
    hero:
      typeof heroOverride?.enabled === 'boolean'
        ? heroOverride.enabled
        : (iqacDefaults.visibility?.hero ?? true),
    coordinator:
      typeof coordinatorOverride?.enabled === 'boolean'
        ? coordinatorOverride.enabled
        : (iqacDefaults.visibility?.coordinator ?? true),
    stats:
      typeof statsOverride?.enabled === 'boolean'
        ? statsOverride.enabled
        : (iqacDefaults.visibility?.stats ?? true),
    about:
      typeof aboutOverride?.enabled === 'boolean'
        ? aboutOverride.enabled
        : (iqacDefaults.visibility?.about ?? true),
    composition:
      typeof compositionOverride?.enabled === 'boolean'
        ? compositionOverride.enabled
        : (iqacDefaults.visibility?.composition ?? true),
    auditFramework:
      typeof auditOverride?.enabled === 'boolean'
        ? auditOverride.enabled
        : (iqacDefaults.visibility?.auditFramework ?? true),
    coreFramework:
      typeof coreOverride?.enabled === 'boolean'
        ? coreOverride.enabled
        : (iqacDefaults.visibility?.coreFramework ?? true),
    initiatives:
      typeof initiativesOverride?.enabled === 'boolean'
        ? initiativesOverride.enabled
        : (iqacDefaults.visibility?.initiatives ?? true),
    cta:
      typeof ctaOverride?.enabled === 'boolean'
        ? ctaOverride.enabled
        : (iqacDefaults.visibility?.cta ?? true),
  }

  // Hero
  const hero: IqacHeroData = resolveHeroData(heroOverride, iqacDefaults.hero as any)

  // Coordinator
  const coordImageResolved =
    resolveMediaField(coordinatorOverride?.image) || iqacDefaults.coordinator?.image
  const coordinator: IqacCoordinatorData = {
    eyebrow: (coordinatorOverride?.eyebrow as string) || iqacDefaults.coordinator?.eyebrow,
    title: (coordinatorOverride?.title as string) || iqacDefaults.coordinator?.title,
    name: (coordinatorOverride?.name as string) || iqacDefaults.coordinator?.name || '',
    designation:
      (coordinatorOverride?.designation as string) || iqacDefaults.coordinator?.designation || '',
    role: (coordinatorOverride?.role as string) || iqacDefaults.coordinator?.role,
    message: (coordinatorOverride?.message as string) || iqacDefaults.coordinator?.message || '',
    image: coordImageResolved,
    imageAlt: (coordinatorOverride?.imageAlt as string) || iqacDefaults.coordinator?.imageAlt,
  }

  // Stats
  const rawItems = Array.isArray(statsOverride?.items)
    ? statsOverride.items
    : Array.isArray(statsOverride)
      ? statsOverride
      : null
  const stats: IqacStatsData = rawItems && rawItems.length > 0
    ? rawItems.map((item: any, idx: number) => ({
        id: item.id || `stat-${idx}`,
        value: item.value || '',
        label: item.label || '',
      }))
    : (iqacDefaults.stats || [])

  // About
  const about: IqacAboutData = {
    eyebrow: (aboutOverride?.eyebrow as string) || iqacDefaults.about?.eyebrow,
    title: (aboutOverride?.title as string) || iqacDefaults.about?.title || '',
    paragraphs:
      Array.isArray(aboutOverride?.paragraphs) && aboutOverride.paragraphs.length > 0
        ? aboutOverride.paragraphs
        : (iqacDefaults.about?.paragraphs || []),
    quote: aboutOverride?.quote
      ? {
          text: (aboutOverride.quote as any).text || iqacDefaults.about?.quote?.text || '',
          author: (aboutOverride.quote as any).author || iqacDefaults.about?.quote?.author,
          role: (aboutOverride.quote as any).role || iqacDefaults.about?.quote?.role,
        }
      : iqacDefaults.about?.quote,
  }

  // Composition
  const rawMembers = Array.isArray(compositionOverride?.members)
    ? compositionOverride.members
    : null
  const composition: IqacCompositionData = {
    eyebrow: (compositionOverride?.eyebrow as string) || iqacDefaults.composition?.eyebrow,
    title: (compositionOverride?.title as string) || iqacDefaults.composition?.title || '',
    description:
      (compositionOverride?.description as string) || iqacDefaults.composition?.description,
    members: rawMembers && rawMembers.length > 0
      ? rawMembers.map((m: any, idx: number) => ({
          id: m.id || `member-${idx}`,
          role: m.role || '',
          name: m.name || '',
          designation: m.designation || '',
          department: m.department || '',
        }))
      : (iqacDefaults.composition?.members || []),
  }

  // Audit Framework
  const rawAuditCards = Array.isArray(auditOverride?.cards) ? auditOverride.cards : null
  const auditFramework: IqacAuditFrameworkData = {
    eyebrow: (auditOverride?.eyebrow as string) || iqacDefaults.auditFramework?.eyebrow,
    title: (auditOverride?.title as string) || iqacDefaults.auditFramework?.title || '',
    description: (auditOverride?.description as string) || iqacDefaults.auditFramework?.description,
    cards: rawAuditCards && rawAuditCards.length > 0
      ? rawAuditCards.map((c: any, idx: number) => ({
          id: c.id || `audit-${idx}`,
          title: c.title || '',
          subtitle: c.subtitle || '',
          frequency: c.frequency || '',
          description: c.description || '',
          points: Array.isArray(c.points) ? c.points : [],
          hasHeaderBar: typeof c.hasHeaderBar === 'boolean' ? c.hasHeaderBar : true,
        }))
      : (iqacDefaults.auditFramework?.cards || []),
  }

  // Core Framework
  const rawFrameworkItems = Array.isArray(coreOverride?.items) ? coreOverride.items : null
  const coreFramework: IqacCoreFrameworkData = {
    eyebrow: (coreOverride?.eyebrow as string) || iqacDefaults.coreFramework?.eyebrow,
    title: (coreOverride?.title as string) || iqacDefaults.coreFramework?.title || '',
    description: (coreOverride?.description as string) || iqacDefaults.coreFramework?.description,
    items: rawFrameworkItems && rawFrameworkItems.length > 0
      ? rawFrameworkItems.map((item: any, idx: number) => ({
          id: item.id || `item-${idx}`,
          number: item.number || `0${idx + 1}`,
          title: item.title || '',
          objective: item.objective || '',
          scope: item.scope || '',
          reviewFrequency: item.reviewFrequency || '',
          linkText: item.linkText,
          linkHref: item.linkHref,
        }))
      : (iqacDefaults.coreFramework?.items || []),
  }

  // Initiatives
  const rawInits = Array.isArray(initiativesOverride?.initiatives)
    ? initiativesOverride.initiatives
    : null
  const initiatives: IqacInitiativesData = {
    eyebrow: (initiativesOverride?.eyebrow as string) || iqacDefaults.initiatives?.eyebrow,
    title: (initiativesOverride?.title as string) || iqacDefaults.initiatives?.title || '',
    description:
      (initiativesOverride?.description as string) || iqacDefaults.initiatives?.description,
    initiatives: rawInits && rawInits.length > 0
      ? rawInits.map((init: any, idx: number) => ({
          id: init.id || `init-${idx}`,
          title: init.title || '',
          description: init.description || '',
          icon: init.icon || 'FiCheckCircle',
        }))
      : (iqacDefaults.initiatives?.initiatives || []),
  }

  // CTA
  const cta: IqacCtaData = {
    eyebrow: (ctaOverride?.eyebrow as string) || iqacDefaults.cta?.eyebrow,
    title: (ctaOverride?.title as string) || iqacDefaults.cta?.title || '',
    description: (ctaOverride?.description as string) || iqacDefaults.cta?.description,
    contactEmail: (ctaOverride?.contactEmail as string) || iqacDefaults.cta?.contactEmail,
    contactPhone: (ctaOverride?.contactPhone as string) || iqacDefaults.cta?.contactPhone,
    button: ctaOverride?.button
      ? {
          label: (ctaOverride.button as any).label || iqacDefaults.cta?.button?.label || '',
          href: (ctaOverride.button as any).href || iqacDefaults.cta?.button?.href || '#',
        }
      : iqacDefaults.cta?.button,
    secondaryButton: ctaOverride?.secondaryButton
      ? {
          label:
            (ctaOverride.secondaryButton as any).label ||
            iqacDefaults.cta?.secondaryButton?.label ||
            '',
          href:
            (ctaOverride.secondaryButton as any).href ||
            iqacDefaults.cta?.secondaryButton?.href ||
            '#',
        }
      : iqacDefaults.cta?.secondaryButton,
  }

  return {
    hero,
    coordinator,
    stats,
    about,
    composition,
    auditFramework,
    coreFramework,
    initiatives,
    cta,
    visibility,
  }
}
