import type { LegalPageData } from './types';
import { LegalContentSection } from '@/components/sections/legal/LegalContentSection';

export interface LegalTemplateProps {
  data: LegalPageData;
}

export function LegalTemplate({ data }: LegalTemplateProps) {
  return (
    <main className="legal-template-page">
      <LegalContentSection data={data.legalContent} />
    </main>
  );
}
