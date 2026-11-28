'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import type { PlacementServicesData, PlacementServiceItem } from '@/template/placement/types'

// Authentic minimalist icons matching the mockup
function GraduationCapIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3L1 9L12 15L21 10.09V17H23V9M5 13.18V17.18C5 19.94 8.13 22 12 22C15.87 22 19 19.94 19 17.18V13.18L12 17L5 13.18Z" />
    </svg>
  )
}

function CodeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} xmlns="http://www.w3.org/2000/svg">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
      <line x1="14" y1="4" x2="10" y2="20" />
    </svg>
  )
}

function LandmarkIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 1L2 6V8H22V6L12 1ZM4 10V18H7V10H4ZM10 10V18H14V10H10ZM17 10V18H20V10H17ZM2 19V21C2 21.55 2.45 22 3 22H21C21.55 22 22 21.55 22 21V19H2Z" />
    </svg>
  )
}

function CheckCircleIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" />
    </svg>
  )
}

function CogIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 15.5C10.07 15.5 8.5 13.93 8.5 12C8.5 10.07 10.07 8.5 12 8.5C13.93 8.5 15.5 10.07 15.5 12C15.5 13.93 13.93 15.5 12 15.5ZM19.43 12.97C19.47 12.65 19.5 12.33 19.5 12C19.5 11.67 19.47 11.34 19.43 11.03L21.54 9.37C21.73 9.22 21.78 8.95 21.66 8.73L19.66 5.27C19.54 5.05 19.27 4.97 19.05 5.05L16.56 6.05C16.04 5.65 15.48 5.32 14.87 5.07L14.49 2.42C14.46 2.18 14.25 2 14 2H10C9.75 2 9.54 2.18 9.51 2.42L9.13 5.07C8.52 5.32 7.96 5.66 7.44 6.05L4.95 5.05C4.73 4.96 4.46 5.05 4.34 5.27L2.34 8.73C2.21 8.95 2.27 9.22 2.46 9.37L4.57 11.03C4.53 11.34 4.5 11.67 4.5 12C4.5 12.33 4.53 12.65 4.57 12.97L2.46 14.63C2.27 14.78 2.21 15.05 2.34 15.27L4.34 18.73C4.46 18.95 4.73 19.03 4.95 18.95L7.44 17.95C7.96 18.35 8.52 18.68 9.13 18.93L9.51 21.58C9.54 21.82 9.75 22 10 22H14C14.25 22 14.46 21.82 14.49 21.58L14.87 18.93C15.48 18.68 16.04 18.34 16.56 17.95L19.05 18.95C19.27 19.04 19.54 18.95 19.66 18.73L21.66 15.27C21.78 15.05 21.73 14.78 21.54 14.63L19.43 12.97Z" />
    </svg>
  )
}

function HierarchyIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M10 2H14V6H10V2ZM3 18H7V22H3V18ZM17 18H21V22H17V18ZM11 7H13V12H19V17H17V14H7V17H5V12H11V7Z" />
    </svg>
  )
}

function CloudIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4C9.11 4 6.6 5.64 5.35 8.04C2.34 8.36 0 10.91 0 14C0 17.31 2.69 20 6 20H19C21.76 20 24 17.76 24 15C24 12.36 21.95 10.22 19.35 10.04Z" />
    </svg>
  )
}

function getCardIcon(iconName?: string, index = 0) {
  const norm = (iconName || '').toLowerCase().trim()
  if (norm === 'graduation' || norm.includes('cap') || index === 0 || index === 8) {
    return <GraduationCapIcon className="w-4 h-4 text-primary/70 shrink-0" />
  }
  if (norm === 'code' || norm.includes('dev') || index === 1) {
    return <CodeIcon className="w-4 h-4 text-primary/70 shrink-0" />
  }
  if (norm === 'landmark' || norm.includes('building') || index === 2) {
    return <LandmarkIcon className="w-4 h-4 text-primary/70 shrink-0" />
  }
  if (norm === 'check' || norm.includes('circle') || index === 3 || index === 7) {
    return <CheckCircleIcon className="w-4 h-4 text-primary/70 shrink-0" />
  }
  if (norm === 'cog' || norm.includes('gear') || norm.includes('settings') || index === 4) {
    return <CogIcon className="w-4 h-4 text-primary/70 shrink-0" />
  }
  if (norm === 'hierarchy' || norm.includes('org') || norm.includes('tree') || index === 5) {
    return <HierarchyIcon className="w-4 h-4 text-primary/70 shrink-0" />
  }
  if (norm === 'cloud' || index === 6) {
    return <CloudIcon className="w-4 h-4 text-primary/70 shrink-0" />
  }
  return <GraduationCapIcon className="w-4 h-4 text-primary/70 shrink-0" />
}

export interface PlacementServicesSectionProps {
  data: PlacementServicesData
  className?: string
}

export default function PlacementServicesSection({
  data,
  className = '',
}: PlacementServicesSectionProps) {
  const {
    eyebrow = 'ROLES OF THE CELL',
    title = 'Three steps. One meaningful beginning.',
    subtitle,
    items = [],
  } = data || {}

  return (
    <section className={`w-full bg-secondary/40 py-16 sm:py-20 md:py-24 ${className}`}>
      <Container>
        {/* Centered Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          {eyebrow && (
            <Animate as="div" variant="fadeUp" className="mb-2.5">
              <span className="text-[11px] sm:text-xs font-bold text-primary tracking-[0.18em] uppercase">
                {eyebrow}
              </span>
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.1}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold text-dark tracking-tight"
          >
            {title}
          </Animate>

          {subtitle && (
            <Animate
              as="p"
              variant="fadeUp"
              delay={0.15}
              className="mt-3 text-xs sm:text-sm text-muted max-w-lg mx-auto leading-relaxed"
            >
              {subtitle}
            </Animate>
          )}
        </div>

        {/* 3x3 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-6">
          {items.map((item: PlacementServiceItem, index: number) => {
            const stepNum = item.stepNumber || (index + 1 < 10 ? `0${index + 1}` : `${index + 1}`)

            return (
              <Animate
                key={item.id || item.title || index}
                variant="fadeUp"
                delay={0.04 * (index + 1)}
                className="group bg-white rounded-[20px] p-6 sm:p-7 md:p-8 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar with Number Pill & Icon */}
                  <div className="flex items-center justify-between mb-5 sm:mb-6">
                    <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-secondary/60 text-primary font-semibold text-[11px] sm:text-xs tracking-wide">
                      {stepNum}
                    </span>
                    <div className="flex items-center justify-center">
                      {getCardIcon(item.icon, index)}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-base sm:text-[17px] font-bold text-primary tracking-tight mb-2 sm:mb-2.5 leading-snug">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-[13px] md:text-[13.5px] text-muted leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </Animate>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
