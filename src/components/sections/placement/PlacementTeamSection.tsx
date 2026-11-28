'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import { OptimizedImage } from '@/components/ui/image'
import type { PlacementTeamData, PlacementTeamMember } from '@/template/placement/types'

export interface PlacementTeamSectionProps {
  data: PlacementTeamData
  className?: string
}

export default function PlacementTeamSection({
  data,
  className = '',
}: PlacementTeamSectionProps) {
  const {
    eyebrow = '-Faculty In-Charge-',
    title = 'Guide , Mentor , Inspire.',
    description,
    members = [],
  } = data || {}

  return (
    <section className={`w-full bg-white py-16 sm:py-20 md:py-24 ${className}`}>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-18 items-center">
          {/* Left Column: Heading, Divider, and Narrative */}
          <div className="lg:col-span-5 flex flex-col items-start">
            {eyebrow && (
              <Animate as="div" variant="fadeUp" className="mb-3">
                <span className="text-xs sm:text-[13px] font-medium text-gray-500 tracking-wide">
                  {eyebrow}
                </span>
              </Animate>
            )}

            <Animate
              as="h2"
              variant="fadeUp"
              delay={0.1}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold text-primary tracking-tight leading-[1.2]"
            >
              {title}
            </Animate>

            {/* Horizontal Line below title */}
            <Animate as="div" variant="fadeUp" delay={0.15} className="w-full max-w-sm my-5 sm:my-6">
              <div className="w-full h-[1.5px] bg-gradient-to-r from-transparent via-primary-dark/50 to-transparent" />
            </Animate>

            {description && (
              <Animate
                as="p"
                variant="fadeUp"
                delay={0.2}
                className="text-xs sm:text-[13px] md:text-[13.5px] text-muted leading-relaxed font-normal max-w-md"
              >
                {description}
              </Animate>
            )}
          </div>

          {/* Right Column: 2 Faculty Member Cards with Top-Right Maroon Accent */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-9 lg:gap-10 pt-4 pr-3 sm:pr-4">
            {members.map((member: PlacementTeamMember, index: number) => (
              <Animate
                key={member.id || member.name || index}
                variant="fadeUp"
                delay={0.15 * (index + 1)}
                className="flex flex-col group max-w-[320px] sm:max-w-none mx-auto sm:mx-0 w-full"
              >
                {/* Photo Frame with Top-Right Maroon Accent Tab */}
                <div className="relative mb-5 sm:mb-6">
                  {/* Maroon accent tab strictly behind top-right corner */}
                  <div
                    className="absolute -top-3 sm:-top-3.5 -right-3 sm:-right-3.5 w-[42%] h-[40%] bg-primary/70 rounded-[20px] sm:rounded-[22px] z-0"
                    aria-hidden="true"
                  />

                  {/* Photo container */}
                  <div className="relative rounded-[20px] sm:rounded-[22px] overflow-hidden aspect-[4/4.35] bg-gray-100 z-10 shadow-sm border border-gray-100/60">
                    <OptimizedImage
                      src={member.image || '/assets/placement/dr-afeefa.jpg'}
                      alt={member.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Member Details */}
                <div className="flex flex-col">
                  <h3 className="text-lg sm:text-[19px] font-bold text-dark tracking-tight leading-snug">
                    {member.name}
                  </h3>

                  <p className="text-[13px] text-dark mt-1 font-normal">
                    {member.role}
                  </p>

                  {/* Thin horizontal separator line matching mockup */}
                  <div className="w-full h-[1px] bg-[#E9DFE4] mt-4 mb-3.5" />

                  {/* Email */}
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="text-[12.5px] text-muted font-normal hover:text-primary transition-colors truncate"
                    >
                      {member.email}
                    </a>
                  )}
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
