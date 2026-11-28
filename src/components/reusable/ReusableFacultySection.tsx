'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { OptimizedImage } from '@/components/ui/image/OptimizedImage'
import { Animate } from '@/components/animations'

export interface ReusableFacultyData {
  eyebrow?: string
  heading?: string
  message?: string
  name: string
  designation?: string
  email?: string
  photo: any
}

export interface ReusableFacultySectionProps {
  data?: ReusableFacultyData | null
  className?: string
  backgroundColor?: string
  accentColor?: string
  headingColor?: string
  eyebrowColor?: string
  ariaLabel?: string
  isReversed?: boolean
}

function resolvePhotoUrl(photo: any): string {
  if (!photo) return ''
  if (typeof photo === 'string') return photo
  if (typeof photo === 'object' && photo !== null) {
    if (typeof photo.url === 'string' && photo.url.length > 0) return photo.url
    if (typeof photo.src === 'string' && photo.src.length > 0) return photo.src
  }
  return ''
}

/**
 * Reusable Faculty In-Charge / Mentor / Leadership Message Section.
 *
 * Used across:
 * - Clubs & Associations (Faculty In-Charge)
 * - Research & Development (R&D) Cell (Director / Dean Profile & Mentorship)
 * - Institution's Innovation Council (IIC President / Nodal Officer)
 *
 * Features:
 * - Left/Right alternating layout with `isReversed` support
 * - Branded decorative photo backdrop accent (`accentColor`)
 * - Responsive typography and animated fade-up micro-interactions
 * - Safe image resolver supporting strings, StaticImageData, and Payload Media objects
 */
export function ReusableFacultySection({
  data,
  className = '',
  accentColor = 'bg-primary/65',
  headingColor = 'text-primary',
  eyebrowColor = 'text-muted',
  ariaLabel = 'Faculty Mentor',
  isReversed = false,
}: ReusableFacultySectionProps) {
  if (!data || !data.name || typeof data.name !== 'string' || data.name.trim().length === 0) {
    return null
  }

  const eyebrow = data.eyebrow || '-Faculty In-Charge-'
  const heading = data.heading || 'Guide , Mentor , Inspire.'
  const message = data.message || ''
  const designation = data.designation || 'Faculty In Charge'
  const photoUrl = resolvePhotoUrl(data.photo) || '/assets/clubs/dr-afeefa.jpg'

  return (
    <section className={`py-12 sm:py-16 md:py-20 ${className}`} aria-label={ariaLabel}>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-center">
          {/* Text Column: Heading & Mentorship Message */}
          <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
            {eyebrow && (
              <Animate variant="fadeUp" duration={0.4}>
                <p className={`text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-2.5 sm:mb-3 break-words [overflow-wrap:anywhere] max-w-full ${eyebrowColor}`}>
                  {eyebrow}
                </p>
              </Animate>
            )}

            <Animate variant="fadeUp" delay={0.08} duration={0.5}>
              <h3 className={`text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-[1.2] mb-3 sm:mb-4 ${headingColor}`}>
                {heading}
              </h3>
              <div className="w-56 sm:w-64 md:w-72 h-[1.5px] bg-primary/30 mb-5 sm:mb-6" />
            </Animate>

            {message && (
              <Animate variant="fadeUp" delay={0.14} duration={0.5}>
                <p className="text-muted text-xs sm:text-[13px] md:text-sm leading-relaxed max-w-2xl whitespace-pre-line">
                  {message}
                </p>
              </Animate>
            )}
          </div>

          {/* Profile Card Column: Portrait Photo with Decorative Backdrop Accent */}
          <div className={`lg:col-span-5 flex justify-center ${isReversed ? 'lg:justify-start lg:order-1' : 'lg:justify-end lg:order-2'}`}>
            <Animate variant="fadeUp" delay={0.2} duration={0.6} className="w-full max-w-60 sm:max-w-65 md:max-w-67.5">
              {/* Photo with Decorative Accent Layer */}
              <div className="relative pt-4 pr-4 sm:pt-5 sm:pr-5 mb-3 sm:mb-4">
                <div
                  className={`absolute top-0 right-0 w-24 h-32 sm:w-38 sm:h-36 ${accentColor} rounded-[22px] sm:rounded-[26px]`}
                  aria-hidden="true"
                />

                <div className="relative z-10 aspect-4/5 w-full rounded-[20px] sm:rounded-3xl overflow-hidden shadow-md sm:shadow-lg bg-gray-100 border border-gray-100">
                  {photoUrl ? (
                    <OptimizedImage
                      src={photoUrl}
                      alt={data.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 300px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-muted flex items-center justify-center text-muted">
                      Photo
                    </div>
                  )}
                </div>
              </div>

              {/* Profile Details */}
              <div className="pt-1 sm:pt-2 text-left">
                <h4 className="text-base sm:text-lg md:text-xl font-bold text-dark tracking-tight">
                  {data.name}
                </h4>
                <p className="text-xs sm:text-[13px] text-muted font-normal mt-0.5 mb-1.5">
                  {designation}
                </p>
                <div className="w-full h-px bg-muted my-2" />
                {data.email && (
                  <a
                    href={`mailto:${data.email}`}
                    className="text-xs sm:text-[13px] text-muted hover:text-primary transition-colors block break-all"
                  >
                    {data.email}
                  </a>
                )}
              </div>
            </Animate>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default ReusableFacultySection
