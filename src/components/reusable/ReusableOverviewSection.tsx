'use client'

import React from 'react'
import type { StaticImageData } from 'next/image'
import Container from '@/components/layout/Container'
import { OptimizedImage } from '@/components/ui/image'
import { Animate } from '@/components/animations'
import ButtonLink, { type ButtonLinkVariant, type ButtonLinkSize } from '@/components/reusable/ButtonLink'
import { cn } from '@/lib/utils'

export interface OverviewButtonConfig {
  label: string
  href: string
  variant?: ButtonLinkVariant
  size?: ButtonLinkSize
  showArrow?: boolean
  target?: string
  className?: string
}

export interface OverviewFeatureBadge {
  id?: string
  icon?: string
  title: string
  subtitle?: string
}

export interface ReusableOverviewData {
  eyebrow?: string
  title: string
  highlightText?: string
  description?: string
  paragraphs?: string[]
  image?: string | StaticImageData | null
  imageAlt?: string
  imageBadge?: string
  badgeText?: string
  badges?: OverviewFeatureBadge[]
  featureBadges?: OverviewFeatureBadge[]
  button?: OverviewButtonConfig
  cta?: OverviewButtonConfig
  buttonText?: string
  buttonLink?: string
  ctaText?: string
  ctaLink?: string
}

export interface ReusableOverviewSectionProps {
  /**
   * Pre-structured overview data (e.g. from template types / CMS)
   */
  data?: ReusableOverviewData

  /**
   * Section HTML anchor id (e.g. 'overview', 'about-cell', 'about-admissions')
   */
  id?: string

  /**
   * Eyebrow label above the title
   */
  eyebrow?: string

  /**
   * Main section heading
   */
  title?: string

  /**
   * Optional primary-colored highlight snippet within the heading
   */
  highlightText?: string

  /**
   * Narrative description text (paragraphs separated by double newline \n\n)
   */
  description?: string

  /**
   * Array of narrative paragraphs (alternative to description string)
   */
  paragraphs?: string[]

  /**
   * Featured media image (URL string or StaticImageData)
   */
  image?: string | StaticImageData | null

  /**
   * Accessible alt text for the image
   */
  imageAlt?: string

  /**
   * Floating badge text overlaid on the image (e.g. "Accredited by NBA & NAAC")
   */
  imageBadge?: string

  /**
   * Action button object { label, href, variant, showArrow, target }
   */
  button?: OverviewButtonConfig

  /**
   * Convenience prop for button text
   */
  buttonText?: string

  /**
   * Convenience prop for button destination URL
   */
  buttonLink?: string

  /**
   * Button styling variant ('primary' | 'outline' | 'secondary' | 'header' | 'arrow' | 'link' | 'ghost')
   */
  buttonVariant?: ButtonLinkVariant

  /**
   * Button sizing ('xs' | 'sm' | 'md' | 'lg')
   */
  buttonSize?: ButtonLinkSize

  /**
   * Whether to display the trailing arrow on the button
   */
  showButtonArrow?: boolean

  /**
   * Anchor target attribute ('_self' | '_blank')
   */
  buttonTarget?: string

  /**
   * When true, places the image column on the left and narrative on the right
   * Default: false (text on left, image on right)
   */
  isImageLeft?: boolean

  /**
   * When true, renders a subtle decorative offset card layer behind the image (MoU style)
   */
  hasBackdropOffset?: boolean

  /**
   * Color classes for the backdrop offset card
   * Default: 'bg-secondary/90 border border-secondary'
   */
  backdropColor?: string

  /**
   * Eyebrow style:
   * - 'pill': rendered as a rounded pill with secondary background, primary dot, and uppercase text (R&D / Committees style)
   * - 'dash': prefixed with em-dash "— EYEBROW" (Placement / About style)
   * - 'bar': accompanied by a decorative colored horizontal pill bar (MoU / Department style)
   * - 'none': raw clean eyebrow without added embellishments
   */
  eyebrowStyle?: 'pill' | 'dash' | 'bar' | 'none'

  /**
   * Optional array of small feature badge cards (e.g. IIC overview style: Encourage Innovation, Support Entrepreneurship, Create Real-World Impact)
   */
  badges?: OverviewFeatureBadge[]
  featureBadges?: OverviewFeatureBadge[]

  /**
   * Optional custom children rendered below the narrative or badges
   */
  children?: React.ReactNode

