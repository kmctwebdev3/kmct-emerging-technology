import type { NewsAndEventsPageData } from './types'
import { newsAndEventsDefaults } from './defaults'
import { resolveHeroData } from '../shared/resolve'

export function resolveNewsAndEventsData(data: any): NewsAndEventsPageData {
  if (!data) return newsAndEventsDefaults

  const rawOverrides = data['news-and-events'] || data.newsAndEvents || data
  const heroOverride = rawOverrides.hero
  const gridOverride = rawOverrides.grid

  return {
    hero: resolveHeroData(heroOverride, newsAndEventsDefaults.hero),
    grid: {
      eyebrow:
        typeof gridOverride?.eyebrow === 'string'
          ? gridOverride.eyebrow.trim()
          : newsAndEventsDefaults.grid.eyebrow,
      title:
        typeof gridOverride?.title === 'string' && gridOverride.title.trim().length > 0
          ? gridOverride.title.trim()
          : newsAndEventsDefaults.grid.title,
    },
    visibility: {
      hero:
        typeof heroOverride?.enabled === 'boolean'
          ? heroOverride.enabled
          : newsAndEventsDefaults.visibility.hero,
      grid:
        typeof gridOverride?.enabled === 'boolean'
          ? gridOverride.enabled
          : (newsAndEventsDefaults.visibility?.grid ?? true),
    },
  }
}
