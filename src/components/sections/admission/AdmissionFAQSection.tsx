'use client'

import React, { useState } from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import { FiPlus, FiMinus } from 'react-icons/fi'
import type { AdmissionFAQData } from '@/template/admission/types'

export interface AdmissionFAQSectionProps {
  data: AdmissionFAQData
  className?: string
}

export default function AdmissionFAQSection({
  data,
  className = '',
}: AdmissionFAQSectionProps) {
  const { eyebrow, title = "FAQ's", subtitle, items = [] } = data || {}

  const [openIdx, setOpenIdx] = useState<number | null>(0)

  const toggleItem = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx)
  }

  return (
    <section id="faqs" className={`w-full bg-white py-16 sm:py-20 md:py-28 ${className}`}>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Eyebrow + Huge Heading + Helper text */}
          <div className="lg:col-span-4 flex flex-col items-start text-left lg:sticky lg:top-28">
            {eyebrow && (
              <Animate as="div" variant="fadeUp" className="mb-2.5">
                <span className="text-xs sm:text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                  {eyebrow}
                </span>
              </Animate>
            )}

            <Animate
              as="h2"
              variant="fadeUp"
              delay={0.08}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-dark mb-4 leading-none"
            >
              {title}
            </Animate>


          </div>

          {/* Right Column: Interactive Accordion Stack */}
          <div className="lg:col-span-8 flex flex-col divide-y divide-gray-100 border-y border-gray-100">
            {items.map((item, idx) => {
              const isOpen = openIdx === idx
              return (
                <div key={idx} className="py-5 sm:py-6 transition-colors">
                  <button
                    type="button"
                    onClick={() => toggleItem(idx)}
                    className="w-full flex items-center justify-between text-left gap-4 group cursor-pointer focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span
                      className={`text-sm sm:text-base font-bold tracking-tight transition-colors break-words ${isOpen ? 'text-dark' : 'text-primary group-hover:text-dark'
                        }`}
                    >
                      {item.question}
                    </span>

                    <span
                      className={`h-7 w-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-gray-500 group-hover:bg-primary-light group-hover:text-primary'
                        }`}
                    >
                      {isOpen ? (
                        <FiMinus className="h-3.5 w-3.5" />
                      ) : (
                        <FiPlus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  {/* Accordion Expandable Answer */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out overflow-hidden ${isOpen
                      ? 'grid-rows-[1fr] opacity-100 mt-3 sm:mt-4'
                      : 'grid-rows-[0fr] opacity-0 mt-0'
                      }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-xs sm:text-[13.5px] leading-relaxed text-muted font-normal max-w-2xl break-words whitespace-pre-line">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
