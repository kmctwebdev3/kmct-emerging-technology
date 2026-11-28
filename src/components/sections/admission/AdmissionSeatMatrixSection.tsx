'use client'

import React, { useState } from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import { FiChevronLeft, FiChevronRight, FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import Link from 'next/link'
import { motion, AnimatePresence } from 'motion/react'
import { ScrollArea } from '@/components/reusable/Scrollbar'
import type { AdmissionSeatMatrixData } from '@/template/admission/types'
import { admissionDefaults } from '@/template/admission/defaults'

export interface AdmissionSeatMatrixSectionProps {
  data: AdmissionSeatMatrixData
  className?: string
}

export default function AdmissionSeatMatrixSection({
  data,
  className = '',
}: AdmissionSeatMatrixSectionProps) {
  const {
    eyebrow = 'FEE STRUCTURE',
    title = 'Three steps. One meaningful beginning.',
    cardBadge = 'FEE STRUCTURE & SCHOLARSHIPS',
    subBadge = 'PROGRAMME FEE DETAILS',
    footnote = 'Indicative fee · scholarships may apply',
    programs: rawPrograms = [],
  } = data || {}

  const programs =
    Array.isArray(rawPrograms) && rawPrograms.length > 0
      ? rawPrograms
      : admissionDefaults.seatMatrix.programs

  const PROGRAMS_PER_PAGE = 5
  const [currentPage, setCurrentPage] = useState(0)
  const totalPages = Math.max(1, Math.ceil(programs.length / PROGRAMS_PER_PAGE))
  const safePage = Math.min(Math.max(0, currentPage), totalPages - 1)

  const [selectedProgramId, setSelectedProgramId] = useState<string>(
    programs[0]?.id || 'cse-allied',
  )
  const [selectedCategoryIdx, setSelectedCategoryIdx] = useState<number>(0)

  const startIndex = safePage * PROGRAMS_PER_PAGE
  const visiblePrograms = programs.slice(startIndex, startIndex + PROGRAMS_PER_PAGE)

  const activeProgram =
    programs.find((p) => p.id === selectedProgramId) ||
    visiblePrograms[0] ||
    programs[0]

  const fallbackProgram =
    programs.find((p) => p.id === activeProgram?.id) ||
    admissionDefaults.seatMatrix.programs[0]

  const handlePrev = () => {
    if (totalPages <= 1) return
    const newPage = safePage === 0 ? totalPages - 1 : safePage - 1
    setCurrentPage(newPage)
    const newVisible = programs.slice(newPage * PROGRAMS_PER_PAGE, (newPage + 1) * PROGRAMS_PER_PAGE)
    if (newVisible[0]) {
      setSelectedProgramId(newVisible[0].id)
      setSelectedCategoryIdx(0)
    }
  }

  const handleNext = () => {
    if (totalPages <= 1) return
    const newPage = safePage === totalPages - 1 ? 0 : safePage + 1
    setCurrentPage(newPage)
    const newVisible = programs.slice(newPage * PROGRAMS_PER_PAGE, (newPage + 1) * PROGRAMS_PER_PAGE)
    if (newVisible[0]) {
      setSelectedProgramId(newVisible[0].id)
      setSelectedCategoryIdx(0)
    }
  }

  const formatPagination = (pageIdx: number, total: number) => {
    const pad = (n: number) => String(n).padStart(2, '0')
    return `${pad(pageIdx + 1)} / ${pad(Math.max(1, total))}`
  }

  const feeRows =
    activeProgram?.feeRows && activeProgram.feeRows.length > 0
      ? activeProgram.feeRows
      : (fallbackProgram?.feeRows || [])

  const activeFeeRow = feeRows[selectedCategoryIdx] || feeRows[0] || {
    tuitionFee: 'Nil',
    tuitionFeeBoth: 'Nil',
    specialFee: '25000',
    otherFee: '5000',
  }

  return (
    <section id="seat-matrix" className={`w-full bg-white py-14 sm:py-18 md:py-22 ${className}`}>
      <Container>
        {/* Section Header (Optional / if provided) */}
        {(eyebrow || title) && (
          <div className="max-w-2xl mx-auto flex flex-col items-center text-center mb-8 sm:mb-12">
            {eyebrow && (
              <Animate as="div" variant="fadeUp" className="mb-2 sm:mb-2.5">
                <span className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] text-muted">
                  {eyebrow}
                </span>
              </Animate>
            )}

            {title && (
              <Animate
                as="h2"
                variant="fadeUp"
                delay={0.08}
                className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-dark leading-tight"
              >
                {title}
              </Animate>
            )}
          </div>
        )}

        {/* Dashboard Frame matching exact screenshot layout and #5A2F43 color */}
        <Animate
          variant="fadeUp"
          delay={0.12}
          className="w-full bg-primary rounded-[20px] p-4 sm:p-7 lg:p-9 text-white shadow-2xl border border-white/5"
        >
          {/* Card Top Bar */}
          <div className="flex items-start sm:items-center justify-between pb-3 sm:pb-6 mb-4 sm:mb-7 border-b-0 sm:border-b border-white/10 gap-3">
            <h3 className="text-sm sm:text-xs font-bold sm:font-semibold tracking-[0.12em] sm:tracking-[0.16em] uppercase text-white/95 leading-snug">
              {cardBadge || 'FEE STRUCTURE & SCHOLARSHIPS'}
            </h3>

            {/* Connecting horizontal line */}
            <div className="hidden md:block flex-1 h-[1px] bg-white/10 mx-5 sm:mx-7" />

            {/* Right side controls */}
            <div className="flex items-center gap-2.5 sm:gap-4 shrink-0 pt-0.5 sm:pt-0">
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] tracking-wider uppercase text-white/70 font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                {subBadge}
              </span>

              <span className="text-xs font-mono font-medium text-white/90 px-0.5 sm:px-1">
                {formatPagination(safePage, totalPages)}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous programme page"
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white/50 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <FiChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next programme page"
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white/50 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <FiChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Main Grid: Left Program Selector + Right Table & Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
            {/* Programmes Column: Clean on mobile, framed on desktop */}
            <div className="lg:col-span-4 xl:col-span-3 lg:rounded-[16px] lg:border lg:border-white/10 lg:p-3.5 flex flex-col gap-2">
              <p className="text-[10.5px] sm:text-[10px] font-semibold uppercase tracking-wider text-white/50 mb-1 px-1">
                PROGRAMMES
              </p>

              <ScrollArea
                orientation="vertical"
                theme="light"
                scrollbarSize="xs"
                autoHide={true}
                contentClassName="max-h-[380px] lg:max-h-[420px] pr-0.5 custom-scrollbar-light"
              >
                <div className="flex flex-col gap-2.5" role="tablist" aria-label="Available Programmes">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={safePage}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 6 }}
                      transition={{ duration: 0.18 }}
                      className="flex flex-col gap-2.5"
                    >
                      {visiblePrograms.map((program) => {
                        const isActive = program.id === activeProgram?.id
                        return (
                          <button
                            key={program.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => {
                              setSelectedProgramId(program.id)
                              setSelectedCategoryIdx(0)
                            }}
                            className={`w-full text-left p-3.5 sm:p-4 rounded-[14px] transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${isActive
                                ? 'bg-white text-dark shadow-md'
                                : 'border border-white/15 bg-transparent text-white/75 hover:bg-white/[0.08] hover:text-white'
                              }`}
                          >
                            <span className={`text-xs sm:text-xs leading-[1.35] ${isActive ? 'font-semibold text-gray-900' : 'font-normal'}`}>
                              {program.name}
                            </span>
                            <FiArrowRight
                              className={`h-4 w-4 shrink-0 transition-transform ${isActive
                                  ? 'text-gray-900 translate-x-0.5'
                                  : 'text-white/40'
                                }`}
                            />
                          </button>
                        )
                      })}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </ScrollArea>
            </div>

            {/* Right Column: Fee Table + Metrics Box + Footer Link */}
            <div className="lg:col-span-8 xl:col-span-9 flex flex-col justify-between min-h-0 lg:min-h-[420px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProgram?.id || 'active-prog'}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="flex flex-col justify-between h-full"
                >

                  {/* Desktop Full 8-Column Table (Hidden on Mobile) */}
                  <div className="hidden lg:block rounded-[16px] border border-white/10 overflow-hidden bg-white/[0.02]">
                    <ScrollArea
                      orientation="horizontal"
                      theme="light"
                      scrollbarSize="xs"
                      autoHide={true}
                      contentClassName="custom-scrollbar-light"
                    >
                      <table className="w-full text-center border-collapse">
                        <thead>
                          <tr className="border-b border-white/10 text-white/75 text-[10px] sm:text-[10.5px] leading-tight divide-x divide-white/10 bg-white/[0.03]">
                            <th className="py-2.5 sm:py-3 px-2 font-medium w-14">Category</th>
                            <th className="py-2.5 sm:py-3 px-2 font-medium">
                              +2 CBSE/ISC
                              <br />
                              (Maths) (PCM)
                            </th>
                            <th className="py-2.5 sm:py-3 px-2 font-medium">
                              +2 State
                              <br />
                              (Maths/Computer Science)(PCM)
                            </th>
                            <th className="py-2.5 sm:py-3 px-2 font-medium">KEAM Rank</th>
                            <th className="py-2.5 sm:py-3 px-2 font-medium">
                              *Tuition Fee
                              <br />
                              Per Year
                            </th>
                            <th className="py-2.5 sm:py-3 px-2 font-medium">
                              Tuition Fee For Candidate
                              <br />
                              Having Both Mark &amp; Rank
                            </th>
                            <th className="py-2.5 sm:py-3 px-2 font-medium">
                              Special Fee
                              <br />
                              (Yearly)
                            </th>
                            <th className="py-2.5 sm:py-3 px-2 font-medium max-w-[150px]">
                              Other Fee (Admn Fee– 1500 Refundable CD–5000 PTA Fund–2000) One Time Only
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10 text-xs sm:text-[12.5px] text-white/95">
                          {feeRows.map((row, rIdx) => (
                            <tr
                              key={row.category || rIdx}
                              className="divide-x divide-white/10 hover:bg-white/[0.03] transition-colors"
                            >
                              <td className="py-3 px-2 font-semibold text-white">
                                {row.category}
                              </td>
                              <td className="py-3 px-2 text-white/85">{row.cbseMark}</td>
                              <td className="py-3 px-2 text-white/85">{row.stateMark}</td>
                              <td className="py-3 px-2 text-white/85 font-medium">{row.keamRank}</td>
                              <td className="py-3 px-2 text-white/85 font-medium">{row.tuitionFee}</td>
                              <td className="py-3 px-2 text-white/85 font-medium">{row.tuitionFeeBoth}</td>
                              <td className="py-3 px-2 text-white/85">{row.specialFee}</td>
                              <td className="py-3 px-2 text-white/85">{row.otherFee}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </ScrollArea>
                  </div>

                  {/* Mobile Stacked 4-Column Tables (< lg) matching exact reference screenshot */}
                  <div className="lg:hidden rounded-[18px] border border-white/10 overflow-hidden bg-white/[0.02]">
                    {/* Top 4 Columns: Eligibility & Rank */}
                    <table className="w-full text-center border-collapse">
                      <thead>
                        <tr className="border-b border-white/10 text-white/70 text-[9.5px] leading-tight divide-x divide-white/10 bg-white/[0.03]">
                          <th className="py-3 px-1.5 font-medium w-[18%]">Category</th>
                          <th className="py-3 px-1.5 font-medium w-[29%]">
                            +2CBSE/ISC
                            <br />
                            (Maths) (PCM)
                          </th>
                          <th className="py-3 px-1.5 font-medium w-[31%]">
                            +2 State
                            <br />
                            (Maths/Computer Science(PCM))
                          </th>
                          <th className="py-3 px-1.5 font-medium w-[22%]">KEAM Rank</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-xs text-white">
                        {feeRows.map((row, idx) => {
                          const isSelected = selectedCategoryIdx === idx
                          return (
                            <tr
                              key={row.category || idx}
                              onClick={() => setSelectedCategoryIdx(idx)}
                              className={`divide-x divide-white/10 transition-colors cursor-pointer ${isSelected ? 'bg-white/[0.07]' : 'hover:bg-white/[0.03]'
                                }`}
                            >
                              <td className="py-3 px-1.5 font-semibold text-white">
                                {row.category}
                              </td>
                              <td className="py-3 px-1.5 text-white/90">{row.cbseMark}</td>
                              <td className="py-3 px-1.5 text-white/90">{row.stateMark}</td>
                              <td className="py-3 px-1.5 text-white/90 font-medium">
                                {row.keamRank}
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>

                    {/* Horizontal Divider */}
                    <div className="h-[1px] bg-white/10 w-full" />

                    {/* Bottom 4 Columns: Fee Schedule */}
                    <table className="w-full text-center border-collapse">
                      <thead>
                        <tr className="border-b border-white/10 text-white/70 text-[9px] leading-snug divide-x divide-white/10 bg-white/[0.03]">
                          <th className="py-3 px-1.5 font-medium w-[22%]">
                            Tuition Fee
                            <br />
                            Per Year
                          </th>
                          <th className="py-3 px-1.5 font-medium w-[28%]">
                            Tuition Fee For Candidates Having Both MAT &amp; Rank
                          </th>
                          <th className="py-3 px-1.5 font-medium w-[24%]">
                            Special Fee
                            <br />
                            (Yearly)
                          </th>
                          <th className="py-3 px-1.5 font-medium w-[26%]">
                            Other Fee (Admin Fee - 1500 Refundable CNP - 5000 PTA Fund- 2000) One Time Only*
                          </th>
                        </tr>
                      </thead>
                      <tbody className="text-xs text-white">
                        <tr className="divide-x divide-white/10">
                          <td className="py-3.5 px-1.5 font-semibold text-white">
                            {activeFeeRow.tuitionFee || 'Nil'}
                          </td>
                          <td className="py-3.5 px-1.5 font-semibold text-white">
                            {activeFeeRow.tuitionFeeBoth || 'Nil'}
                          </td>
                          <td className="py-3.5 px-1.5 font-medium text-white/90">
                            {activeFeeRow.specialFee || '25000'}
                          </td>
                          <td className="py-3.5 px-1.5 font-medium text-white/90">
                            {activeFeeRow.otherFee || '5000'}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* 4 Metrics Box matching screenshot (Left-aligned on mobile, centered on larger screens) */}
                  <div className="rounded-[16px] border border-white/10 p-5 sm:p-6 mt-5 grid grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-4 sm:gap-6 text-left sm:text-center bg-white/[0.02]">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-white/50 mb-1">
                        DURATION
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-white tracking-tight">
                        {activeProgram?.duration || fallbackProgram.duration}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-white/50 mb-1">
                        APPROVED INTAKE
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-white tracking-tight">
                        {activeProgram?.totalIntake || fallbackProgram.totalIntake}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-white/50 mb-1">
                        ANNUAL FEE
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-white tracking-tight">
                        {activeProgram?.annualFee ? (activeProgram.annualFee.startsWith('₹') ? activeProgram.annualFee : `₹${activeProgram.annualFee}`) : `₹${fallbackProgram.annualFee}`}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-white/50 mb-1">
                        TOTAL PROGRAM FEE
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-white tracking-tight">
                        {activeProgram?.totalProgramFee || fallbackProgram.totalProgramFee}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Note & View Program Details Button */}
                  <div className="mt-5 pt-1 flex flex-row items-center justify-between gap-3 text-xs">
                    <span className="text-white/50 text-[10.5px] sm:text-xs font-normal">
                      {footnote}
                    </span>

                    <Link
                      href={activeProgram?.programDetailsLink || fallbackProgram.programDetailsLink || '/departments'}
                      className="inline-flex items-center gap-2 text-white font-medium hover:text-white/80 transition-colors group cursor-pointer shrink-0"
                    >
                      <span className="text-[11.5px] sm:text-[13px]">View Program Details</span>
                      <div className="w-6 h-6 rounded-full bg-white text-primary flex items-center justify-center font-bold transition-transform group-hover:translate-x-0.5 shadow-xs">
                        <FiArrowRight className="h-3.5 w-3.5 text-primary" />
                      </div>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Animate>
      </Container>
    </section>
  )
}
