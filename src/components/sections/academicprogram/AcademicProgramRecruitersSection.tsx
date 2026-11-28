'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import { FiBriefcase } from 'react-icons/fi'
import { OptimizedImage } from '@/components/ui/image'
import type { ProgramRecruitersData, RecruiterItem } from '@/template/academicprogram/types'

// Authentic Full-Color Company Brand Logos
function AppleLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} text-black`} xmlns="http://www.w3.org/2000/svg">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.84c.64-.78 1.08-1.87.96-2.96-.93.04-2.06.62-2.73 1.4-.59.68-1.11 1.77-.97 2.83 1.04.08 2.1-.49 2.74-1.27z" />
    </svg>
  )
}

function SpotifyLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="12" fill="#1DB954" />
      <path
        d="M17.5 16.2c-.2.3-.5.4-.8.2-2.3-1.4-5.2-1.7-8.6-.9-.3.1-.7-.1-.8-.4s.1-.7.4-.8c3.8-.9 7 .5 9.6 2.1.3.2.4.5.2.8zm1.2-2.6c-.2.4-.7.5-1.1.2-2.6-1.6-6.6-2.1-9.7-1.1-.4.1-.9-.1-1-.5s.1-.9.5-1c3.5-1.1 7.9-.5 10.9 1.3.4.3.5.7.4 1.1zm.1-2.8C15.7 8.9 10.5 8.7 7.5 9.6c-.5.2-1-.1-1.2-.6-.2-.5.1-1 .6-1.2 3.5-1.1 9.2-.8 12.8 1.3.5.3.6.9.3 1.4-.3.4-.9.6-1.2.3z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

function AdobeLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M13.96 2H24v20H13.96l4.29-12.01L13.96 2z" fill="#FA0F00" />
      <path d="M0 2h10.04L5.75 13.99 0 2z" fill="#FA0F00" />
      <path d="M10.74 15.14l2.42 6.86h-4.84l2.42-6.86z" fill="#FA0F00" />
    </svg>
  )
}

function GoogleLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
        fill="#EA4335"
      />
    </svg>
  )
}

function MicrosoftLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M1 1h10v10H1z" fill="#F25022" />
      <path d="M13 1h10v10H13z" fill="#7FBA00" />
      <path d="M1 13h10v10H1z" fill="#00A4EF" />
      <path d="M13 13h10v10H13z" fill="#FFB900" />
    </svg>
  )
}

function AirtelLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="12" fill="#E40000" />
      <path
        d="M11.9 6.5C8.8 6.5 6.3 9 6.3 12.1c0 2.2 1.3 4.1 3.2 4.9.4.2.8.2 1.1-.1.3-.3.3-.7.1-1.1-.9-.9-1.4-2.1-1.4-3.5 0-2.8 2.3-5 5.1-5s5.1 2.2 5.1 5c0 1.3-.5 2.5-1.4 3.4-.3.3-.3.8 0 1.1.3.3.8.3 1.1 0 1.2-1.2 1.9-2.8 1.9-4.5 0-3.6-3-6.5-6.7-6.5z"
        fill="#FFFFFF"
      />
      <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
    </svg>
  )
}

function TCSLogo({ className = 'w-5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 20" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="20" rx="4" fill="#004C97" />
      <text
        x="50%"
        y="58%"
        dominantBaseline="middle"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="sans-serif"
        fontWeight="800"
        fontSize="9.5"
        letterSpacing="0.5"
      >
        TCS
      </text>
    </svg>
  )
}

function AmazonLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M13.84 14.86c-2.45 1.81-6.02 2.76-9.08 2.76-4.3 0-8.17-1.58-11.1-4.22-.24-.22-.03-.51.26-.35 3.16 1.83 7.04 2.93 11 2.93 2.72 0 5.81-.66 8.57-2.03.42-.21.75.29.35.91z"
        fill="#FF9900"
      />
      <path
        d="M14.92 13.68c-.31-.4-.69-1.43-.69-1.43-.09-.25.07-.37.28-.21 1.12.85 2.95.61 3.85.34.22-.07.38.16.2.34-1.04 1.05-2.73 1.91-3.64.96z"
        fill="#FF9900"
      />
      <path
        d="M13.3 8.35c0 1.76-1.05 2.77-2.58 2.77-1.12 0-1.87-.69-1.87-1.78 0-1.41.97-2.28 2.53-2.28.69 0 1.37.16 1.92.35v.94zm2.14 4.36V7.47c0-2.3-1.63-3.61-4.26-3.61-2.43 0-4.04 1.25-4.32 2.97-.04.22.11.37.33.39l1.91.22c.2 0 .33-.14.37-.33.24-.95 1.01-1.57 2.07-1.57 1.25 0 2.02.65 2.02 1.74v.53c-.63-.22-1.51-.37-2.47-.37-2.6 0-4.47 1.34-4.47 3.59 0 2.16 1.63 3.39 3.59 3.39 1.55 0 2.73-.65 3.3-1.68l.2.39c.14.28.37.37.67.37h1.49c.28 0 .44-.2.37-.46l-.8-2.52z"
        fill="#000000"
      />
    </svg>
  )
}

function InfosysLogo({ className = 'w-5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 20" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="20" rx="4" fill="#007CC3" />
      <text
        x="50%"
        y="58%"
        dominantBaseline="middle"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="sans-serif"
        fontWeight="bold"
        fontSize="7.5"
        letterSpacing="0.3"
      >
        Infosys
      </text>
    </svg>
  )
}

function WhatsAppLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="12" fill="#25D366" />
      <path
        d="M17.5 14.3c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.7.9-.1.2-.3.2-.5.1-.2-.1-.9-.3-1.8-1.1-.7-.6-1.1-1.3-1.3-1.5-.1-.2 0-.4.1-.5.1-.1.2-.3.3-.4.1-.1.1-.2.2-.3.1-.1 0-.3 0-.4s-.5-1.2-.7-1.6c-.2-.4-.4-.4-.5-.4h-.4c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2 0 1.1.8 2.3 1 2.4.1.2 1.6 2.5 3.9 3.5.5.2 1 .4 1.3.5.6.2 1.1.2 1.5.1.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1-.1 0-.3-.1-.5-.2z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

export interface AcademicProgramRecruitersSectionProps {
  data: ProgramRecruitersData
  className?: string
}

function getRecruiterIcon(name: string) {
  const normalized = name.toLowerCase().trim()
  if (normalized.includes('apple')) {
    return <AppleLogo className="w-4 h-4 shrink-0" />
  }
  if (normalized.includes('spotify')) {
    return <SpotifyLogo className="w-4 h-4 shrink-0" />
  }
  if (normalized.includes('adobe')) {
    return <AdobeLogo className="w-4 h-4 shrink-0" />
  }
  if (normalized.includes('google')) {
    return <GoogleLogo className="w-4 h-4 shrink-0" />
  }
  if (normalized.includes('microsoft')) {
    return <MicrosoftLogo className="w-4 h-4 shrink-0" />
  }
  if (normalized.includes('airtel')) {
    return <AirtelLogo className="w-4 h-4 shrink-0" />
  }
  if (normalized.includes('tcs') || normalized.includes('tata')) {
    return <TCSLogo className="w-5 h-3.5 shrink-0" />
  }
  if (normalized.includes('amazon')) {
    return <AmazonLogo className="w-4 h-4 shrink-0" />
  }
  if (normalized.includes('infosys')) {
    return <InfosysLogo className="w-5 h-3.5 shrink-0" />
  }
  if (normalized.includes('whatsapp')) {
    return <WhatsAppLogo className="w-4 h-4 shrink-0" />
  }
  return <FiBriefcase className="w-4 h-4 text-primary shrink-0" />
}

export default function AcademicProgramRecruitersSection({
  data,
  className = '',
}: AcademicProgramRecruitersSectionProps) {
  const {
    title = 'Recruiters',
    description = 'Top companies and global brands that hire our graduates.',
    recruiters = [],
  } = data || {}

  return (
    <section id="recruiters" className={`w-full bg-primary py-12 sm:py-15 lg:py-20 text-white ${className}`}>
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8 text-center lg:text-left">
          {/* Title & Subtitle */}
          <div className="shrink-0 max-w-md mx-auto lg:mx-0">
            <Animate
              as="h2"
              variant="fadeUp"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-1.5"
            >
              {title}
            </Animate>
            {description && (
              <Animate
                as="p"
                variant="fadeUp"
                delay={0.1}
                className="text-xs sm:text-[13px] text-white/80 leading-relaxed font-normal"
              >
                {description}
              </Animate>
            )}
          </div>

          {/* Brand Pills with Official Company Logos */}
          <div className="flex flex-wrap justify-center lg:justify-start items-center gap-2 sm:gap-3 max-w-2xl">
            {recruiters.map((recruiter: RecruiterItem, index: number) => (
              <Animate
                key={recruiter.id || recruiter.name || index}
                variant="fadeUp"
                delay={0.1 + index * 0.05}
                className="bg-white text-dark font-semibold text-xs sm:text-[13px] rounded-[10px] px-3.5 sm:px-5 py-2 sm:py-2.5 flex items-center gap-2 sm:gap-2.5 shadow-md hover:scale-105 transition-all duration-300 cursor-default select-none"
              >
                {recruiter.logo ? (
                  <span className="relative w-4 h-4 flex items-center justify-center shrink-0">
                    <OptimizedImage
                      src={recruiter.logo}
                      alt={recruiter.name}
                      width={18}
                      height={18}
                      className="object-contain"
                    />
                  </span>
                ) : (
                  getRecruiterIcon(recruiter.name)
                )}
                <span>{recruiter.name}</span>
              </Animate>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

