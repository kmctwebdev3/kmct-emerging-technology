'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate, Stagger } from '@/components/animations'
import { FiCheckCircle, FiClock, FiFileText } from 'react-icons/fi'
import type { IqacAuditFrameworkData } from '@/template/iqac/types'

export interface IqacAuditFrameworkSectionProps {
  data?: IqacAuditFrameworkData
  className?: string
  id?: string
  bgClassName?: string
  cardVariant?: 'white' | 'glass'
}

export default function IqacAuditFrameworkSection({
  data,
  className = '',
  id = 'audit-framework',
  bgClassName = 'bg-primary',
  cardVariant = 'white',
}: IqacAuditFrameworkSectionProps) {
  if (!data) return null

  const {
    eyebrow = 'QUALITY ASSURANCE',
    title = 'Audit Framework & Cycles',
    description,
    cards = [],
  } = data

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, '').trim() : ''
  const isDarkBg = bgClassName.includes('primary') || bgClassName.includes('dark')

  return (
    <section id={id} className={`w-full ${bgClassName} py-16 sm:py-20 md:py-24 relative overflow-hidden ${className}`}>
      {/* Decorative background glow / accents */}
      {isDarkBg && (
        <>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/[0.03] rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full blur-2xl pointer-events-none" />
        </>
      )}

      <Container>
        {/* Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          {cleanEyebrow && (
            <Animate as="div" variant="fadeUp" className="flex items-center gap-2.5 mb-2.5">
              <span className={`w-6 sm:w-8 h-px ${isDarkBg ? 'bg-white/40' : 'bg-primary/40'}`} />
              <span
                className={`text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] ${isDarkBg ? 'text-white/80' : 'text-primary'
                  }`}
              >
                {cleanEyebrow}
              </span>
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.08}
            className={`text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold tracking-tight leading-tight mb-3.5 ${isDarkBg ? 'text-white' : 'text-dark'
              }`}
          >
            {title}
          </Animate>

          {description && (
            <Animate
              as="p"
              variant="fadeUp"
              delay={0.12}
              className={`text-xs sm:text-sm md:text-base leading-relaxed ${isDarkBg ? 'text-white/85' : 'text-muted'
                }`}
            >
              {description}
            </Animate>
          )}
        </div>

        {/* 2x2 Grid of Audit Cards */}
        <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {cards.map((card, idx) => {
            const isWhite = cardVariant === 'white'

            return (
              <Animate
                as="div"
                key={card.id || idx}
                variant="fadeUp"
                delay={0.1 + idx * 0.08}
                className={`rounded-2xl transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${isWhite
                  ? 'bg-white text-dark p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-xl hover:-translate-y-1'
                  : 'bg-white/[0.08] hover:bg-white/[0.12] border border-white/20 p-6 sm:p-8 text-white backdrop-blur-xs'
                  }`}
              >
                {/* Top maroon header bar accent */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-primary" />

                <div>
                  {/* Card Title & Frequency Badge */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${isWhite ? 'bg-primary/10 text-primary' : 'bg-white/20 text-white'
                          }`}
                      >
                        <FiFileText className="w-4 h-4 stroke-[2]" />
                      </div>
                      <h3
                        className={`text-lg sm:text-xl font-bold tracking-tight ${isWhite ? 'text-dark' : 'text-white'
                          }`}
                      >
                        {card.title}
                      </h3>
                    </div>

                    {card.frequency && (
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide ${isWhite
                          ? 'bg-primary/10 text-primary'
                          : 'bg-white/20 text-white border border-white/30'
                          }`}
                      >
                        <FiClock className="w-3 h-3" />
                        <span>{card.frequency}</span>
                      </span>
                    )}
                  </div>

                  {card.subtitle && (
                    <p
                      className={`text-xs font-semibold uppercase tracking-wider mb-3 ${isWhite ? 'text-primary' : 'text-white/80'
                        }`}
                    >
                      {card.subtitle}
                    </p>
                  )}

                  {card.description && (
                    <p
                      className={`text-xs sm:text-sm leading-relaxed mb-5 ${isWhite ? 'text-gray-600' : 'text-white/85'
                        }`}
                    >
                      {card.description}
                    </p>
                  )}

                  {/* Bullet points */}
                  {card.points && card.points.length > 0 && (
                    <ul className="space-y-2.5 pt-3 border-t border-gray-100/80">
                      {card.points.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-[13px]">
                          <FiCheckCircle
                            className={`w-4 h-4 shrink-0 mt-0.5 ${isWhite ? 'text-primary' : 'text-white'
                              }`}
                          />
                          <span className={isWhite ? 'text-gray-700' : 'text-white/90'}>
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Animate>
            )
          })}
        </Stagger>
      </Container>
    </section>
  )
}

