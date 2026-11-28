'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import type { IqacAboutData } from '@/template/iqac/types'

export interface IqacAboutSectionProps {
  data?: IqacAboutData
  className?: string
  id?: string
}

export default function IqacAboutSection({
  data,
  className = '',
  id = 'about',
}: IqacAboutSectionProps) {
  if (!data) return null

  const { eyebrow = 'OVERVIEW', title = 'About the IQAC', paragraphs = [], quote } = data

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, '').trim() : ''

  return (
    <section id={id} className={`w-full bg-white py-14 sm:py-18 md:py-22 ${className}`}>
      <Container>
        <div className="max-w-4xl mx-auto">
          {/* Eyebrow and Title */}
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
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-dark tracking-tight leading-tight mb-6 sm:mb-8"
          >
            {title}
          </Animate>

          {/* Narrative Paragraphs */}
          <div className="space-y-4 sm:space-y-5 text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
            {paragraphs.map((para, idx) => (
              <Animate as="p" key={idx} variant="fadeUp" delay={0.12 + idx * 0.05}>
                {para}
              </Animate>
            ))}
          </div>

          {/* Featured Quote Callout Box */}
          {quote && quote.text && (
            <Animate
              as="div"
              variant="fadeUp"
              delay={0.25}
              className="mt-8 sm:mt-12 p-6 sm:p-8 md:p-10 rounded-2xl bg-white border-l-4 border-l-primary border border-primary/10 shadow-xs relative"
            >
              <div className="flex items-start gap-4">
                <span className="text-4xl sm:text-5xl font-serif text-primary/40 leading-none select-none">
                  &ldquo;
                </span>
                <div className="flex-1">
                  <p className="text-base sm:text-lg md:text-xl font-medium text-dark italic leading-relaxed">
                    {quote.text.replace(/^["“]|["”]$/g, '')}
                  </p>

                  {(quote.author || quote.role) && (
                    <div className="mt-4 pt-3 border-t border-primary/10 flex items-center gap-2">
                      <span className="w-5 h-px bg-primary" />
                      <span className="text-xs sm:text-[13px] font-semibold text-primary">
                        {quote.author}
                      </span>
                      {quote.role && (
                        <span className="text-xs text-muted">
                          — {quote.role}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </Animate>
          )}
        </div>
      </Container>
    </section>
  )
}

