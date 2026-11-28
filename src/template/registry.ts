import type { Field } from 'payload'
import type { SectionMeta, TemplateDefinition } from './types'
import { applyCharacterLimits } from './shared/fields'
import { aboutTemplate } from './about'
import { contactTemplate } from './contact'
import { blogTemplate } from './blog'
import { downloadsTemplate } from './downloads'
import { newsAndEventsTemplate } from './news-and-events'
import { galleryTemplate } from './gallery'
import { legalTemplate } from './legal'
import { governingBodyTemplate } from './governing-body'
import { principalMessageTemplate } from './principal-message'
import { principalDeskTemplate } from './principal-desk'
import { departmentTemplate } from './department'
import { grievanceTemplate } from './grievance'
import { clubsAndAssociationsTemplate } from './clubs-and-associations'
import { facilitiesTemplate } from './facilities'
import { facultyTemplate } from './faculty'
import { academicProgramTemplate } from './academicprogram'
import { placementTemplate } from './placement'
import { placedStudentsTemplate } from './placed-students'
import { admissionTemplate } from './admission'
import { mouTemplate } from './mou'
import { alumniTemplate } from './alumni'
import { committeesAndCellsTemplate } from './committees-and-cells'
import { researchAndDevelopmentTemplate } from './research-and-development'
import { iicTemplate } from './iic'
import { iedcTemplate } from './iedc'
import { nssTemplate } from './nss'
import { iqacTemplate } from './iqac'

export type { SectionMeta, TemplateDefinition }

/**
 * Single authoritative source of truth for developer-defined website templates.
 * Each template self-encapsulates UI, Types, Defaults, Fields, Resolver, and Sections.
 */
export const templates = {
  about: aboutTemplate,
  alumni: alumniTemplate,
  contact: contactTemplate,
  blog: blogTemplate,
  downloads: downloadsTemplate,
  'news-and-events': newsAndEventsTemplate,
  gallery: galleryTemplate,
  legal: legalTemplate,
  'governing-body': governingBodyTemplate,
  'principal-message': principalMessageTemplate,
  'principal-desk': principalDeskTemplate,
  department: departmentTemplate,
  grievance: grievanceTemplate,
  'clubs-and-associations': clubsAndAssociationsTemplate,
  facilities: facilitiesTemplate,
  faculty: facultyTemplate,
  academicprogram: academicProgramTemplate,
  placement: placementTemplate,
  'placed-students': placedStudentsTemplate,
  admission: admissionTemplate,
  mou: mouTemplate,
  'committees-and-cells': committeesAndCellsTemplate,
  'research-and-development': researchAndDevelopmentTemplate,
  iic: iicTemplate,
  iedc: iedcTemplate,
  nss: nssTemplate,
  iqac: iqacTemplate,
} as const

export type TemplateKey = keyof typeof templates

// templateSections moved to sectionsRegistry.ts to avoid client boundary issues

// templateRegistry moved to componentsRegistry.ts to avoid client boundary issues

// templateResolvers moved to resolversRegistry.ts to avoid client boundary issues

/**
 * Options array for Payload CMS 'template' select field.
 */
export const templateSelectOptions = (
  Object.values(templates) as unknown as TemplateDefinition<unknown>[]
).map((tpl) => ({
  label: tpl.label,
  value: tpl.key,
}))

/**
 * Composed template-specific editable Field definitions for Pages collection.
 */
export const templateFields: Field[] = (
  Object.values(templates) as unknown as TemplateDefinition<unknown>[]
).map((tpl) => applyCharacterLimits(tpl.fields))

