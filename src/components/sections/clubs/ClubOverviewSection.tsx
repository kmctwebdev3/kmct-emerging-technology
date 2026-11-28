'use client'

import DetailOverviewSection from '@/components/reusable/DetailOverviewSection'

export interface ClubOverviewSectionProps {
  eyebrow?: string
  title: string
  tagline?: string
  description?: any
  shortDescription?: string
  featuredImage?: any
  className?: string
}

export function ClubOverviewSection({
  eyebrow,
  title,
  tagline,
  description,
  shortDescription,
  featuredImage,
  className = '',
}: ClubOverviewSectionProps) {
  const formattedEyebrow = eyebrow || `-${title.toUpperCase()}-`
  const isRichText = Boolean(description && typeof description === 'object')

  return (
    <DetailOverviewSection
      eyebrow={formattedEyebrow}
      title={title}
      subtitle={tagline || 'A space to learn, grow and explore'}
      description={
        typeof description === 'string' && description
          ? description
          : shortDescription ||
          'Our library is a well-stocked and peaceful space with a wide collection of books, journals and digital resources. It provides a comfortable environment for all students to read, research and enhance their knowledge.Our library is a well-stocked and peaceful space with a wide collection of books, journals and digital resources. It provides a comfortable environment for all students to read, research and enhance their knowledge.'
      }
      richTextContent={isRichText ? description : null}
      image={featuredImage || '/assets/clubs/arts-overview-dancer.jpg'}
      imageAlt={`${title} Overview Image`}
      showEyebrowLine={false}
      showDivider={true}
      accentColor="bg-primary/65"
      imageAspectRatio="aspect-[16/10]"
      className={className}
    />
  )
}
export default ClubOverviewSection
