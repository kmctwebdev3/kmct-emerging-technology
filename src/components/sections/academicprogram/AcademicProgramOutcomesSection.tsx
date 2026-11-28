'use client'

import React, { useState } from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import { motion, AnimatePresence } from 'motion/react'
import { FiChevronRight, FiArrowRight } from 'react-icons/fi'
import type { ProgramOutcomesData, OutcomeItem } from '@/template/academicprogram/types'

export interface AcademicProgramOutcomesSectionProps {
  data: ProgramOutcomesData
  className?: string
}

type OutcomeTab = 'po' | 'peo' | 'pso'

export default function AcademicProgramOutcomesSection({
  data,
  className = '',
}: AcademicProgramOutcomesSectionProps) {
  const {
    eyebrow = '• ACCREDITED FRAMEWORK',
    title = 'Program Outcomes',
    highlightWord = '(POs)',
    description = 'Engineering Graduates will be equipped to apply comprehensive mathematical foundations, scientific inquiry, and modern multidisciplinary principles across high-impact professional engineering environments.',
    pos = [],
    psos = [],
    peos = [],
  } = data || {}

  const [activeTab, setActiveTab] = useState<OutcomeTab>('po')
  const [currentPage, setCurrentPage] = useState<number>(0)
  const [mobileExpanded, setMobileExpanded] = useState<boolean>(false)

  const [direction, setDirection] = useState<'down' | 'up'>('down')
  const lastWheelTimeRef = React.useRef<number>(0)
  const touchStartYRef = React.useRef<number>(0)

  const CARDS_PER_PAGE = 6

  // Tab order matching design: PO -> PEO -> PSO
  const tabOptions = [
    {
      key: 'po' as OutcomeTab,
      label: 'PO',
      title: 'Program Outcomes',
      highlight: '(POs)',
    },
    {
      key: 'peo' as OutcomeTab,
      label: 'PEO',
      title: 'Program Educational Objectives',
      highlight: '(PEOs)',
    },
    {
      key: 'pso' as OutcomeTab,
      label: 'PSO',
      title: 'Program Specific Outcomes',
      highlight: '(PSOs)',
    },
  ]

  const currentTabConfig =
    tabOptions.find((t) => t.key === activeTab) || tabOptions[0]

  const getActiveItems = (): OutcomeItem[] => {
    switch (activeTab) {
      case 'peo':
        return peos
      case 'pso':
        return psos
      case 'po':
      default:
        return pos
    }
  }

  const activeItems = getActiveItems()
  const totalPages = Math.max(1, Math.ceil(activeItems.length / CARDS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages - 1)

  const visibleItems = activeItems.slice(
    safePage * CARDS_PER_PAGE,
    (safePage + 1) * CARDS_PER_PAGE,
  )

  // Mobile items: display 3 by default, or all if expanded
  const mobileVisibleItems = mobileExpanded ? activeItems : activeItems.slice(0, 3)

  const goToPage = (newPage: number) => {
    const bounded = Math.max(0, Math.min(newPage, totalPages - 1))
    if (bounded === safePage) return
    setDirection(bounded > safePage ? 'down' : 'up')
    setCurrentPage(bounded)
  }

  // Handle mouse wheel scrolling over cards and indicators (Desktop)
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (totalPages <= 1) return

    const now = Date.now()
    if (now - lastWheelTimeRef.current < 420) return

    if (e.deltaY > 25 && safePage < totalPages - 1) {
      lastWheelTimeRef.current = now
      goToPage(safePage + 1)
    } else if (e.deltaY < -25 && safePage > 0) {
      lastWheelTimeRef.current = now
      goToPage(safePage - 1)
    }
  }

  // Handle touch swipe on mobile/tablet
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartYRef.current = e.touches[0].clientY
  }

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (totalPages <= 1) return
    const touchEndY = e.changedTouches[0].clientY
    const deltaY = touchStartYRef.current - touchEndY

    if (deltaY > 45 && safePage < totalPages - 1) {
      goToPage(safePage + 1)
    } else if (deltaY < -45 && safePage > 0) {
      goToPage(safePage - 1)
    }
  }

  // Ensure eyebrow has leading bullet if needed
  const formattedEyebrow = eyebrow
    ? eyebrow.startsWith('•') || eyebrow.startsWith('-') || eyebrow.startsWith('—')
      ? eyebrow
      : `• ${eyebrow}`
    : '• ACCREDITED FRAMEWORK'

  return (
    <section
      id="outcomes"
      className={`w-full bg-secondary/35 py-14 sm:py-20 md:py-24 ${className}`}
    >
      <Container>
        {/* Top Interactive Filter Tabs: PO ► | PEO > | PSO > */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="inline-flex items-center p-1.5 rounded-full bg-white border border-gray-200/70 shadow-sm gap-1">
            {tabOptions.map((tab) => {
              const isActive = activeTab === tab.key
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.key)
                    setCurrentPage(0)
                    setMobileExpanded(false)
                  }}
                  className={`relative px-4 sm:px-5 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all duration-300 group cursor-pointer ${isActive
                    ? 'text-white'
                    : 'text-dark/75 hover:text-primary'
                    }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="outcomeTabIndicator"
                      className="absolute inset-0 bg-primary rounded-full shadow-sm"
                      transition={{ type: 'spring', bounce: 0.18, duration: 0.5 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                  {isActive ? (
                    <span className="relative z-10 text-[9px] translate-y-[0.5px]">
                      ►
                    </span>
                  ) : (
                    <FiChevronRight className="relative z-10 w-3.5 h-3.5 text-gray-400 group-hover:text-primary transition-colors" />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          {formattedEyebrow && (
            <Animate as="div" variant="fadeUp" className="mb-2 sm:mb-2.5 max-w-full">
              <span className="text-[11px] font-semibold text-primary uppercase tracking-widest break-words [overflow-wrap:anywhere] max-w-full">
                {formattedEyebrow}
              </span>
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.1}
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-dark tracking-tight mb-2.5 sm:mb-3"
          >
            {activeTab === 'po' ? title : currentTabConfig.title}{' '}
            <span className="text-primary font-bold">
              {activeTab === 'po' ? highlightWord : currentTabConfig.highlight}
            </span>
          </Animate>

          {description && (
            <Animate
              as="p"
              variant="fadeUp"
              delay={0.15}
              className="text-xs sm:text-[13.5px] text-muted max-w-2xl mx-auto leading-relaxed font-normal"
            >
              {description}
            </Animate>
          )}
        </div>

        {/* Desktop View: Outcomes Grid with Scrollable Pages & Vertical Capsule Indicators (UNCHANGED on md+) */}
        <div
          onWheel={handleWheel}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="hidden md:flex relative items-center justify-between gap-4 sm:gap-6 select-none"
        >
          {/* Cards Grid with Direction-Aware Slide Animation */}
          <div className="flex-1">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`${activeTab}-page-${safePage}`}
                custom={direction}
                initial={{ opacity: 0, y: direction === 'down' ? 24 : -24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: direction === 'down' ? -24 : 24 }}
                transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {visibleItems.map((item, index) => (
                  <div
                    key={item.id || item.number || index}
                    className="bg-white rounded-[22px] p-7 sm:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.03)] border border-black/[0.03] hover:shadow-md transition-all duration-300 flex flex-col justify-between group min-h-[220px]"
                  >
                    {/* Card Top Row: Big Number & Clean Pill Badge */}
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-6">
                        <span className="text-2xl font-bold text-primary font-sans tracking-tight transition-colors">
                          {item.number}
                        </span>
                        {item.badge && (
                          <span className="bg-[#F4F3F5] text-muted font-semibold text-[10px] uppercase tracking-wider px-3.5 py-1 rounded-full select-none">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      {/* Outcome Title */}
                      <h3 className="text-base sm:text-[17px] font-bold text-dark mb-2.5 tracking-tight group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>

                      {/* Outcome Description */}
                      <p className="text-xs sm:text-[12.5px] text-muted/80 leading-[1.7] font-normal">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Vertical Capsule Indicators on the Right */}
          {totalPages > 1 && (
            <div
              className="hidden sm:flex flex-col items-center justify-center gap-2.5 pl-2 sm:pl-3 shrink-0 py-4 cursor-pointer"
              role="tablist"
              aria-label="Outcome pages (scroll with mouse wheel or click to switch)"
            >
              {Array.from({ length: totalPages }).map((_, pageIdx) => {
                const isActive = safePage === pageIdx
                return (
                  <button
                    key={pageIdx}
                    type="button"
                    onClick={() => goToPage(pageIdx)}
                    aria-label={`Page ${pageIdx + 1} of ${totalPages}`}
                    className={`w-1.5 rounded-full transition-all duration-300 cursor-pointer ${isActive
                      ? 'h-14 sm:h-16 bg-primary shadow-sm scale-y-105'
                      : 'h-12 sm:h-14 bg-gray-200/90 hover:bg-primary/40'
                      }`}
                  />
                )
              })}
            </div>
          )}
        </div>

        {/* Mobile View: Stacked Compact Cards with "View All Outcomes" Toggle (Matching Mobile Mockup) */}
        <div className="block md:hidden space-y-3">
          {mobileVisibleItems.map((item, index) => (
            <div
              key={item.id || item.number || index}
              className="bg-white rounded-[16px] p-5 shadow-sm text-left transition-all"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span className="text-xs font-mono font-bold text-primary">
                  {item.number}
                </span>
                <h3 className="text-sm font-bold text-dark tracking-tight">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs text-muted/80 leading-relaxed font-normal">
                {item.description}
              </p>
            </div>
          ))}

          {/* Mobile View All Button */}
          {activeItems.length > 3 && (
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => setMobileExpanded((prev) => !prev)}
                className="w-full py-3 px-4 rounded-[12px] bg-white border border-gray-200 text-xs font-semibold text-primary shadow-xs hover:bg-gray-50 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>
                  {mobileExpanded
                    ? 'Show Less ↑'
                    : `View All `}
                </span>
              </button>
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
