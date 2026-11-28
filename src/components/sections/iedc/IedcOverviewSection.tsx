'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { OptimizedImage } from '@/components/ui/image'
import { Animate } from '@/components/animations'
import ButtonLink from '@/components/reusable/ButtonLink'
import type { IedcOverviewData } from '@/template/iedc/types'

export interface IedcOverviewSectionProps {
  data: IedcOverviewData
  className?: string
  id?: string
}

/**
 * IEDC Overview Section Component.
 * Clean 2-column layout matching design:
 * Left: 'ABOUT IEDC' eyebrow, bold dark headline, multi-line narrative.
 * Right: Crisp rounded incubator workspace image with rounded-[22px].
 */
export default function IedcOverviewSection({
  data,
  className = '',
  id = 'overview',
}: IedcOverviewSectionProps) {
  const {
    eyebrow = 'ABOUT IEDC',
    title = 'A platform for innovation and student–led problem solving',
    description = '',
    image = '/assets/iedc/iedc-overview.jpg',
    imageAlt = 'KMCT IEDC Innovation Hub',
    imageBadge,
    buttonText,
    buttonLink,
  } = data || {}

  // Resolve paragraphs: handles multiple newlines or single block
  const paragraphs = React.useMemo(() => {
    if (!description || typeof description !== 'string') return []
    return description.split('\n\n').filter((p) => p.trim().length > 0)
  }, [description])

  const imageSource =
    typeof image === 'string' && image.trim().length > 0
      ? image
      : (image as any)?.src || (image as any)?.url || '/assets/iedc/iedc-overview.jpg'

  return (
    <section id={id} className={`w-full bg-white py-16 sm:py-20 md:py-24 ${className}`}>
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* Narrative Text Column (Left) */}
          <div className="flex flex-col items-start text-left lg:col-span-7">
            {eyebrow && (
              <Animate
                as="p"
                variant="fadeUp"
                className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] text-primary mb-3.5 sm:mb-4"
              >
                {eyebrow}
              </Animate>
            )}

            <Animate
              as="h2"
              variant="fadeUp"
              delay={0.08}
              className="text-xl sm:text-2xl md:text-3xl lg:text-[30px] xl:text-[32px] font-bold text-dark tracking-tight leading-[1.22] mb-5 sm:mb-6 max-w-xl"
            >
              {title}
            </Animate>

            {paragraphs.length > 0 && (
              <Animate
                as="div"
                variant="fadeUp"
                delay={0.16}
                className="space-y-4 text-xs sm:text-[13.5px] md:text-[14.5px] lg:text-[15px] leading-[1.75] text-muted max-w-2xl font-normal"
              >
                {paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </Animate>
            )}

            {buttonText && buttonLink && (
              <Animate as="div" variant="fadeUp" delay={0.24} className="mt-6 sm:mt-8">
                <ButtonLink
                  href={buttonLink}
                  variant="primary"
                  className="rounded-[10px] px-6 py-3 text-xs sm:text-[13px] font-semibold"
                >
                  {buttonText}
                </ButtonLink>
              </Animate>
            )}
          </div>

          {/* Featured Image Column (Right) */}
          <div className="lg:col-span-5 w-full">
            <Animate
              variant="fadeLeft"
              delay={0.2}
              className="relative w-full max-w-lg mx-auto lg:max-w-none"
            >
              <div className="relative w-full aspect-[3/2] overflow-hidden rounded-[20px] sm:rounded-[24px] shadow-[0_12px_36px_rgba(0,0,0,0.08)] bg-gray-50 border border-gray-100/60">
                <OptimizedImage
                  src={imageSource}
                  alt={imageAlt || title || 'IEDC Overview'}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />

                {imageBadge && (
                  <div className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[10px] bg-primary text-white text-[11px] font-medium tracking-wide shadow-lg">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    {imageBadge}
                  </div>
                )}
              </div>
            </Animate>
          </div>
        </div>
      </Container>
    </section>
  )
}

