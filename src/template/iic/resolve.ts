import type { IicPageData, IicSectionsVisibility } from './types'
import { iicDefaults } from './defaults'
import { resolveMediaField, resolveHeroData } from '../shared/resolve'

export function resolveIicData(overrides?: Record<string, unknown> | null): IicPageData {
  const raw =
    overrides && typeof overrides === 'object'
      ? ((overrides as Record<string, unknown>)['iic'] ?? overrides)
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

  const ecosystemOverride = (
    (rawOverrides.ecosystem || rawOverrides.whyIic) &&
    typeof (rawOverrides.ecosystem || rawOverrides.whyIic) === 'object'
      ? (rawOverrides.ecosystem || rawOverrides.whyIic)
      : undefined
  ) as Record<string, unknown> | undefined

  const kiicOverride = (
    rawOverrides.kiic && typeof rawOverrides.kiic === 'object'
      ? rawOverrides.kiic
      : undefined
  ) as Record<string, unknown> | undefined

  const keyObjectivesOverride = (
    rawOverrides.keyObjectives && typeof rawOverrides.keyObjectives === 'object'
      ? rawOverrides.keyObjectives
      : undefined
  ) as Record<string, unknown> | undefined

  const eventsOverride = (
    rawOverrides.events && typeof rawOverrides.events === 'object'
      ? rawOverrides.events
      : undefined
  ) as Record<string, unknown> | undefined

  const facultyOverride = (
    rawOverrides.faculty && typeof rawOverrides.faculty === 'object'
      ? rawOverrides.faculty
      : undefined
  ) as Record<string, unknown> | undefined

  const visibility: IicSectionsVisibility = {
    hero:
      typeof heroOverride?.enabled === 'boolean'
        ? heroOverride.enabled
        : iicDefaults.visibility?.hero ?? true,
    overview:
      typeof overviewOverride?.enabled === 'boolean'
        ? overviewOverride.enabled
        : iicDefaults.visibility?.overview ?? true,
    ecosystem:
      typeof ecosystemOverride?.enabled === 'boolean'
        ? ecosystemOverride.enabled
        : iicDefaults.visibility?.ecosystem ?? true,
    kiic:
      typeof kiicOverride?.enabled === 'boolean'
        ? kiicOverride.enabled
        : iicDefaults.visibility?.kiic ?? true,
    keyObjectives:
      typeof keyObjectivesOverride?.enabled === 'boolean'
        ? keyObjectivesOverride.enabled
        : iicDefaults.visibility?.keyObjectives ?? true,
    events:
      typeof eventsOverride?.enabled === 'boolean'
        ? eventsOverride.enabled
        : iicDefaults.visibility?.events ?? true,
    faculty:
      typeof facultyOverride?.enabled === 'boolean'
        ? facultyOverride.enabled
        : iicDefaults.visibility?.faculty ?? true,
  }

  const hero = resolveHeroData(heroOverride, iicDefaults.hero)

  // Resolve overview paragraphs
  let overviewParagraphs = iicDefaults.overview?.paragraphs
  if (typeof overviewOverride?.description === 'string' && overviewOverride.description.trim()) {
    overviewParagraphs = overviewOverride.description
      .split('\n\n')
      .map((p) => p.trim())
      .filter((p) => p.length > 0)
  } else if (Array.isArray(overviewOverride?.paragraphs) && overviewOverride.paragraphs.length > 0) {
    overviewParagraphs = overviewOverride.paragraphs
      .filter((p): p is string => typeof p === 'string' && p.trim().length > 0)
      .map((p) => p.trim())
  }

  // Resolve overview badges
  let overviewBadges = iicDefaults.overview?.badges
  if (Array.isArray(overviewOverride?.badges) && overviewOverride.badges.length > 0) {
    overviewBadges = overviewOverride.badges
      .filter((b): b is Record<string, unknown> => typeof b === 'object' && b !== null)
      .map((b) => ({
        icon: typeof b.icon === 'string' ? b.icon : undefined,
        title: typeof b.title === 'string' ? b.title : '',
        subtitle: typeof b.subtitle === 'string' ? b.subtitle : undefined,
      }))
      .filter((b) => b.title.length > 0)
  }

  const overview = {
    eyebrow:
      typeof overviewOverride?.eyebrow === 'string' && overviewOverride.eyebrow.trim()
        ? overviewOverride.eyebrow.trim()
        : iicDefaults.overview?.eyebrow,
    title:
      typeof overviewOverride?.title === 'string' && overviewOverride.title.trim()
        ? overviewOverride.title.trim()
        : iicDefaults.overview?.title || '',
    paragraphs: overviewParagraphs,
    image: resolveMediaField(overviewOverride?.image) || iicDefaults.overview?.image,
    imageAlt:
      typeof overviewOverride?.imageAlt === 'string' && overviewOverride.imageAlt.trim()
        ? overviewOverride.imageAlt.trim()
        : iicDefaults.overview?.imageAlt,
    badges: overviewBadges,
  }

  // Resolve ecosystem items
  let ecosystemItems = iicDefaults.ecosystem?.items || []
  if (Array.isArray(ecosystemOverride?.items) && ecosystemOverride.items.length > 0) {
    ecosystemItems = ecosystemOverride.items
      .filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null)
      .map((item, idx) => ({
        id: typeof item.id === 'string' ? item.id : `pillar-${idx}`,
        icon: typeof item.icon === 'string' ? item.icon : undefined,
        title: typeof item.title === 'string' ? item.title : '',
        description: typeof item.description === 'string' ? item.description : '',
      }))
      .filter((item) => item.title.length > 0)
  }

  const ecosystem = {
    eyebrow:
      typeof ecosystemOverride?.eyebrow === 'string' && ecosystemOverride.eyebrow.trim()
        ? ecosystemOverride.eyebrow.trim()
        : iicDefaults.ecosystem?.eyebrow,
    title:
      typeof ecosystemOverride?.title === 'string' && ecosystemOverride.title.trim()
        ? ecosystemOverride.title.trim()
        : iicDefaults.ecosystem?.title || 'Building a Stronger Innovation Ecosystem',
    items: ecosystemItems,
  }

  // Resolve kiic paragraphs
  let kiicParagraphs = iicDefaults.kiic?.paragraphs
  if (typeof kiicOverride?.description === 'string' && kiicOverride.description.trim()) {
    kiicParagraphs = kiicOverride.description
      .split('\n\n')
      .map((p) => p.trim())
      .filter((p) => p.length > 0)
  } else if (Array.isArray(kiicOverride?.paragraphs) && kiicOverride.paragraphs.length > 0) {
    kiicParagraphs = kiicOverride.paragraphs
      .filter((p): p is string => typeof p === 'string' && p.trim().length > 0)
      .map((p) => p.trim())
  }

  const kiicButtonText =
    typeof kiicOverride?.buttonText === 'string' && kiicOverride.buttonText.trim()
      ? kiicOverride.buttonText.trim()
      : (kiicOverride?.button as any)?.label || iicDefaults.kiic?.button?.label || 'Explore KIIC ↗'

  const kiicButtonLink =
    typeof kiicOverride?.buttonLink === 'string' && kiicOverride.buttonLink.trim()
      ? kiicOverride.buttonLink.trim()
      : (kiicOverride?.button as any)?.href || iicDefaults.kiic?.button?.href || 'https://kiic.kmct.edu.in'

  const kiic = {
    eyebrow:
      typeof kiicOverride?.eyebrow === 'string' && kiicOverride.eyebrow.trim()
        ? kiicOverride.eyebrow.trim()
        : iicDefaults.kiic?.eyebrow,
    title:
      typeof kiicOverride?.title === 'string' && kiicOverride.title.trim()
        ? kiicOverride.title.trim()
        : iicDefaults.kiic?.title || '',
    paragraphs: kiicParagraphs,
    image: resolveMediaField(kiicOverride?.image) || iicDefaults.kiic?.image,
    imageAlt:
      typeof kiicOverride?.imageAlt === 'string' && kiicOverride.imageAlt.trim()
        ? kiicOverride.imageAlt.trim()
        : iicDefaults.kiic?.imageAlt,
    button: {
      label: kiicButtonText,
      href: kiicButtonLink,
      target: '_blank',
      showArrow: false,
    },
  }

  // Resolve keyObjectives items
  let keyObjectivesItems = iicDefaults.keyObjectives?.items || []
  if (Array.isArray(keyObjectivesOverride?.items) && keyObjectivesOverride.items.length > 0) {
    keyObjectivesItems = keyObjectivesOverride.items
      .filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null)
      .map((item, idx) => ({
        id: typeof item.id === 'string' ? item.id : `objective-${idx}`,
        number:
          typeof item.number === 'string' && item.number.trim()
            ? item.number.trim()
            : idx + 1 < 10
              ? `0${idx + 1}`
              : `${idx + 1}`,
        title: typeof item.title === 'string' ? item.title : '',
        description: typeof item.description === 'string' ? item.description : '',
      }))
      .filter((item) => item.title.length > 0)
  }

  const keyObjectives = {
    title:
      typeof keyObjectivesOverride?.title === 'string' && keyObjectivesOverride.title.trim()
        ? keyObjectivesOverride.title.trim()
        : iicDefaults.keyObjectives?.title || 'Our Key Objectives',
    items: keyObjectivesItems,
  }

  // Resolve faculty coordinator section
  const faculty = iicDefaults.faculty
    ? {
        eyebrow:
          typeof facultyOverride?.eyebrow === 'string' && facultyOverride.eyebrow.trim()
            ? facultyOverride.eyebrow.trim()
            : iicDefaults.faculty.eyebrow,
        heading:
          typeof facultyOverride?.heading === 'string' && facultyOverride.heading.trim()
            ? facultyOverride.heading.trim()
            : iicDefaults.faculty.heading,
        message:
          typeof facultyOverride?.message === 'string' && facultyOverride.message.trim()
            ? facultyOverride.message.trim()
            : iicDefaults.faculty.message,
        name:
          typeof facultyOverride?.name === 'string' && facultyOverride.name.trim()
            ? facultyOverride.name.trim()
            : iicDefaults.faculty.name,
        designation:
          typeof facultyOverride?.designation === 'string' && facultyOverride.designation.trim()
            ? facultyOverride.designation.trim()
            : iicDefaults.faculty.designation,
        email:
          typeof facultyOverride?.email === 'string' && facultyOverride.email.trim()
            ? facultyOverride.email.trim()
            : iicDefaults.faculty.email,
        photo:
          resolveMediaField(facultyOverride?.photo) || iicDefaults.faculty.photo,
      }
    : undefined
  // Resolve events section
  const rawEventsViewAll = eventsOverride?.viewAllLink as { label?: string; href?: string } | undefined
  const rawEventItems = Array.isArray(eventsOverride?.items) ? eventsOverride.items : null

  const events = {
    eyebrow:
      typeof eventsOverride?.eyebrow === 'string' && eventsOverride.eyebrow.trim()
        ? eventsOverride.eyebrow.trim()
        : iicDefaults.events?.eyebrow || '-EVENTS & WORKSHOPS',
    title:
      typeof eventsOverride?.title === 'string' && eventsOverride.title.trim()
        ? eventsOverride.title.trim()
        : iicDefaults.events?.title || "What's happening in IIC",
    viewAllLink: {
      label:
        typeof rawEventsViewAll?.label === 'string' && rawEventsViewAll.label.trim()
          ? rawEventsViewAll.label.trim()
          : iicDefaults.events?.viewAllLink?.label || 'View all',
      href:
        typeof rawEventsViewAll?.href === 'string' && rawEventsViewAll.href.trim()
          ? rawEventsViewAll.href.trim()
          : iicDefaults.events?.viewAllLink?.href || '/news-and-events',
    },
    items:
      rawEventItems && rawEventItems.length > 0
        ? rawEventItems.map((item: any, idx: number) => ({
            id: typeof item?.id === 'string' ? item.id : `iic-event-${idx}`,
            badge: typeof item?.badge === 'string' ? item.badge.trim() : undefined,
            date: typeof item?.date === 'string' ? item.date.trim() : undefined,
            title: typeof item?.title === 'string' ? item.title.trim() : `Event ${idx + 1}`,
            description: typeof item?.description === 'string' ? item.description.trim() : '',
            image: resolveMediaField(item?.image) || null,
            imageAlt: typeof item?.imageAlt === 'string' ? item.imageAlt.trim() : undefined,
            href: typeof item?.href === 'string' ? item.href.trim() : '/news-and-events',
          }))
        : iicDefaults.events?.items || [],
    events:
      rawEventItems && rawEventItems.length > 0
        ? rawEventItems.map((item: any, idx: number) => ({
            id: typeof item?.id === 'string' ? item.id : `iic-event-${idx}`,
            badge: typeof item?.badge === 'string' ? item.badge.trim() : undefined,
            date: typeof item?.date === 'string' ? item.date.trim() : undefined,
            title: typeof item?.title === 'string' ? item.title.trim() : `Event ${idx + 1}`,
            description: typeof item?.description === 'string' ? item.description.trim() : '',
            image: resolveMediaField(item?.image) || null,
            imageAlt: typeof item?.imageAlt === 'string' ? item.imageAlt.trim() : undefined,
            href: typeof item?.href === 'string' ? item.href.trim() : '/news-and-events',
          }))
        : iicDefaults.events?.items || [],
    pinnedEvents: Array.isArray(eventsOverride?.pinnedEvents) ? eventsOverride.pinnedEvents : undefined,
  }

  return {
    visibility,
    hero,
    overview,
    ecosystem,
    kiic,
    keyObjectives,
    events,
    faculty,
  }
}
