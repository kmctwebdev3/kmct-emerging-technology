import type { LegalPageData } from './types';
export const legalDefaults: LegalPageData = {
  legalContent: {
    title: 'Legal Information',
    content: null,
    lastUpdated: new Date().toISOString(),
  }
};
