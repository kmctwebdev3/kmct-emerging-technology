'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import { OptimizedImage } from '@/components/ui/image'
import type { PlacementRecruitersData, PlacementRecruiterItem } from '@/template/placement/types'
import { FiBriefcase } from 'react-icons/fi'

function TataLogo({ className = 'h-9 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 45" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* TATA Blue Ring Icon */}
      <ellipse cx="50" cy="14" rx="13" ry="10" fill="none" stroke="#004C97" strokeWidth="2.5" />
      <path d="M43 7 C47 13 49 19 50 24 C51 19 53 13 57 7" fill="none" stroke="#004C97" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M46 7 H54" stroke="#004C97" strokeWidth="2.5" strokeLinecap="round" />
      {/* TATA Wordmark */}
      <text
        x="50"
        y="40"
        textAnchor="middle"
        fontFamily="sans-serif"
        fontWeight="800"
        fontSize="13"
        fill="#004C97"
        letterSpacing="2"
      >
        TATA
      </text>
    </svg>
  )
}

function CognizantLogo({ className = 'h-6 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 24" className={className} xmlns="http://www.w3.org/2000/svg">
      <text
        x="55"
        y="18"
        textAnchor="middle"
        fontFamily="sans-serif"
        fontWeight="bold"
        fontSize="17"
        fill="#0033A0"
        letterSpacing="-0.3"
      >
        Cognizant
      </text>
    </svg>
  )
}

function AmazonLogo({ className = 'h-6 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 28" className={className} xmlns="http://www.w3.org/2000/svg">
      <text
        x="52"
        y="16"
        textAnchor="middle"
        fontFamily="sans-serif"
        fontWeight="bold"
        fontSize="15"
        fill="#111111"
        letterSpacing="-0.2"
      >
        amazon.in
      </text>
      {/* Orange smile curve */}
      <path
        d="M26 19 C42 27 68 27 80 19"
        fill="none"
        stroke="#FF9900"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M77 16.5 L83 19.5 L79 23 Z"
        fill="#FF9900"
      />
    </svg>
  )
}

function FlipkartLogo({ className = 'h-7 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 28" className={className} xmlns="http://www.w3.org/2000/svg">
      <text
        x="8"
        y="19"
        fontFamily="sans-serif"
        fontWeight="bold"
        fontStyle="italic"
        fontSize="16"
        fill="#2874F0"
        letterSpacing="-0.3"
      >
        Flipkart
      </text>
      {/* Flipkart Yellow Bag Icon */}
      <g transform="translate(82, 3)">
        <rect x="2" y="3" width="16" height="17" rx="3" fill="#FFE500" />
        <path d="M7 3 V0 C7 -0.5 7.5 -1 8 -1 H12 C12.5 -1 13 -0.5 13 0 V3" fill="none" stroke="#2874F0" strokeWidth="1.2" />
        <path d="M7 7 H13 M7 11 H11 M7 7 V16" stroke="#2874F0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </svg>
  )
}

function WiproLogo({ className = 'h-7 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 32" className={className} xmlns="http://www.w3.org/2000/svg">
      <text
        x="10"
        y="21"
        fontFamily="sans-serif"
        fontWeight="bold"
        fontSize="16"
        fill="#1472B7"
        letterSpacing="-0.3"
      >
        wipro
      </text>
      {/* Wipro colorful ring of dots */}
      <g transform="translate(74, 16)">
        <circle cx="0" cy="-9" r="1.8" fill="#E41E34" />
        <circle cx="6" cy="-6" r="1.8" fill="#E84D23" />
        <circle cx="9" cy="0" r="1.8" fill="#F7A823" />
        <circle cx="6" cy="6" r="1.8" fill="#29B473" />
        <circle cx="0" cy="9" r="1.8" fill="#00AEEF" />
        <circle cx="-6" cy="6" r="1.8" fill="#1472B7" />
        <circle cx="-9" cy="0" r="1.8" fill="#652D90" />
        <circle cx="-6" cy="-6" r="1.8" fill="#92278F" />
        <circle cx="0" cy="-5" r="1.4" fill="#E84D23" />
        <circle cx="4" cy="-3" r="1.4" fill="#F7A823" />
        <circle cx="5" cy="1" r="1.4" fill="#29B473" />
        <circle cx="2" cy="5" r="1.4" fill="#00AEEF" />
        <circle cx="-3" cy="4" r="1.4" fill="#1472B7" />
        <circle cx="-5" cy="-1" r="1.4" fill="#92278F" />
      </g>
    </svg>
  )
}

