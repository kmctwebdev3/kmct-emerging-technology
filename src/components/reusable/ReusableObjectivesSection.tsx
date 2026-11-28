'use client'

import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import {
  LuSearch,
  LuLightbulb,
  LuPresentation,
  LuMegaphone,
  LuBriefcase,
  LuRocket,
  LuShare2,
} from 'react-icons/lu'

export interface PillarCard {
  id?: string
  number?: string
  icon?: string
  title: string
  description: string
  linkText?: string
  linkHref?: string
}

export type ObjectiveCard = PillarCard
export type EcosystemCard = PillarCard

export interface ReusablePillarsData {
  eyebrow?: string
  title?: string
  items: PillarCard[]
}

export type ReusableObjectivesData = ReusablePillarsData
export type ReusableEcosystemData = ReusablePillarsData
export type RnDObjectivesData = ReusablePillarsData

export interface ReusablePillarsSectionProps {
  data?: ReusablePillarsData
  id?: string
  eyebrow?: string
  title?: string
  items?: PillarCard[]
  variant?: 'light' | 'dark'
  bgClassName?: string
  className?: string
  columns?: 2 | 3 | 4
  showNumbers?: boolean
  iconStyle?: 'badge' | 'plain' | 'auto'
}

export type ReusableObjectivesSectionProps = ReusablePillarsSectionProps
export type ReusableEcosystemSectionProps = ReusablePillarsSectionProps
export type RnDObjectivesSectionProps = ReusablePillarsSectionProps

function resolveCardIcon(iconName?: string, index: number = 0) {
  const norm = (iconName || '').toLowerCase().trim()
  if (norm.includes('search') || norm.includes('research')) {
    return <LuSearch className="w-5 h-5 text-primary" />
  }
  if (norm.includes('bulb') || norm.includes('innovat') || norm.includes('culture') || norm.includes('idea')) {
    return <LuLightbulb className="w-5 h-5 text-primary" />
  }
  if (norm.includes('rocket') || norm.includes('launch')) {
    return <LuRocket className="w-5 h-5 text-primary" />
  }
  if (norm.includes('mentor') || norm.includes('teach') || norm.includes('board') || norm.includes('presentation')) {
    return <LuPresentation className="w-5 h-5 text-primary" />
  }
  if (norm.includes('startup') || norm.includes('readiness') || norm.includes('speaker') || norm.includes('megaphone') || norm.includes('announce')) {
    return <LuMegaphone className="w-5 h-5 text-primary" />
  }
  if (norm.includes('industry') || norm.includes('connect') || norm.includes('briefcase') || norm.includes('partner')) {
    return <LuBriefcase className="w-5 h-5 text-primary" />
  }
  if (norm.includes('network') || norm.includes('collab') || norm.includes('share')) {
    return <LuShare2 className="w-5 h-5 text-primary" />
  }

  // Fallbacks based on index
  switch (index % 4) {
    case 0:
      return <LuLightbulb className="w-5 h-5 text-primary" />
    case 1:
      return <LuPresentation className="w-5 h-5 text-primary" />
    case 2:
      return <LuMegaphone className="w-5 h-5 text-primary" />
    case 3:
      return <LuBriefcase className="w-5 h-5 text-primary" />
    default:
      return <LuLightbulb className="w-5 h-5 text-primary" />
  }
}

/* =========================================================================
   Unified Reusable Pillars / Objectives Section Component
   ========================================================================= */

