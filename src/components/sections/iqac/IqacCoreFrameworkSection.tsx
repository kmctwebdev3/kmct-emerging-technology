'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate, Stagger } from '@/components/animations'
import Link from 'next/link'
import { FiArrowUpRight, FiLayers } from 'react-icons/fi'
import type { IqacCoreFrameworkData } from '@/template/iqac/types'

export interface IqacCoreFrameworkSectionProps {
  data?: IqacCoreFrameworkData
  className?: string
  id?: string
}

export default function IqacCoreFrameworkSection({
  data,
  className = '',
  id = 'core-framework',
}: IqacCoreFrameworkSectionProps) {
  if (!data) return null

  const {
    eyebrow = 'CONTINUOUS IMPROVEMENT',
    title = 'IQAC Core Framework',
    description,
    items = [],
  } = data

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, '').trim() : ''

  return (
    <section id={id} className={`w-full bg-white py-14 sm:py-18 md:py-22 ${className}`}>
      <Container>
        {/* Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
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
              className="text-xs sm:text-sm md:text-[15px] text-muted leading-relaxed"
            >
              {description}
            </Animate>
          )}
        </div>

        {/* Framework Cards */}
        <Stagger className="space-y-6 sm:space-y-8">
          {items.map((item, idx) => (
            <Animate
              as="div"
              key={item.id || idx}
              variant="fadeUp"
              delay={0.1 + idx * 0.1}
              className="rounded-2xl border border-gray-200/90 bg-white shadow-xs overflow-hidden transition-all duration-300 hover:shadow-md"
            >
              {/* Card Header Bar */}
              <div className="bg-primary text-white py-4 px-6 sm:px-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm sm:text-base font-bold text-white/80">
                    {item.number}
                  </span>
                  <h3 className="text-sm sm:text-base md:text-lg font-bold tracking-tight">
                    {item.title}
                  </h3>
                </div>

                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white/90">
                  <FiLayers className="w-4 h-4" />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8 lg:col-span-9 space-y-4">
                  {item.objective && (
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-primary block mb-1">
                        Core Objective
                      </span>
                      <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                        {item.objective}
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {item.scope && (
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-muted block mb-0.5">
                          Institutional Scope
                        </span>
                        <p className="text-xs text-gray-600">
                          {item.scope}
                        </p>
                      </div>
                    )}

                    {item.reviewFrequency && (
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-muted block mb-0.5">
                          Review Frequency
                        </span>
                        <p className="text-xs text-gray-600">
                          {item.reviewFrequency}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Action Link */}
                {item.linkText && item.linkHref && (
                  <div className="md:col-span-4 lg:col-span-3 flex justify-start md:justify-end">
                    <Link
                      href={item.linkHref}
                      className="inline-flex items-center gap-2 rounded-xl bg-primary/5 hover:bg-primary/10 border border-primary/20 text-primary px-4 sm:px-5 py-2.5 text-xs font-semibold transition-all hover:scale-105 active:scale-95 group"
                    >
                      <span>{item.linkText}</span>
                      <FiArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                )}
              </div>
            </Animate>
          ))}
        </Stagger>
      </Container>
    </section>
  )
}

