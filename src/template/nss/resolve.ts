import type { NssPageData, NssSectionsVisibility } from './types'
import { nssDefaults } from './defaults'
import { resolveMediaField, resolveHeroData } from '../shared/resolve'

export function resolveNssData(overrides?: Record<string, unknown> | null): NssPageData {
  const raw =
    overrides && typeof overrides === 'object'
      ? ((overrides as Record<string, unknown>)['nss'] ?? overrides)
      : overrides
  const rawOverrides = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>

  const heroOverride = (
    rawOverrides.hero && typeof rawOverrides.hero === 'object'
      ? rawOverrides.hero
      : undefined
  ) as Record<string, unknown> | undefined

  const overviewOverride = (
    rawOverrides.overview && typeof rawOverrides.overview === 'object'
      ? rawOverrides.overview
      : undefined
  ) as Record<string, unknown> | undefined

  const mottoOverride = (
    rawOverrides.motto && typeof rawOverrides.motto === 'object'
      ? rawOverrides.motto
      : undefined
  ) as Record<string, unknown> | undefined

  const officersOverride = (
    rawOverrides.programmeOfficers && typeof rawOverrides.programmeOfficers === 'object'
      ? rawOverrides.programmeOfficers
      : undefined
  ) as Record<string, unknown> | undefined

  const committeeOverride = (
    rawOverrides.committee && typeof rawOverrides.committee === 'object'
      ? rawOverrides.committee
      : undefined
  ) as Record<string, unknown> | undefined

  const eventsOverride = (
    rawOverrides.events && typeof rawOverrides.events === 'object'
      ? rawOverrides.events
      : undefined
  ) as Record<string, unknown> | undefined

  // 1. Hero
  const hero = resolveHeroData(heroOverride, nssDefaults.hero)

  // 2. Overview
  let overviewParagraphs = nssDefaults.overview?.paragraphs || []
  if (Array.isArray(overviewOverride?.paragraphs)) {
    overviewParagraphs = overviewOverride.paragraphs.filter(
      (p): p is string => typeof p === 'string' && p.trim().length > 0,
    )
  } else if (
    typeof overviewOverride?.description === 'string' &&
    overviewOverride.description.trim().length > 0
  ) {
    overviewParagraphs = overviewOverride.description.split(/\n\n+/).filter((p) => p.trim().length > 0)
  }

  const overview = {
    eyebrow:
      typeof overviewOverride?.eyebrow === 'string' && overviewOverride.eyebrow.trim().length > 0
        ? overviewOverride.eyebrow
        : nssDefaults.overview?.eyebrow,
    title:
      typeof overviewOverride?.title === 'string' && overviewOverride.title.trim().length > 0
        ? overviewOverride.title
        : nssDefaults.overview?.title || 'A platform for innovation and student-led problem solving',
    paragraphs: overviewParagraphs,
    image: resolveMediaField(overviewOverride?.image) || nssDefaults.overview?.image,
    imageAlt:
      typeof overviewOverride?.imageAlt === 'string' && overviewOverride.imageAlt.trim().length > 0
        ? overviewOverride.imageAlt
        : nssDefaults.overview?.imageAlt,
    unitBadge:
      typeof overviewOverride?.unitBadge === 'string' && overviewOverride.unitBadge.trim().length > 0
        ? overviewOverride.unitBadge
        : nssDefaults.overview?.unitBadge || 'NSS Unit 710',
  }

  // 3. Motto
  const motto = {
    eyebrow:
      typeof mottoOverride?.eyebrow === 'string' && mottoOverride.eyebrow.trim().length > 0
        ? mottoOverride.eyebrow
        : nssDefaults.motto?.eyebrow,
    title:
      typeof mottoOverride?.title === 'string' && mottoOverride.title.trim().length > 0
        ? mottoOverride.title
        : nssDefaults.motto?.title || 'NOT ME, BUT YOU',
    subtitle:
      typeof mottoOverride?.subtitle === 'string' && mottoOverride.subtitle.trim().length > 0
        ? mottoOverride.subtitle
        : nssDefaults.motto?.subtitle,
  }

  // 4. Programme Officers
  const rawOfficers =
    Array.isArray(officersOverride?.officers) && officersOverride.officers.length > 0
      ? officersOverride.officers
      : nssDefaults.programmeOfficers?.officers || []

  const officers = rawOfficers.map((o: any, idx: number) => ({
    id: o.id || String(idx + 1),
    name: o.name || 'Mr. Athul A. R.',
    role: o.role || 'PROGRAMME OFFICER',
    department: o.department,
    image: resolveMediaField(o.image) || nssDefaults.programmeOfficers?.officers[idx]?.image,
    imageAlt: o.imageAlt || o.name,
  }))

  const programmeOfficers = {
    eyebrow:
      typeof officersOverride?.eyebrow === 'string' && officersOverride.eyebrow.trim().length > 0
        ? officersOverride.eyebrow
        : nssDefaults.programmeOfficers?.eyebrow,
    title:
      typeof officersOverride?.title === 'string' && officersOverride.title.trim().length > 0
        ? officersOverride.title
        : nssDefaults.programmeOfficers?.title || 'Programme Officer',
    subtitle:
      typeof officersOverride?.subtitle === 'string' && officersOverride.subtitle.trim().length > 0
        ? officersOverride.subtitle
        : nssDefaults.programmeOfficers?.subtitle,
    description:
      typeof officersOverride?.description === 'string' && officersOverride.description.trim().length > 0
        ? officersOverride.description
        : nssDefaults.programmeOfficers?.description,
    officers,
  }

  // 5. Committee
  const rawMembers =
    Array.isArray(committeeOverride?.members) && committeeOverride.members.length > 0
      ? committeeOverride.members
      : nssDefaults.committee?.members || []

  const members = rawMembers.map((m: any, idx: number) => ({
    id: m.id || String(idx + 1),
    slNo: m.slNo || String(idx + 1),
    name: m.name || 'Mr. Athul A. R.',
    designation: m.designation || 'Programme Officer',
    role: m.role || 'Staff Member',
  }))

  const committee = {
    eyebrow:
      typeof committeeOverride?.eyebrow === 'string' && committeeOverride.eyebrow.trim().length > 0
        ? committeeOverride.eyebrow
        : nssDefaults.committee?.eyebrow,
    title:
      typeof committeeOverride?.title === 'string' && committeeOverride.title.trim().length > 0
        ? committeeOverride.title
        : nssDefaults.committee?.title || 'Committee Table',
    members,
  }

  // 6. Events
  const rawEvents =
    Array.isArray(eventsOverride?.events) && eventsOverride.events.length > 0
      ? eventsOverride.events
      : Array.isArray(eventsOverride?.items) && eventsOverride.items.length > 0
        ? eventsOverride.items
        : nssDefaults.events?.events || []

  const eventsList = rawEvents.map((evt: any, idx: number) => ({
    id: evt.id || String(idx + 1),
    badge: evt.badge,
    date: evt.date,
    title: evt.title,
    description: evt.description || evt.excerpt,
    image: resolveMediaField(evt.image) || nssDefaults.events?.events?.[idx]?.image,
    imageAlt: evt.imageAlt || evt.title,
    href: evt.href,
  }))

  const rawEventsViewAll = eventsOverride?.viewAllLink as { label?: string; href?: string } | undefined

  const events = {
    eyebrow:
      typeof eventsOverride?.eyebrow === 'string' && eventsOverride.eyebrow.trim().length > 0
        ? eventsOverride.eyebrow
        : nssDefaults.events?.eyebrow,
    title:
      typeof eventsOverride?.title === 'string' && eventsOverride.title.trim().length > 0
        ? eventsOverride.title
        : nssDefaults.events?.title || 'Latest from NSS',
    viewAllLink: {
      label:
        typeof rawEventsViewAll?.label === 'string' && rawEventsViewAll.label.trim()
          ? rawEventsViewAll.label.trim()
          : 'View all',
      href:
        typeof rawEventsViewAll?.href === 'string' && rawEventsViewAll.href.trim()
          ? rawEventsViewAll.href.trim()
          : '/news-and-events',
    },
    events: eventsList,
    items: eventsList,
    pinnedEvents: Array.isArray(eventsOverride?.pinnedEvents) ? eventsOverride.pinnedEvents : undefined,
  }

  // Visibility
  const rawVis = (
    rawOverrides.visibility && typeof rawOverrides.visibility === 'object'
      ? rawOverrides.visibility
      : {}
  ) as Record<string, unknown>

  const visibility: NssSectionsVisibility = {
    hero:
      typeof heroOverride?.enabled === 'boolean'
        ? heroOverride.enabled
        : rawVis.hero !== false,
    overview:
      typeof overviewOverride?.enabled === 'boolean'
        ? overviewOverride.enabled
        : rawVis.overview !== false,
    motto:
      typeof mottoOverride?.enabled === 'boolean'
        ? mottoOverride.enabled
        : rawVis.motto !== false,
    programmeOfficers:
      typeof officersOverride?.enabled === 'boolean'
        ? officersOverride.enabled
        : rawVis.programmeOfficers !== false,
    committee:
      typeof committeeOverride?.enabled === 'boolean'
        ? committeeOverride.enabled
        : rawVis.committee !== false,
    events:
      typeof eventsOverride?.enabled === 'boolean'
        ? eventsOverride.enabled
        : rawVis.events !== false,
  }

  return {
    hero,
    overview,
    motto,
    programmeOfficers,
    committee,
    events,
    visibility,
  }
}
