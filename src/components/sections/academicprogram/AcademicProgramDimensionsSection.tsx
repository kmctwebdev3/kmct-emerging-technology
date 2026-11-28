'use client'

import React, { useState, useRef } from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import { motion, AnimatePresence } from 'motion/react'
import { FiCode, FiCpu, FiDatabase, FiLayers } from 'react-icons/fi'
import type { KeyLearningDimensionsData, LearningDimensionItem } from '@/template/academicprogram/types'

export interface AcademicProgramDimensionsSectionProps {
  data: KeyLearningDimensionsData
  className?: string
}

function getDimensionIcon(iconName?: string) {
  switch (iconName?.toLowerCase()) {
    case 'code':
      return <FiCode className="w-5 h-5 text-primary" />
    case 'cpu':
      return <FiCpu className="w-5 h-5 text-primary" />
    case 'database':
      return <FiDatabase className="w-5 h-5 text-primary" />
    default:
      return <FiLayers className="w-5 h-5 text-primary" />
  }
}

export default function AcademicProgramDimensionsSection({
  data,
  className = '',
}: AcademicProgramDimensionsSectionProps) {
  const {
    eyebrow = '— CORE CURRICULAR FOCUS',
    title = 'Key learning dimensions',
    description = 'A specialized training experience, from core technology principles to emerging frontiers.',
    dimensions = [],
  } = data || {}

  const [activeMobileIdx, setActiveMobileIdx] = useState(0)
  const touchStartXRef = useRef(0)

  const formattedEyebrow = eyebrow
    ? eyebrow.startsWith('—') || eyebrow.startsWith('-')
      ? eyebrow
      : `— ${eyebrow}`
    : ''

  const currentMobileDim = dimensions[activeMobileIdx] || dimensions[0]

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!dimensions.length) return
    const deltaX = touchStartXRef.current - e.changedTouches[0].clientX
    if (deltaX > 40 && activeMobileIdx < dimensions.length - 1) {
      setActiveMobileIdx((prev) => prev + 1)
    } else if (deltaX < -40 && activeMobileIdx > 0) {
      setActiveMobileIdx((prev) => prev - 1)
    }
  }

  return (
    <section
      id="dimensions"
      className={`w-full bg-primary py-16 sm:py-20 md:py-24 text-white relative overflow-hidden ${className}`}
    >
      {/* Subtle background ambient overlay */}
      <div className="absolute inset-0 bg-radial-gradient from-white/[0.04] to-transparent pointer-events-none" />

      <Container>
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14">
          <div>
            {formattedEyebrow && (
              <Animate as="div" variant="fadeUp" className="mb-2 sm:mb-2.5">
                <span className="text-xs font-semibold text-white/70 uppercase tracking-wider">
                  {formattedEyebrow}
                </span>
              </Animate>
            )}
            <Animate
              as="h2"
              variant="fadeUp"
              delay={0.1}
              className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white capitalize"
            >
              {title}
            </Animate>
          </div>

          {description && (
            <Animate
              as="p"
              variant="fadeUp"
              delay={0.15}
              className="text-xs sm:text-sm text-white/75 max-w-sm lg:text-right font-normal leading-relaxed mt-2 lg:mt-0 break-words [overflow-wrap:anywhere]"
            >
              {description}
            </Animate>
          )}
        </div>

        {/* Desktop 3-Card Grid (UNCHANGED on md+) */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {dimensions.map((dim: LearningDimensionItem, index: number) => (
            <Animate
              key={dim.id || dim.number || index}
              variant="fadeUp"
              delay={0.1 + index * 0.1}
              className="bg-white rounded-[18px] p-6 sm:p-7 shadow-xl border border-white/10 flex flex-col justify-between text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl group"
            >
              {/* Card Top Row: Icon & Number */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-secondary/40 flex items-center justify-center transition-colors group-hover:bg-primary/5">
                    {getDimensionIcon(dim.icon)}
                  </div>
                  <span className="text-sm font-bold text-primary/40 transition-colors">
                    {dim.number}
                  </span>
                </div>

                {/* Card Title */}
                <h3 className="text-lg sm:text-xl font-bold text-dark mb-2.5 tracking-tight group-hover:text-primary transition-colors">
                  {dim.title}
                </h3>

                {/* Card Description */}
                <p className="text-xs sm:text-[13px] text-muted leading-relaxed mb-6 font-normal">
                  {dim.description}
                </p>
              </div>

              {/* Bottom Tags */}
              <div className="border-t border-gray-100 pt-4 mt-auto">
                <div className="flex items-center flex-wrap gap-2 text-[10px] sm:text-[11px] font-semibold text-primary uppercase tracking-wider">
                  {dim.tags?.map((tag, tagIdx) => (
                    <React.Fragment key={tagIdx}>
                      <span>{tag}</span>
                      {tagIdx < dim.tags.length - 1 && (
                        <span className="text-primary font-bold">•</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </Animate>
          ))}
        </div>

        {/* Mobile View Slider with Circle Dots (Matching Mobile Mockup) */}
        <div
          className="block md:hidden select-none"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {currentMobileDim && (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMobileIdx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.28 }}
                className="bg-white rounded-[20px] p-6 shadow-xl text-left"
              >
                {/* Top Row: Icon & Number */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-secondary/40 flex items-center justify-center">
                    {getDimensionIcon(currentMobileDim.icon)}
                  </div>
                  <span className="text-xs font-mono font-bold text-muted/60">
                    {currentMobileDim.number}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-dark mb-2 tracking-tight">
                  {currentMobileDim.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-muted leading-relaxed mb-6 font-normal break-words [overflow-wrap:anywhere] max-w-full">
                  {currentMobileDim.description}
                </p>

                {/* Mobile Pill Tags */}
                <div className="flex items-center flex-wrap gap-2 pt-2 border-t border-gray-100">
                  {currentMobileDim.tags?.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="border border-gray-200/90 rounded-full px-3 py-1 text-[11px] font-medium text-dark/75 bg-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          )}

          {/* Centered Circle Indicators below card */}
          {dimensions.length > 1 && (
            <div className="flex justify-center items-center gap-3 mt-6">
              {dimensions.map((_, idx) => {
                const isActive = activeMobileIdx === idx
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveMobileIdx(idx)}
                    aria-label={`Go to dimension ${idx + 1}`}
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-white shadow-sm'
                        : 'border border-white/40 hover:border-white'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full transition-colors ${
                        isActive ? 'bg-primary' : 'bg-transparent'
                      }`}
                    />
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
