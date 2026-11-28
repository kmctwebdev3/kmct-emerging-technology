'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate, Stagger } from '@/components/animations'
import {
  FiBookOpen,
  FiAward,
  FiTarget,
  FiUsers,
  FiGlobe,
  FiBarChart2,
  FiBriefcase,
  FiFileText,
  FiCheckCircle,
} from 'react-icons/fi'
import type { IqacInitiativesData } from '@/template/iqac/types'

export interface IqacInitiativesSectionProps {
  data?: IqacInitiativesData
  className?: string
  id?: string
}

// Map icon strings to icon components safely
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FiBookOpen,
  FiAward,
  FiTarget,
  FiUsers,
  FiGlobe,
  FiBarChart2,
  FiBriefcase,
  FiFileText,
  FiCheckCircle,
}

export default function IqacInitiativesSection({
  data,
  className = '',
  id = 'initiatives',
}: IqacInitiativesSectionProps) {
  if (!data) return null

  const {
    eyebrow = 'INITIATIVES',
    title = 'Faculty Engagement & Quality Initiatives',
    description,
    initiatives = [],
  } = data

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, '').trim() : ''

  return (
    <section id={id} className={`w-full bg-secondary/40 py-16 sm:py-20 md:py-24 border-t border-gray-100 ${className}`}>
      <Container>
        {/* Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          {cleanEyebrow && (
            <Animate as="div" variant="fadeUp" className="flex items-center gap-2.5 mb-2.5">
              <span className="w-6 sm:w-8 h-px bg-primary/40" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                {cleanEyebrow}
              </span>
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.08}
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-dark tracking-tight leading-tight mb-3"
          >
            {title}
          </Animate>

          {description && (
            <Animate
              as="p"
              variant="fadeUp"
              delay={0.12}
              className="text-xs sm:text-sm md:text-base text-muted leading-relaxed"
            >
              {description}
            </Animate>
          )}
        </div>

        {/* 8-Card Grid (4 cols on lg, 2 cols on sm, 1 col on mobile) */}
        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {initiatives.map((item, idx) => {
            const IconComponent = (item.icon && iconMap[item.icon]) || FiCheckCircle

            return (
              <Animate
                as="div"
                key={item.id || idx}
                variant="fadeUp"
                delay={0.06 + idx * 0.04}
                className="bg-white rounded-2xl border border-gray-200/80 p-5 sm:p-6 shadow-xs flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:border-primary/40 hover:-translate-y-1 group"
              >
                <div>
                  {/* Icon Circle */}
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-primary/8 text-primary flex items-center justify-center mb-4 transition-colors group-hover:bg-primary group-hover:text-white">
                    <IconComponent className="w-5 h-5 stroke-[2]" />
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-dark tracking-tight mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Animate>
            )
          })}
        </Stagger>
      </Container>
    </section>
  )
}