  /**
   * Aspect ratio utility for the image frame
   * Default: 'aspect-[4/3]'
   */
  imageAspectRatio?: string

  /**
   * Next.js image priority flag
   */
  priority?: boolean

  /**
   * Root section CSS class overrides
   */
  className?: string

  /**
   * Inner container CSS class overrides
   */
  containerClassName?: string
}

function SlidersIcon({ className = 'w-3.5 h-3.5 sm:w-4 sm:h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <line x1="4" y1="21" x2="4" y2="14" />
      <line x1="4" y1="10" x2="4" y2="3" />
      <line x1="12" y1="21" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12" y2="3" />
      <line x1="20" y1="21" x2="20" y2="16" />
      <line x1="20" y1="12" x2="20" y2="3" />
      <line x1="1" y1="14" x2="7" y2="14" />
      <line x1="9" y1="8" x2="15" y2="8" />
      <line x1="17" y1="16" x2="23" y2="16" />
    </svg>
  )
}

function SparkleIcon({ className = 'w-3.5 h-3.5 sm:w-4 sm:h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z" />
    </svg>
  )
}

function GlobeIcon({ className = 'w-3.5 h-3.5 sm:w-4 sm:h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}

function resolveOverviewBadgeIcon(icon?: string, index: number = 0) {
  const norm = (icon || '').toLowerCase()
  if (norm.includes('slider') || norm.includes('encourage') || norm.includes('innovat') || index === 0) {
    return <SlidersIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
  }
  if (norm.includes('spark') || norm.includes('support') || norm.includes('entrepreneur') || index === 1) {
    return <SparkleIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
  }
  if (norm.includes('globe') || norm.includes('world') || norm.includes('create') || norm.includes('impact') || index === 2) {
    return <GlobeIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
  }
  return <SparkleIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
}

export default function ReusableOverviewSection({
  data,
  id,
  eyebrow: propEyebrow,
  title: propTitle,
  highlightText: propHighlightText,
  description: propDescription,
  paragraphs: propParagraphs,
  image: propImage,
  imageAlt: propImageAlt,
  imageBadge: propImageBadge,
  badges: propBadges,
  featureBadges: propFeatureBadges,
  children,
  button: propButton,
  buttonText: propButtonText,
  buttonLink: propButtonLink,
  buttonVariant = 'primary',
  buttonSize = 'md',
  showButtonArrow = true,
  buttonTarget,
  isImageLeft = false,
  hasBackdropOffset = false,
  backdropColor = 'bg-secondary/90 border border-secondary',
  eyebrowStyle = 'dash',
  imageAspectRatio = 'aspect-[4/3]',
  priority = false,
  className = '',
  containerClassName = '',
}: ReusableOverviewSectionProps) {
  // Resolve raw fields with fallback priority: Direct props > Data object
  const rawEyebrow = propEyebrow ?? data?.eyebrow
  const rawTitle = propTitle ?? data?.title ?? ''
  const highlightText = propHighlightText ?? data?.highlightText
  const rawDescription = propDescription ?? data?.description
  const rawParagraphs = propParagraphs ?? data?.paragraphs
  const rawImage = propImage ?? data?.image
  const rawImageAlt = propImageAlt ?? data?.imageAlt
  const rawBadge = propImageBadge ?? data?.imageBadge ?? data?.badgeText
  const resolvedBadges = propBadges || propFeatureBadges || data?.badges || data?.featureBadges

  // Resolve paragraphs: array or double-newline separated string
  const paragraphs = React.useMemo(() => {
    if (rawParagraphs && rawParagraphs.length > 0) {
      return rawParagraphs.filter((p) => typeof p === 'string' && p.trim().length > 0)
    }
    if (rawDescription && typeof rawDescription === 'string') {
      return rawDescription
        .split(/\r?\n\r?\n/)
        .map((p) => p.trim())
        .filter((p) => p.length > 0)
    }
    return []
  }, [rawParagraphs, rawDescription])

  // Resolve eyebrow formatting based on eyebrowStyle
  const formattedEyebrow = React.useMemo(() => {
    if (!rawEyebrow || typeof rawEyebrow !== 'string') return ''
    const trimmed = rawEyebrow.trim()
    if (!trimmed) return ''

    if (eyebrowStyle === 'bar' || eyebrowStyle === 'none' || eyebrowStyle === 'pill') {
      return trimmed.replace(/^[\s•\.\—\-]+|[\s—\-]+$/g, '').trim()
    }

    // Default 'dash'
    return trimmed.startsWith('—') || trimmed.startsWith('-') ? trimmed : `— ${trimmed}`
  }, [rawEyebrow, eyebrowStyle])

  // Resolve button configuration from props or data
  const resolvedButton: OverviewButtonConfig | null = React.useMemo(() => {
    if (propButton && propButton.label && propButton.href) {
      return propButton
    }
    if (propButtonText && propButtonLink) {
      return {
        label: propButtonText,
        href: propButtonLink,
        variant: buttonVariant,
        size: buttonSize,
        showArrow: showButtonArrow,
        target: buttonTarget,
      }
    }
    const dataButton = data?.button || data?.cta
    if (dataButton && dataButton.label && dataButton.href) {
      return {
        label: dataButton.label,
        href: dataButton.href,
        variant: dataButton.variant || buttonVariant,
        size: dataButton.size || buttonSize,
        showArrow: dataButton.showArrow ?? showButtonArrow,
        target: dataButton.target || buttonTarget,
        className: dataButton.className,
      }
    }
    const dataBtnText = data?.buttonText || data?.ctaText
    const dataBtnLink = data?.buttonLink || data?.ctaLink
    if (dataBtnText && dataBtnLink) {
      return {
        label: dataBtnText,
        href: dataBtnLink,
        variant: buttonVariant,
        size: buttonSize,
        showArrow: showButtonArrow,
        target: buttonTarget,
      }
    }
    return null
  }, [
    propButton,
    propButtonText,
    propButtonLink,
    buttonVariant,
    buttonSize,
    showButtonArrow,
    buttonTarget,
    data?.button,
    data?.cta,
    data?.buttonText,
    data?.ctaText,
    data?.buttonLink,
    data?.ctaLink,
  ])

  // Resolve image source URL/object
  const imageSource =
    typeof rawImage === 'string' && rawImage.trim().length > 0
      ? rawImage
      : (rawImage as any)?.src || (rawImage as any)?.url || '/assets/placement/placement-intro.jpg'

  const imageAltText = rawImageAlt || rawTitle || 'Overview feature'

  // Clean button label to avoid duplicate arrow characters when showArrow is enabled
  const cleanButtonLabel = React.useMemo(() => {
    if (!resolvedButton?.label) return ''
    const willShowArrow = resolvedButton.showArrow ?? showButtonArrow ?? true
    if (willShowArrow) {
      // Strip trailing arrow characters so ButtonLink's FiArrowRight icon is the only arrow
      return resolvedButton.label.replace(/[\s\u2192\u2794\u279C\->\»\>]+$/, '').trim()
    }
    return resolvedButton.label
  }, [resolvedButton?.label, resolvedButton?.showArrow, showButtonArrow])

  return (
    <section
      id={id}
      className={`w-full bg-white py-14 sm:py-18 md:py-24 ${className}`}
    >
      <Container className={cn('lg:px-8 xl:px-14 2xl:px-20', containerClassName)}>
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-14 2xl:gap-20">
          {/* Narrative Text Column */}
          <div
            className={`order-2 flex flex-col items-start text-left min-w-0 w-full lg:col-span-7 ${isImageLeft ? 'lg:order-2' : 'lg:order-1'
              }`}
          >
            {formattedEyebrow && (
              <Animate
                as="div"
                variant="fadeUp"
                className="mb-3.5 sm:mb-4 max-w-full"
              >
                {eyebrowStyle === 'pill' ? (
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-primary text-[11px] sm:text-xs font-bold tracking-wider uppercase max-w-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                    <span className="break-words [overflow-wrap:anywhere] max-w-full line-clamp-1">{formattedEyebrow}</span>
                  </span>
                ) : (
                  <div
                    className={`flex items-center max-w-full ${eyebrowStyle === 'bar' ? 'gap-2.5' : ''
                      }`}
                  >
                    <span className="text-xs sm:text-[13px] font-semibold text-primary tracking-wide uppercase break-words [overflow-wrap:anywhere] max-w-full">
                      {formattedEyebrow}
                    </span>
                    {eyebrowStyle === 'bar' && (
                      <span className="w-8 sm:w-10 h-0.5 bg-primary inline-block rounded-full shrink-0" />
                    )}
                  </div>
                )}
              </Animate>
            )}

            <Animate
              as="h2"
              variant="fadeUp"
              delay={0.1}
              className="mb-5 sm:mb-6 font-bold text-xl sm:text-2xl md:text-3xl lg:text-[28px] xl:text-[34px] 2xl:text-[36px] leading-[1.22] text-dark tracking-tight break-words"
            >
              <span>{rawTitle}</span>
              {highlightText && (
                <span className="text-primary ml-2">{highlightText}</span>
              )}
            </Animate>

            {paragraphs.length > 0 && (
              <Animate
                as="div"
                variant="fadeUp"
                delay={0.2}
                className="space-y-4 text-xs sm:text-[13.5px] md:text-[14.5px] leading-[1.75] text-muted max-w-2xl font-normal w-full"
              >
                {paragraphs.map((paragraph, index) => (
                  <p key={index} className="break-words whitespace-pre-line">{paragraph}</p>
                ))}
              </Animate>
            )}

            {resolvedBadges && resolvedBadges.length > 0 && (
              <Animate
                as="div"
                variant="fadeUp"
                delay={0.24}
                className="mt-6 sm:mt-7 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 w-full"
              >
                {resolvedBadges.map((badge, idx) => (
                  <div
                    key={badge.id || badge.title || idx}
                    className="flex items-center gap-2 sm:gap-2.5 xl:gap-3 px-2.5 sm:px-3 xl:px-3.5 py-2.5 rounded-xl border border-gray-200/80 bg-white shadow-2xs hover:border-primary/30 transition-colors"
                  >
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-secondary/70 flex items-center justify-center shrink-0">
                      {resolveOverviewBadgeIcon(badge.icon, idx)}
                    </div>
                    <div className="flex flex-col text-left min-w-0 flex-1">
                      <span className="text-xs sm:text-[13px] font-bold text-dark leading-tight break-words">
                        {badge.title}
                      </span>
                      {badge.subtitle && (
                        <span className="text-[10px] sm:text-[11px] text-muted leading-tight mt-0.5 whitespace-normal break-words">
                          {badge.subtitle}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </Animate>
            )}

            {children}

            {resolvedButton && (
              <Animate as="div" variant="fadeUp" delay={0.28} className="mt-6 sm:mt-8">
                <ButtonLink
                  href={resolvedButton.href}
                  variant={resolvedButton.variant || 'primary'}
                  size={resolvedButton.size || 'md'}
                  target={resolvedButton.target || '_self'}
                  showArrow={resolvedButton.showArrow ?? true}
                  className={
                    resolvedButton.className ||
                    'rounded-[10px] px-6 py-3 text-xs sm:text-[13px] font-semibold shadow-sm hover:shadow-md transition-all duration-300'
                  }
                >
                  {cleanButtonLabel}
                </ButtonLink>
              </Animate>
            )}
          </div>

          {/* Featured Image Column */}
          <div
            className={`order-1 lg:col-span-5 min-w-0 w-full ${isImageLeft ? 'lg:order-1' : 'lg:order-2'
              }`}
          >
            <Animate
              variant={isImageLeft ? 'fadeRight' : 'fadeLeft'}
              delay={0.25}
              className="relative w-full max-w-lg mx-auto lg:max-w-none"
            >
              {/* Optional decorative backdrop offset card layer */}
              {hasBackdropOffset && (
                <div
                  className={`absolute -top-4 -right-4 sm:-top-5 sm:-right-6 w-full h-full rounded-[15px] sm:rounded-[22px] ${backdropColor} -z-10`}
                  aria-hidden="true"
                />
              )}

              {/* Main feature image container */}
              <div
                className={`relative w-full ${imageAspectRatio} overflow-hidden rounded-2xl sm:rounded-[20px] shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-gray-100/70 bg-gray-50`}
              >
                <OptimizedImage
                  src={imageSource}
                  alt={imageAltText}
                  fill
                  priority={priority}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />

                {/* Optional floating status badge (Accreditation, Lab badge, etc.) */}
                {rawBadge && (
                  <div className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[10px] bg-primary text-white text-[11px] font-medium tracking-wide shadow-lg">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    {rawBadge}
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

export { ReusableOverviewSection, ReusableOverviewSection as OverviewSection }
