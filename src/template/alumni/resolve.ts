import type { AlumniPageData, AlumniSectionsVisibility } from './types'
import type { HeroData } from '@/types/hero.types'
import { alumniDefaults } from './defaults'
import { resolveMediaField, resolveHeroData } from '../shared/resolve'

export function resolveAlumniData(overrides?: Record<string, unknown> | null): AlumniPageData {
    const raw =
        overrides && typeof overrides === 'object'
            ? ((overrides as Record<string, unknown>)['alumni'] ?? overrides)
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

    const spotlightOverride = (
        rawOverrides.spotlight && typeof rawOverrides.spotlight === 'object'
            ? rawOverrides.spotlight
            : undefined
    ) as Record<string, unknown> | undefined

    const eventsOverride = (
        rawOverrides.events && typeof rawOverrides.events === 'object'
            ? rawOverrides.events
            : undefined
    ) as Record<string, unknown> | undefined

    const galleryOverride = (
        rawOverrides.gallery && typeof rawOverrides.gallery === 'object'
            ? rawOverrides.gallery
            : undefined
    ) as Record<string, unknown> | undefined

    const visibility: AlumniSectionsVisibility = {
        hero:
            typeof heroOverride?.enabled === 'boolean'
                ? heroOverride.enabled
                : alumniDefaults.visibility?.hero ?? true,
        overview:
            typeof overviewOverride?.enabled === 'boolean'
                ? overviewOverride.enabled
                : alumniDefaults.visibility?.overview ?? true,
        spotlight:
            typeof spotlightOverride?.enabled === 'boolean'
                ? spotlightOverride.enabled
                : alumniDefaults.visibility?.spotlight ?? true,
        events:
            typeof eventsOverride?.enabled === 'boolean'
                ? eventsOverride.enabled
                : alumniDefaults.visibility?.events ?? true,
        gallery:
            typeof galleryOverride?.enabled === 'boolean'
                ? galleryOverride.enabled
                : alumniDefaults.visibility?.gallery ?? true,
    }

    const hero = resolveHeroData(heroOverride, alumniDefaults.hero)

    const rawStats = Array.isArray(overviewOverride?.stats) ? overviewOverride.stats : null
    const overview = {
        eyebrow:
            typeof overviewOverride?.eyebrow === 'string' && overviewOverride.eyebrow.trim()
                ? overviewOverride.eyebrow.trim()
                : alumniDefaults.overview?.eyebrow,
        title:
            typeof overviewOverride?.title === 'string' && overviewOverride.title.trim()
                ? overviewOverride.title.trim()
                : alumniDefaults.overview?.title || '',
        description:
            typeof overviewOverride?.description === 'string' && overviewOverride.description.trim()
                ? overviewOverride.description.trim()
                : alumniDefaults.overview?.description || '',
        image: resolveMediaField(overviewOverride?.image) ?? alumniDefaults.overview?.image,
        imageAlt:
            typeof overviewOverride?.imageAlt === 'string' && overviewOverride.imageAlt.trim()
                ? overviewOverride.imageAlt.trim()
                : alumniDefaults.overview?.imageAlt,
        imageBadge:
            typeof overviewOverride?.imageBadge === 'string' && overviewOverride.imageBadge.trim()
                ? overviewOverride.imageBadge.trim()
                : alumniDefaults.overview?.imageBadge,
        stats:
            rawStats && rawStats.length > 0
                ? rawStats.map((item: any, idx: number) => {
                    const fallbackItem = alumniDefaults.overview?.stats?.[idx]
                    return {
                        value:
                            typeof item?.value === 'string' && item.value.trim()
                                ? item.value.trim()
                                : fallbackItem?.value || '',
                        label:
                            typeof item?.label === 'string' && item.label.trim()
                                ? item.label.trim()
                                : fallbackItem?.label || '',
                    }
                })
                : alumniDefaults.overview?.stats,
    }

    const rawSpotlightItems = Array.isArray(spotlightOverride?.items)
        ? spotlightOverride.items
        : null
    const spotlight = {
        eyebrow:
            typeof spotlightOverride?.eyebrow === 'string' && spotlightOverride.eyebrow.trim()
                ? spotlightOverride.eyebrow.trim()
                : alumniDefaults.spotlight?.eyebrow,
        title:
            typeof spotlightOverride?.title === 'string' && spotlightOverride.title.trim()
                ? spotlightOverride.title.trim()
                : alumniDefaults.spotlight?.title || '',
        subtitle:
            typeof spotlightOverride?.subtitle === 'string' && spotlightOverride.subtitle.trim()
                ? spotlightOverride.subtitle.trim()
                : alumniDefaults.spotlight?.subtitle,
        items:
            rawSpotlightItems && rawSpotlightItems.length > 0
                ? rawSpotlightItems.map((item: any, idx: number) => {
                    const fallbackItem = alumniDefaults.spotlight?.items?.[idx]
                    return {
                        id: typeof item?.id === 'string' ? item.id : fallbackItem?.id || `spotlight-${idx}`,
                        name:
                            typeof item?.name === 'string' && item.name.trim()
                                ? item.name.trim()
                                : fallbackItem?.name || '',
                        batch:
                            typeof item?.batch === 'string' && item.batch.trim()
                                ? item.batch.trim()
                                : fallbackItem?.batch,
                        role:
                            typeof item?.role === 'string' && item.role.trim()
                                ? item.role.trim()
                                : fallbackItem?.role,
                        company:
                            typeof item?.company === 'string' && item.company.trim()
                                ? item.company.trim()
                                : fallbackItem?.company,
                        image: resolveMediaField(item?.image) ?? fallbackItem?.image ?? null,
                        imageAlt:
                            typeof item?.imageAlt === 'string' && item.imageAlt.trim()
                                ? item.imageAlt.trim()
                                : fallbackItem?.imageAlt || item?.name || '',
                        linkedin:
                            typeof item?.linkedin === 'string' && item.linkedin.trim()
                                ? item.linkedin.trim()
                                : fallbackItem?.linkedin,
                    }
                })
                : alumniDefaults.spotlight?.items || [],
    }

    const rawEventItems = Array.isArray(eventsOverride?.items) ? eventsOverride.items : null
    const rawEventsViewAll = eventsOverride?.viewAllLink as { label?: string; href?: string } | undefined
    const resolvedEventItems =
        rawEventItems && rawEventItems.length > 0
            ? rawEventItems.map((item: any, idx: number) => {
                const fallbackItem = alumniDefaults.events?.items?.[idx]
                return {
                    id: typeof item?.id === 'string' ? item.id : fallbackItem?.id || `event-${idx}`,
                    badge:
                        typeof item?.badge === 'string' && item.badge.trim()
                            ? item.badge.trim()
                            : fallbackItem?.badge,
                    date:
                        typeof item?.date === 'string' && item.date.trim()
                            ? item.date.trim()
                            : fallbackItem?.date,
                    title:
                        typeof item?.title === 'string' && item.title.trim()
                            ? item.title.trim()
                            : fallbackItem?.title || '',
                    description:
                        typeof item?.description === 'string' && item.description.trim()
                            ? item.description.trim()
                            : fallbackItem?.description || '',
                    image: resolveMediaField(item?.image) ?? fallbackItem?.image ?? null,
                    imageAlt:
                        typeof item?.imageAlt === 'string' && item.imageAlt.trim()
                            ? item.imageAlt.trim()
                            : fallbackItem?.imageAlt || item?.title || '',
                    href:
                        typeof item?.href === 'string' && item.href.trim()
                            ? item.href.trim()
                            : fallbackItem?.href,
                }
            })
            : alumniDefaults.events?.items || []

    const events = {
        eyebrow:
            typeof eventsOverride?.eyebrow === 'string' && eventsOverride.eyebrow.trim()
                ? eventsOverride.eyebrow.trim()
                : alumniDefaults.events?.eyebrow,
        title:
            typeof eventsOverride?.title === 'string' && eventsOverride.title.trim()
                ? eventsOverride.title.trim()
                : alumniDefaults.events?.title || '',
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
        items: resolvedEventItems,
        events: resolvedEventItems,
        pinnedEvents: Array.isArray(eventsOverride?.pinnedEvents) ? eventsOverride.pinnedEvents : undefined,
    }

    const rawGalleryImages = Array.isArray(galleryOverride?.images)
        ? galleryOverride.images
        : null
    const gallery = {
        eyebrow:
            typeof galleryOverride?.eyebrow === 'string' && galleryOverride.eyebrow.trim()
                ? galleryOverride.eyebrow.trim()
                : alumniDefaults.gallery?.eyebrow,
        title:
            typeof galleryOverride?.title === 'string' && galleryOverride.title.trim()
                ? galleryOverride.title.trim()
                : alumniDefaults.gallery?.title || '',
        subtitle:
            typeof galleryOverride?.subtitle === 'string' && galleryOverride.subtitle.trim()
                ? galleryOverride.subtitle.trim()
                : alumniDefaults.gallery?.subtitle,
        images:
            rawGalleryImages && rawGalleryImages.length > 0
                ? rawGalleryImages.map((img: any, idx: number) => {
                    const fallbackImg = alumniDefaults.gallery?.images?.[idx]
                    return {
                        id: typeof img?.id === 'string' ? img.id : fallbackImg?.id || `gal-${idx}`,
                        image: resolveMediaField(img?.image) ?? fallbackImg?.image ?? null,
                        imageAlt:
                            typeof img?.imageAlt === 'string' && img.imageAlt.trim()
                                ? img.imageAlt.trim()
                                : fallbackImg?.imageAlt || img?.title || '',
                        title:
                            typeof img?.title === 'string' && img.title.trim()
                                ? img.title.trim()
                                : fallbackImg?.title || '',
                        badge:
                            typeof img?.badge === 'string' && img.badge.trim()
                                ? img.badge.trim()
                                : fallbackImg?.badge,
                    }
                })
                : alumniDefaults.gallery?.images || [],
    }

    return {
        hero,
        overview,
        spotlight,
        events,
        gallery,
        visibility,
    }
}
