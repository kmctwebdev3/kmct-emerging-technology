import type { ClubsAndAssociationsPageData } from './types'
import { clubsAndAssociationsDefaults } from './defaults'
import { resolveHeroData } from '../shared/resolve'

export function resolveClubsAndAssociationsData(data: any): ClubsAndAssociationsPageData {
  if (!data) return clubsAndAssociationsDefaults

  return {
    hero: resolveHeroData(data.hero, clubsAndAssociationsDefaults.hero),
    intro: {
      eyebrow: data.intro?.eyebrow ?? clubsAndAssociationsDefaults.intro.eyebrow,
      headingPart1: data.intro?.headingPart1 ?? clubsAndAssociationsDefaults.intro.headingPart1,
      headingHighlight:
        data.intro?.headingHighlight ?? clubsAndAssociationsDefaults.intro.headingHighlight,
      description: data.intro?.description ?? clubsAndAssociationsDefaults.intro.description,
    },
    visibility: {
      hero:
        typeof data.hero?.enabled === 'boolean'
          ? data.hero.enabled
          : clubsAndAssociationsDefaults.visibility.hero,
      intro:
        typeof data.intro?.enabled === 'boolean'
          ? data.intro.enabled
          : clubsAndAssociationsDefaults.visibility.intro,
    },
  }
}
