import type { HeroData } from '@/types/hero.types'
import type { ReusableOverviewData } from '@/components/reusable/ReusableOverviewSection'
import type { ReusableEventsData } from '@/components/reusable/ReusableEventsSection'
import type {
  NssOverviewData,
  NssMottoData,
  NssProgrammeOfficersData,
  NssCommitteeData,
} from '@/components/sections/nss'

export type {
  NssOverviewData,
  NssMottoData,
  NssProgrammeOfficersData,
  NssOfficerItem,
  NssCommitteeData,
  NssCommitteeMember,
} from '@/components/sections/nss'

export interface NssSectionsVisibility {
  hero?: boolean
  overview?: boolean
  motto?: boolean
  programmeOfficers?: boolean
  committee?: boolean
  events?: boolean
}

export interface NssPageData {
  hero: HeroData
  overview?: NssOverviewData
  motto?: NssMottoData
  programmeOfficers?: NssProgrammeOfficersData
  committee?: NssCommitteeData
  events?: ReusableEventsData
  visibility?: NssSectionsVisibility
}