function TCSLogo({ className = 'h-7 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 30" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Vibrant Magenta/Red 'tcs' */}
      <text
        x="8"
        y="21"
        fontFamily="sans-serif"
        fontWeight="900"
        fontSize="21"
        fill="#D41944"
        letterSpacing="-0.5"
      >
        tcs
      </text>
      {/* Stacked TATA CONSULTANCY SERVICES */}
      <g fill="#004C97" fontFamily="sans-serif" fontWeight="800" fontSize="5.2" letterSpacing="0.4">
        <text x="50" y="11">TATA</text>
        <text x="50" y="18">CONSULTANCY</text>
        <text x="50" y="25">SERVICES</text>
      </g>
    </svg>
  )
}

function InfosysLogo({ className = 'h-6 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 30" className={className} xmlns="http://www.w3.org/2000/svg">
      <text
        x="50"
        y="21"
        textAnchor="middle"
        fontFamily="sans-serif"
        fontWeight="bold"
        fontSize="18"
        fill="#007CC3"
        letterSpacing="-0.3"
      >
        Infosys
      </text>
    </svg>
  )
}

function BoschLogo({ className = 'h-6 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 28" className={className} xmlns="http://www.w3.org/2000/svg">
      <text
        x="50"
        y="20"
        textAnchor="middle"
        fontFamily="sans-serif"
        fontWeight="900"
        fontSize="17"
        fill="#EA1D2D"
        letterSpacing="0.8"
      >
        BOSCH
      </text>
    </svg>
  )
}

function USTLogo({ className = 'h-6 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 28" className={className} xmlns="http://www.w3.org/2000/svg">
      <text
        x="40"
        y="21"
        textAnchor="middle"
        fontFamily="sans-serif"
        fontWeight="900"
        fontSize="21"
        fill="#002D62"
        letterSpacing="1"
      >
        UST
      </text>
    </svg>
  )
}

function getRecruiterLogo(name: string, index = 0) {
  const normalized = name.toLowerCase().trim()
  if (normalized.includes('infosys')) {
    return <InfosysLogo className="h-5 sm:h-6 w-auto" />
  }
  if (normalized.includes('tcs') || (!normalized.includes('tata') && index === 1)) {
    return <TCSLogo className="h-5 sm:h-6 w-auto" />
  }
  if (normalized.includes('wipro')) {
    return <WiproLogo className="h-5 sm:h-6 w-auto" />
  }
  if (normalized.includes('bosch')) {
    return <BoschLogo className="h-5 sm:h-6 w-auto" />
  }
  if (normalized.includes('ust')) {
    return <USTLogo className="h-5 sm:h-6 w-auto" />
  }
  if (normalized.includes('cognizant')) {
    return <CognizantLogo className="h-5 sm:h-6 w-auto" />
  }
  if (normalized.includes('tata')) {
    return <TataLogo className="h-7 sm:h-8 w-auto" />
  }
  if (normalized.includes('amazon')) {
    return <AmazonLogo className="h-5 sm:h-6 w-auto" />
  }
  if (normalized.includes('flipkart')) {
    return <FlipkartLogo className="h-5 sm:h-6 w-auto" />
  }
  return (
    <div className="flex items-center gap-1.5 text-dark font-bold text-sm">
      <FiBriefcase className="w-4 h-4 text-primary" />
      <span>{name}</span>
    </div>
  )
}

