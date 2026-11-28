import type { AboutPageData } from '@/template/about/types'
import type { DepartmentPageData } from '@/template/department/types'
import type { GrievancePageData } from '@/template/grievance/types'
import type { FacilitiesPageData } from '@/template/facilities/types'

export interface PageMeta {
  title?: string
  description?: string
  image?: string | { url?: string } | null
}

export interface PageSEOData {
  metaTitle?: string
  metaDescription?: string
  socialSharing?: {
    image?: any
    title?: string
    description?: string
  }
  searchVisibility?: {
    indexing?: 'inherit' | 'index' | 'noindex'
  }
  advanced?: {
    canonicalOverride?: string
  }
}

export interface BasePageRecord {
  id?: string | number
  slug: string
  urlNamespace?: string | null
  urlPath?: string
  title: string
  pageType?: 'template' | 'custom'
  template?: string
  meta?: PageMeta
  seo?: PageSEOData
  data?: any
  blocks?: any[]
  [key: string]: any
}

export interface AboutPageRecord extends BasePageRecord {
  template: 'about'
  data: AboutPageData
}

export interface DepartmentPageRecord extends BasePageRecord {
  template: 'department'
  data: DepartmentPageData
}

export interface GrievancePageRecord extends BasePageRecord {
  template: 'grievance'
  data: GrievancePageData
}

import type { PrincipalDeskPageData } from '@/template/principal-desk/types'

export interface FacilitiesPageRecord extends BasePageRecord {
  template: 'facilities'
  data: FacilitiesPageData
}

export interface PrincipalDeskPageRecord extends BasePageRecord {
  template: 'principal-desk'
  data: PrincipalDeskPageData
}

import type { AdmissionPageData } from '@/template/admission/types'
import type { AcademicProgramPageData } from '@/template/academicprogram/types'
import type { MouPageData } from '@/template/mou/types'
import type { AlumniPageData } from '@/template/alumni/types'
import type { CommitteesAndCellsPageData } from '@/template/committees-and-cells/types'

export interface AdmissionPageRecord extends BasePageRecord {
  template: 'admission'
  data: AdmissionPageData
}

export interface AcademicProgramPageRecord extends BasePageRecord {
  template: 'academicprogram'
  data: AcademicProgramPageData
}

export interface MouPageRecord extends BasePageRecord {
  template: 'mou'
  data: MouPageData
}

export interface AlumniPageRecord extends BasePageRecord {
  template: 'alumni'
  data: AlumniPageData
}

export interface CommitteesAndCellsPageRecord extends BasePageRecord {
  template: 'committees-and-cells'
  data: CommitteesAndCellsPageData
}

import type { ResearchAndDevelopmentPageData } from '@/template/research-and-development/types'
import type { IicPageData } from '@/template/iic/types'
import type { IedcPageData } from '@/template/iedc/types'
import type { NssPageData } from '@/template/nss/types'
import type { DownloadsPageData } from '@/template/downloads/types'

export interface ResearchAndDevelopmentPageRecord extends BasePageRecord {
  template: 'research-and-development'
  data: ResearchAndDevelopmentPageData
}

export interface IicPageRecord extends BasePageRecord {
  template: 'iic'
  data: IicPageData
}

export interface IedcPageRecord extends BasePageRecord {
  template: 'iedc'
  data: IedcPageData
}

export interface NssPageRecord extends BasePageRecord {
  template: 'nss'
  data: NssPageData
}

export interface DownloadsPageRecord extends BasePageRecord {
  template: 'downloads'
  data: DownloadsPageData
}

export type PageRecord =
  | BasePageRecord
  | AboutPageRecord
  | DepartmentPageRecord
  | GrievancePageRecord
  | FacilitiesPageRecord
  | PrincipalDeskPageRecord
  | AdmissionPageRecord
  | AcademicProgramPageRecord
  | MouPageRecord
  | AlumniPageRecord
  | CommitteesAndCellsPageRecord
  | ResearchAndDevelopmentPageRecord
  | IicPageRecord
  | IedcPageRecord
  | NssPageRecord
  | DownloadsPageRecord



