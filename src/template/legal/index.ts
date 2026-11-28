import type { TemplateDefinition } from '../types';
import { legalFields } from './fields';
import { legalDefaults } from './defaults';
import { resolveLegalData } from './resolve';
import { legalSections } from './sections';
import type { LegalPageData } from './types';

export const legalTemplate: TemplateDefinition<LegalPageData> = {
  key: 'legal',
  label: 'Legal Template',
  fields: legalFields,
  defaults: legalDefaults,
  resolve: resolveLegalData,
  sections: legalSections,
};

export * from './fields';
export * from './defaults';
export * from './resolve';
export * from './sections';
export * from './types';
