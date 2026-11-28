'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { OptimizedImage } from '@/components/ui/image'
import { Animate } from '@/components/animations'
import type { StaticImageData } from 'next/image'

export interface NssOfficerItem {
  id?: string
  name: string
  role: string
  department?: string
  image?: string | StaticImageData | null
  imageAlt?: string
}

export interface NssProgrammeOfficersData {
  eyebrow?: string
  title: string
  subtitle?: string
  description?: string
  officers: NssOfficerItem[]
}

export interface NssProgrammeOfficersSectionProps {
  data?: NssProgrammeOfficersData
  className?: string
  id?: string
}

export default function NssProgrammeOfficersSection({
  data,
  className = '',
  id = 'programme-officers',
}: NssProgrammeOfficersSectionProps) {
  const {
    eyebrow = 'PROGRAMME OFFICER',
    title = 'Programme Officer',
    subtitle = 'Programme Officer, NSS Unit 710',
    description = 'Mr. Athul A. R. leads NSS Unit 710 at KMCT IETM as Programme Officer and Unit Coordinator, guiding student volunteers in their service activities. (Add a short professional introduction when confirmed.)',
    officers = [],
  } = data || {}

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, '').trim() : ''

  return (
    <section id={id} className={`w-full bg-secondary/40 py-16 sm:py-20 md:py-24 ${className}`}>
      <Container>
        {/* 3-Column Layout: Card 1 | Card 2 | Text Block on Right */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9 lg:gap-10 items-center max-w-6xl mx-auto">
          {/* Officer Cards (Slots 1 & 2 on Desktop) */}
          {officers.map((officer, index) => {
            const imgSrc =
              typeof officer.image === 'string' && officer.image.trim().length > 0
                ? officer.image
                : (officer.image as any)?.url || `/assets/nss/nss-officer-${(index % 2) + 1}.jpg`

            const orderClass =
              index === 0
                ? 'order-2 lg:order-1'
                : 'order-3 lg:order-2'

            return (
              <Animate
                as="div"
                key={officer.id || index}
                variant="fadeUp"
                delay={index * 0.1}
                className={`flex flex-col group ${orderClass}`}
              >
                {/* Photo Frame with Clean Rounded Corners and Soft Shadow */}
                <div className="relative w-full aspect-square rounded-[1px] sm:rounded-[10px] overflow-hidden bg-white border border-gray-200/60 shadow-[0_4px_20px_rgba(0,0,0,0.06)] group-hover:shadow-xl transition-all duration-300">
                  <OptimizedImage
                    src={imgSrc}
                    alt={officer.imageAlt || officer.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Officer Name & Role */}
                <div className="pt-4 px-0.5">
                  <h3 className="font-bold text-[17px] sm:text-[18px] text-dark tracking-tight leading-snug group-hover:text-primary transition-colors">
                    {officer.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-primary mt-1">
                    {officer.role}
                  </p>
                </div>
              </Animate>
            )
          })}

          {/* Right Text Block (Slot 3 on Desktop, Header on Mobile/Tablet) */}
          <div className="order-1 md:col-span-2 lg:col-span-1 lg:order-3 flex flex-col justify-center pl-0 lg:pl-2">
            {cleanEyebrow && (
              <Animate
                as="p"
                variant="fadeUp"
                className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3"
              >
                {cleanEyebrow}
              </Animate>
            )}

            <Animate
              as="h2"
              variant="fadeUp"
              delay={0.08}
              className="text-2xl sm:text-3xl lg:text-[30px] font-bold text-dark tracking-tight leading-[1.14] mb-3.5"
            >
              {title}
            </Animate>

            {subtitle && (
              <Animate
                as="p"
                variant="fadeUp"
                delay={0.12}
                className="text-xs sm:text-[13px] font-medium text-muted mb-5 leading-normal"
              >
                {subtitle}
              </Animate>
            )}

            {description && (
              <Animate
                as="p"
                variant="fadeUp"
                delay={0.16}
                className="text-xs sm:text-[13px] text-muted leading-relaxed font-normal max-w-sm"
              >
                {description}
              </Animate>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}

