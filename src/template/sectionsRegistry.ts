import type { SectionMeta } from './types'
import { aboutSections } from './about/sections'
import { contactSections } from './contact/sections'
import { blogSections } from './blog/sections'
import { downloadsSections } from './downloads/sections'
import { newsAndEventsSections } from './news-and-events/sections'
import { gallerySections } from './gallery/sections'
import { legalSections } from './legal/sections'
import { governingBodySections } from './governing-body/sections'
import { principalMessageSections } from './principal-message/sections'
import { principalDeskSections } from './principal-desk/sections'
import { departmentSections } from './department/sections'
import { grievanceSections } from './grievance/sections'
import { clubsAndAssociationsSections } from './clubs-and-associations/sections'
import { facilitiesSections } from './facilities/sections'
import { facultySections } from './faculty/sections'
import { academicProgramSections } from './academicprogram/sections'
import { placementSections } from './placement/sections'
import { placedStudentsSections } from './placed-students/sections'
import { admissionSections } from './admission/sections'
import { mouSections } from './mou/sections'
import { alumniSections } from './alumni/sections'
import { committeesAndCellsSections } from './committees-and-cells/sections'
import { researchAndDevelopmentSections } from './research-and-development/sections'
import { iicSections } from './iic/sections'
import { iedcSections } from './iedc/sections'
import { nssSections } from './nss/sections'
import { iqacSections } from './iqac/sections'
import type { TemplateKey } from './registry'

export const templateSections: Record<TemplateKey, SectionMeta[]> = {
  about: aboutSections,
  alumni: alumniSections,
  contact: contactSections,
  blog: blogSections,
  downloads: downloadsSections,
  'news-and-events': newsAndEventsSections,
  gallery: gallerySections,
  legal: legalSections,
  'governing-body': governingBodySections,
  'principal-message': principalMessageSections,
  'principal-desk': principalDeskSections,
  department: departmentSections,
  grievance: grievanceSections,
  'clubs-and-associations': clubsAndAssociationsSections,
  facilities: facilitiesSections,
  faculty: facultySections,
  academicprogram: academicProgramSections,
  placement: placementSections,
  'placed-students': placedStudentsSections,
  admission: admissionSections,
  mou: mouSections,
  'committees-and-cells': committeesAndCellsSections,
  'research-and-development': researchAndDevelopmentSections,
  iic: iicSections,
  iedc: iedcSections,
  nss: nssSections,
  iqac: iqacSections,
}

