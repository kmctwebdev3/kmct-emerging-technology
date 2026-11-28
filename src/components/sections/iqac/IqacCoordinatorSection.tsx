'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { OptimizedImage } from '@/components/ui/image'
import { Animate } from '@/components/animations'
import type { IqacCoordinatorData } from '@/template/iqac/types'

export interface IqacCoordinatorSectionProps {
  data?: IqacCoordinatorData
  className?: string
  id?: string
}

export default function IqacCoordinatorSection({
  data,
  className = '',
  id = 'coordinator',
}: IqacCoordinatorSectionProps) {
  if (!data) return null

  const {
    eyebrow = 'LEADERSHIP',
    title = 'IQAC Coordinator',
    name,
    designation,
    role = 'IQAC COORDINATOR',
    message,
    image,
    imageAlt,
  } = data

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, '').trim() : ''

  return (
    <section id={id} className={`w-full bg-white py-14 sm:py-18 md:py-22 ${className}`}>
      <Container>
        {/* Section Header */}
        <div className="mb-8 sm:mb-12">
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
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-dark tracking-tight leading-tight"
          >
            {title}
          </Animate>
        </div>

        {/* Coordinator Card */}
        <Animate
          as="div"
          variant="fadeUp"
          delay={0.15}
          className="relative w-full rounded-2xl sm:rounded-3xl border border-gray-200/80 bg-gradient-to-br from-white via-white to-gray-50/50 p-6 sm:p-8 md:p-10 lg:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.04)] border-l-4 border-l-primary overflow-hidden"
        >
          {/* Subtle Decorative Quote Icon */}
          <div className="absolute top-6 right-6 sm:top-8 sm:right-8 text-primary/10 pointer-events-none select-none">
            <svg className="w-14 h-14 sm:w-20 sm:h-20 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Coordinator Avatar and Identity */}
            <div className="lg:col-span-4 xl:col-span-3 flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-full sm:rounded-2xl overflow-hidden border-2 border-primary/20 shadow-md bg-gray-100 mb-4 shrink-0">
                {image ? (
                  <OptimizedImage
                    src={image}
                    alt={imageAlt || name || 'IQAC Coordinator'}
                    fill
                    sizes="(max-width: 640px) 128px, 176px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-primary/40 bg-primary/5 text-3xl font-bold font-serif">
                    {name ? name.charAt(0) : 'Q'}
                  </div>
                )}
              </div>

              {role && (
                <span className="inline-block px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-bold tracking-wider uppercase bg-primary/10 text-primary mb-2">
                  {role}
                </span>
              )}

              {name && (
                <h3 className="text-lg sm:text-xl font-bold text-dark tracking-tight">
                  {name}
                </h3>
              )}

              {designation && (
                <p className="text-xs sm:text-[13px] text-muted font-normal mt-1 leading-snug">
                  {designation}
                </p>
              )}
            </div>

            {/* Right: Official Message */}
            <div className="lg:col-span-8 xl:col-span-9 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-gray-100 pt-6 lg:pt-0 lg:pl-10">
              <span className="text-xs font-semibold tracking-wider uppercase text-primary mb-3">
                MESSAGE FROM THE COORDINATOR
              </span>

              {message && (
                <p className="text-sm sm:text-[15px] md:text-base text-gray-700 leading-relaxed font-normal italic">
                  &ldquo;{message}&rdquo;
                </p>
              )}
            </div>
          </div>
        </Animate>
      </Container>
    </section>
  )
}

