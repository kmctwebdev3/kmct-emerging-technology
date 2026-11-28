import { legalDefaults } from './defaults';
import type { LegalPageData } from './types';
export function resolveLegalData(overrides?: any): LegalPageData {
  if (!overrides) return legalDefaults;
  return {
    legalContent: {
      title: overrides.legalContent?.title || legalDefaults.legalContent?.title,
      content: overrides.legalContent?.content || legalDefaults.legalContent?.content,
      lastUpdated: overrides.legalContent?.lastUpdated || legalDefaults.legalContent?.lastUpdated,
    }
  };
}