export interface PlacementRecruitersSectionProps {
  data: PlacementRecruitersData
  className?: string
}

export default function PlacementRecruitersSection({
  data,
  className = '',
}: PlacementRecruitersSectionProps) {
  const {
    eyebrow = 'TOP RECRUITERS',
    title = 'Companies that hire from us',
    subtitle,
    recruiters = [],
  } = data || {}

  return (
    <section className={`w-full bg-[#F6F3F4] sm:bg-white py-10 sm:py-16 md:py-20 ${className}`}>
      <Container>
        {/* Header: Centered on mobile, Left-aligned on desktop */}
        <div className="text-center sm:text-left mb-6 sm:mb-10">
          {eyebrow && (
            <Animate as="div" variant="fadeUp" className="mb-2">
              <span className="text-[11px] sm:text-xs font-semibold text-primary/80 sm:text-primary tracking-[0.18em] uppercase">
                {eyebrow}
              </span>
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.1}
            className="text-xl sm:text-3xl md:text-4xl font-bold text-dark tracking-tight"
          >
            {title}
          </Animate>

          {subtitle && (
            <Animate
              as="p"
              variant="fadeUp"
              delay={0.15}
              className="mt-2 text-xs sm:text-sm text-muted max-w-lg mx-auto sm:mx-0 leading-relaxed font-normal"
            >
              {subtitle}
            </Animate>
          )}
        </div>

        {/* Mobile View: 3-Column Compact White Button/Tile Grid (Matching Mobile Mockup) */}
        <div className="grid grid-cols-3 sm:hidden gap-2">
          {recruiters.map((recruiter: PlacementRecruiterItem, index: number) => (
            <Animate
              key={`mobile-${recruiter.name || index}`}
              variant="fadeUp"
              delay={0.04 * (index + 1)}
              className="bg-white rounded-lg border border-black/[0.04] shadow-[0_1px_3px_rgba(0,0,0,0.03)] h-11 flex items-center justify-center px-1.5 transition-all"
            >
              <span className="text-xs font-semibold text-dark text-center tracking-tight truncate">
                {recruiter.name}
              </span>
            </Animate>
          ))}
        </div>

        {/* Desktop View: 6-Column Full Cards with Official SVG Logos & Category (UNCHANGED on sm+) */}
        <div className="hidden sm:grid sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4 md:gap-4.5">
          {recruiters.map((recruiter: PlacementRecruiterItem, index: number) => (
            <Animate
              key={`desktop-${recruiter.name || index}`}
              variant="fadeUp"
              delay={0.05 * (index + 1)}
              className="bg-white rounded-xl sm:rounded-2xl border border-gray-200/75 p-5 sm:p-6 shadow-[0_1px_4px_rgba(0,0,0,0.02)] hover:shadow-md hover:border-gray-300 transition-all duration-300 flex flex-col items-center justify-center min-h-[115px] sm:min-h-[125px] aspect-[4/3] group cursor-default"
            >
              {/* Logo Area */}
              <div className="flex-1 flex items-center justify-center w-full">
                {recruiter.logo ? (
                  <div className="relative w-full h-8 flex items-center justify-center">
                    <OptimizedImage
                      src={recruiter.logo}
                      alt={recruiter.name}
                      width={80}
                      height={32}
                      className="object-contain"
                    />
                  </div>
                ) : (
                  getRecruiterLogo(recruiter.name, index)
                )}
              </div>

              {/* Category label */}
              <span className="text-[11px] sm:text-[11.5px] text-gray-400 font-normal mt-3 tracking-normal">
                {recruiter.category || 'IT & Consulting'}
              </span>
            </Animate>
          ))}
        </div>
      </Container>
    </section>
  )
}