export function ReusablePillarsSection({
  data,
  id,
  eyebrow: propEyebrow,
  title: propTitle,
  items: propItems,
  variant: propVariant,
  bgClassName,
  className = '',
  columns = 4,
  showNumbers: propShowNumbers,
  iconStyle = 'auto',
}: ReusablePillarsSectionProps) {
  const eyebrow = propEyebrow ?? data?.eyebrow ?? ''
  const title = propTitle ?? data?.title ?? ''
  const items = propItems ?? data?.items ?? []

  // Default background: if eyebrow is FOCUS AREAS or bgClassName not provided, default to bg-primary for R&D
  const resolvedBg = bgClassName ?? (data?.eyebrow === 'FOCUS AREAS' ? 'bg-primary' : 'bg-secondary')

  // Auto-detect theme variant if not explicitly given
  const isDark =
    propVariant === 'dark' ||
    (!propVariant &&
      (resolvedBg.includes('bg-primary') ||
        resolvedBg.includes('bg-dark') ||
        resolvedBg.includes('bg-black') ||
        resolvedBg.includes('bg-[#5A2F43]')))

  if (!items || items.length === 0) {
    return null
  }

  // Grid columns class resolver
  const gridColsClass =
    columns === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : columns === 3
        ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'

  return (
    <section
      id={id}
      className={`w-full ${resolvedBg} py-14 sm:py-18 md:py-24 ${isDark ? 'text-white' : 'text-dark'} ${className}`}
    >
      <Container>
        {/* Section Header (Left-aligned) */}
        <div className="flex flex-col items-start text-left mb-10 sm:mb-12 md:mb-14">
          {eyebrow && (
            <Animate
              as="p"
              variant="fadeUp"
              className={
                isDark
                  ? 'text-xs sm:text-[13px] font-bold uppercase tracking-widest text-white/70 mb-2 sm:mb-2.5 break-words [overflow-wrap:anywhere] max-w-full'
                  : 'text-xs sm:text-[13px] font-semibold text-primary uppercase tracking-[0.16em] mb-2.5 sm:mb-3 break-words [overflow-wrap:anywhere] max-w-full'
              }
            >
              {eyebrow}
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.08}
            className={
              isDark
                ? 'text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold text-white tracking-tight leading-[1.2]'
                : 'text-2xl sm:text-3xl md:text-4xl lg:text-[38px] xl:text-[40px] font-bold text-dark tracking-tight leading-[1.2]'
            }
          >
            {title}
          </Animate>
        </div>

        {/* Responsive Cards Grid */}
        <div className={`grid ${gridColsClass} gap-5 sm:gap-6`}>
          {items.map((card, index) => {
            const hasCustomNumber = typeof card.number === 'string' && card.number.trim().length > 0
            const displayNumbers =
              propShowNumbers ?? (hasCustomNumber || (isDark && card.number !== 'none'))
            const formattedNumber = card.number || String(index + 1).padStart(2, '0')

            const useBadge =
              iconStyle === 'badge' || (iconStyle === 'auto' && !displayNumbers)

            return (
              <Animate
                key={card.id || card.title || index}
                variant="fadeUp"
                delay={0.12 + index * 0.08}
                className="h-full"
              >
                <div className="group bg-white rounded-[20px] p-6 sm:p-7 md:p-8 flex flex-col justify-between h-full border border-gray-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div>
                    {/* Top Row: Icon + optional Number */}
                    <div
                      className={`flex items-center ${
                        displayNumbers ? 'justify-between' : 'justify-start'
                      } mb-5 sm:mb-6`}
                    >
                      {useBadge ? (
                        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-[14px] bg-secondary/80 border border-primary/10 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                          {resolveCardIcon(card.icon, index)}
                        </div>
                      ) : (
                        <div className="flex items-center justify-center shrink-0">
                          {resolveCardIcon(card.icon, index)}
                        </div>
                      )}

                      {displayNumbers && (
                        <span className="text-xs sm:text-[13px] font-semibold text-muted/70 tracking-wider">
                          {formattedNumber}
                        </span>
                      )}
                    </div>

                    {/* Middle: Title & Description */}
                    <h3 className="text-base sm:text-[17px] font-bold text-dark tracking-tight leading-snug mb-2 sm:mb-2.5">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] md:text-[13.5px] text-muted leading-relaxed font-normal">
                      {card.description}
                    </p>
                  </div>
                </div>
              </Animate>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export { ReusablePillarsSection as ReusableObjectivesSection }
export { ReusablePillarsSection as RnDObjectivesSection }
export { ReusablePillarsSection as ReusableEcosystemSection }
export { ReusablePillarsSection as WhyIicSection }
export default ReusablePillarsSection
