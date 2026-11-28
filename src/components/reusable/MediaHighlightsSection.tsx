'use client'

import React, { useMemo } from 'react'
import { OptimizedImage } from '@/components/ui/image/OptimizedImage'
import { useImageLightbox } from '@/hooks/useimagelightbox'
import Container from '@/components/layout/Container'
import SectionHeading from '@/components/reusable/SectionHeading'
import { Carousel, CarouselItem } from '@/components/reusable/Carousel'
import { Animate } from '@/components/animations'

export interface HighlightMediaItem {
  id?: string
  title: string
  subtitle?: string | null
  image: any
  caption?: string
}

export interface MediaHighlightsSectionProps {
  title?: string
  items?: HighlightMediaItem[] | null
  className?: string
}

function resolveMediaUrl(media: any): string {
  if (!media) return ''
  if (typeof media === 'string') return media
  return media.url || ''
}

export default function MediaHighlightsSection({
  title = 'HIGHLIGHTS',
  items,
  className = '',
}: MediaHighlightsSectionProps) {
  // 1. Process items safely inside useMemo so hooks run unconditionally
  const processedItems = useMemo(() => {
    if (!items || !Array.isArray(items)) return []
    return items.reduce<
      { id: string; url: string; title: string; subtitle?: string; caption?: string }[]
    >((acc, item, index) => {
      const url = resolveMediaUrl(item.image)
      if (!url) return acc

        acc.push({
          id: item.id ?? `highlight-item-${index}`,
          url,
          title: item.title,
          subtitle: item.subtitle || undefined,
          caption: item.caption,
        })
        return acc
      }, [])
    }, [items])

  // 2. Lightbox images memoization
  const lightboxImages = useMemo(
    () =>
      processedItems.map((img) => ({
        src: img.url,
        alt: img.title,
        title: img.title,
        subtitle: img.subtitle || img.caption || title,
      })),
    [processedItems, title],
  )

  // 3. Unconditional hook invocation
  const { open, Lightbox } = useImageLightbox(lightboxImages)

  // 4. Return early AFTER all hooks have executed
  if (!processedItems.length) return null

  return (
    <section
      aria-label={title}
      className={`bg-primary text-white rounded-tr-[32px] sm:rounded-tr-[48px] md:rounded-tr-[80px] lg:rounded-tr-[100px] pt-12 pb-16 sm:pt-16 sm:pb-20 md:pt-20 md:pb-24 lg:pt-24 lg:pb-28 relative overflow-hidden ${className}`}
    >
      <Container>
        {/* Centered Heading with Left & Right Horizontal Lines */}
        <Animate
          variant="cinematicFade"
          duration={0.7}
          className="flex items-center justify-center gap-3 sm:gap-6 md:gap-8 mb-8 sm:mb-12 md:mb-16"
        >
          <div className="h-px bg-white/25 grow max-w-[60px] sm:max-w-[120px] md:max-w-none" />
          <SectionHeading
            level={2}
            title={title}
            alignment="center"
            theme="inverted"
            showLine={false}
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl"
          />
          <div className="h-px bg-white/25 grow max-w-[60px] sm:max-w-[120px] md:max-w-none" />
        </Animate>

        {/* DESKTOP VIEW: Adaptive Responsive Grid */}
        <div
          className={`hidden md:grid gap-6 lg:gap-8 ${
            processedItems.length === 1
              ? 'grid-cols-1 max-w-md mx-auto'
              : processedItems.length === 2
              ? 'grid-cols-2 max-w-3xl mx-auto'
              : 'grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {processedItems.map((item, index) => (
            <Animate key={item.id} variant="fadeUp" delay={index * 0.12} duration={0.5}>
              <div
                onClick={() => open(index)}
                className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-black/20 w-full aspect-[4/3] sm:aspect-5/4 shadow-lg group cursor-pointer transition-all duration-300 hover:shadow-2xl"
              >
                <OptimizedImage
                  src={item.url}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Dark Gradient Overlay for maximum readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                {/* Caption / Title Content */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 pointer-events-none">
                  <h3 className="text-white font-bold text-base md:text-lg leading-tight drop-shadow-sm mb-1 line-clamp-2">
                    {item.title}
                  </h3>
                  {item.subtitle && (
                    <p className="text-white/70 text-xs line-clamp-1">
                      {item.subtitle}
                    </p>
                  )}
                </div>
              </div>
            </Animate>
          ))}
        </div>

        {/* MOBILE VIEW: Touch-Friendly Responsive Carousel */}
        <div className="md:hidden w-full">
          <Carousel
            trackClassName="gap-3.5 sm:gap-4 py-2 snap-x snap-mandatory"
            buttonsClassName="mt-4 [&>button]:border-white/30 [&>button]:text-white [&>button:not(:disabled)]:hover:bg-white/20 [&>button]:bg-white/10"
            infinite={false}
            showButtons={processedItems.length > 1}
          >
            {processedItems.map((item, index) => (
              <CarouselItem key={item.id} className="w-[78vw] sm:w-[320px] max-w-sm shrink-0 flex snap-start">
                <div
                  onClick={() => open(index)}
                  className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-black/20 w-full aspect-[4/3] sm:aspect-5/4 shadow-lg group cursor-pointer transition-all duration-300"
                >
                  <OptimizedImage
                    src={item.url}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 80vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                  {/* Caption / Title Content */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-5 sm:left-5 sm:right-5 pointer-events-none">
                    <h3 className="text-white font-bold text-sm sm:text-base leading-tight drop-shadow-sm mb-0.5 sm:mb-1 line-clamp-2">
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <p className="text-white/70 text-xs line-clamp-1">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              </CarouselItem>
            ))}
          </Carousel>
        </div>
      </Container>

      <Lightbox />
    </section >
  )
}

export { MediaHighlightsSection }
