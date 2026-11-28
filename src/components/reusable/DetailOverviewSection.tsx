'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import SectionHeading from '@/components/reusable/SectionHeading'
import { OptimizedImage } from '@/components/ui/image/OptimizedImage'
import RichText from '@/components/RichText'
import { Animate } from '@/components/animations'

export interface DetailMetaItem {
  label: string
  value: string
}

export interface DetailOverviewSectionProps {
  eyebrow?: string
  title: string
  subtitle?: string
  description?: string
  richTextContent?: any
  metaItems?: DetailMetaItem[]
  image?: any
  imageAlt?: string
  showEyebrowLine?: boolean
  showDivider?: boolean
  accentColor?: string
  imageAspectRatio?: string
  className?: string
}

export default function DetailOverviewSection({
  eyebrow,
  title,
  subtitle,
  description,
  richTextContent,
  metaItems,
  image,
  imageAlt,
  showEyebrowLine = true,
  showDivider = false,
  accentColor = 'bg-[#8B6568]',
  imageAspectRatio = 'aspect-[16/10]',
  className = '',
}: DetailOverviewSectionProps) {
  const imageUrl =
    typeof image === 'object' && image?.url
      ? image.url
      : typeof image === 'string' && image.trim().length > 0
      ? image
      : '/assets/clubs/arts-overview-dancer.jpg'

  const eyebrowText =
    showEyebrowLine === false
      ? eyebrow
      : eyebrow
      ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, '').trim()
      : undefined
  const hasRichText = Boolean(richTextContent && typeof richTextContent === 'object')

  return (
    <section className={`py-12 sm:py-16 md:py-20 lg:py-24 bg-white ${className}`} aria-label={`${title} Overview`}>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 xl:gap-16 items-center">
          {/* Left Column: Heading, Subtitle, Divider, Description & Optional Meta Strip */}
          <div>
            <Animate variant="fadeUp" duration={0.5}>
              <SectionHeading
                level={2}
                eyebrow={eyebrowText}
                title={title}
                theme="default"
                showLine={showEyebrowLine}
                className="mb-1.5 sm:mb-2 text-3xl sm:text-4xl md:text-[42px]"
              />

              {subtitle && (
                <p className="text-muted text-xs sm:text-sm font-normal mt-1 sm:mt-1.5 mb-3 sm:mb-4">
                  {subtitle}
                </p>
              )}

              {showDivider && (
                <div className="w-64 sm:w-72 md:w-80 h-[1.5px] bg-[#CBD5E1] mb-5 sm:mb-6" />
              )}
            </Animate>

            {/* Description Paragraphs: RichText or plain string */}
            <Animate variant="fadeUp" delay={0.12} duration={0.5}>
              {hasRichText ? (
                <div className="prose prose-slate max-w-none text-muted text-xs sm:text-[13px] md:text-sm leading-relaxed mb-6 sm:mb-8">
                  <RichText data={richTextContent} />
                </div>
              ) : description ? (
                <div className="text-muted text-xs sm:text-[13px] md:text-sm leading-relaxed max-w-xl whitespace-pre-line mb-6 sm:mb-8">
                  {description}
                </div>
              ) : null}
            </Animate>

            {/* Optional Metadata Bar (Date, Time, Venue, Category, Read Time, etc.) */}
            {metaItems && metaItems.length > 0 && (
              <Animate variant="fadeUp" delay={0.24} duration={0.5}>
                <div className="pt-5 sm:pt-6 border-t border-gray-200/80 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                  {metaItems.map((meta, idx) => (
                    <div key={meta.label || idx}>
                      <span className="text-[10px] md:text-xs font-bold tracking-[0.15em] text-muted uppercase block mb-1">
                        {meta.label}
                      </span>
                      <span className="text-xs md:text-sm font-bold text-dark block line-clamp-1">
                        {meta.value}
                      </span>
                    </div>
                  ))}
                </div>
              </Animate>
            )}
          </div>

          {/* Right Column: Featured Image with Decorative Brand Accent Backdrop Layer */}
          {imageUrl && (
            <Animate
              variant="fadeLeft"
              duration={0.6}
              className="relative w-full max-w-xl mx-auto lg:max-w-none pt-4 pr-5 sm:pt-5 sm:pr-6 md:pt-6 md:pr-7"
            >
              {/* Decorative Brand Accent Backdrop Layer */}
              <div
                className={`absolute top-0 right-0 w-28 h-36 sm:w-36 sm:h-44 md:w-44 md:h-52 ${accentColor} rounded-2xl sm:rounded-3xl -z-10`}
                aria-hidden="true"
              />

              <div className={`relative w-full ${imageAspectRatio} rounded-[24px] sm:rounded-[28px] md:rounded-[32px] overflow-hidden shadow-md sm:shadow-lg border border-gray-100 bg-gray-100`}>
                <OptimizedImage
                  src={imageUrl}
                  alt={imageAlt || `${title} Image`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Animate>
          )}
        </div>
      </Container>
    </section>
  )
}
export { DetailOverviewSection }
