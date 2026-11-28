'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate, Stagger, AnimatedCounter } from '@/components/animations'
import type { IqacStatsData } from '@/template/iqac/types'

export interface IqacStatsSectionProps {
  stats?: IqacStatsData
  className?: string
  id?: string
}

export default function IqacStatsSection({
  stats,
  className = '',
  id = 'stats',
}: IqacStatsSectionProps) {
  if (!stats || stats.length === 0) return null

  return (
    <section id={id} className={`w-full bg-secondary/40 py-10 sm:py-14 border-y border-gray-100 ${className}`}>
      <Container>
        <Stagger className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 md:gap-6">
          {stats.map((stat, index) => (
            <Animate
              as="div"
              key={stat.id || index}
              variant="fadeUp"
              delay={index * 0.08}
              className="bg-white rounded-xl sm:rounded-2xl border border-primary/20 p-5 sm:p-6 text-center shadow-xs flex flex-col items-center justify-center transition-all duration-300 hover:shadow-md hover:border-primary hover:-translate-y-0.5 group"
            >
              <span className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-primary tracking-tight transition-transform duration-300 group-hover:scale-105">
                <AnimatedCounter value={stat.value} />
              </span>
              <span className="mt-2.5 sm:mt-3 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-muted group-hover:text-dark transition-colors line-clamp-2">
                {stat.label}
              </span>
            </Animate>
          ))}
        </Stagger>
      </Container>
    </section>
  )
}

