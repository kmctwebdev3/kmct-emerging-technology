import React from 'react';
import type { LegalContentData } from '@/template/legal/types';
import RichText from '@/components/RichText';
import Container from '@/components/layout/Container';

export function LegalContentSection({ data }: { data?: LegalContentData }) {
  if (!data) return null;
  return (
    <section className="py-24 bg-white text-dark">
      <Container>
        <h1 className="text-4xl font-bold mb-4">{data.title}</h1>
        {data.lastUpdated && <p className="text-sm text-muted mb-8">Last Updated: {new Date(data.lastUpdated).toLocaleDateString()}</p>}
        <div className="prose prose-lg max-w-none">
          {data.content ? <RichText data={data.content} /> : null}
        </div>
      </Container>
    </section>
  );
}
