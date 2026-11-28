'use client'

import React, { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import { motion, AnimatePresence } from 'motion/react'
import {
  FiPercent,
  FiBookOpen,
  FiFileText,
  FiChevronDown,
  FiCheck,
  FiShield,
  FiAward,
  FiX,
  FiSearch,
} from 'react-icons/fi'
import { LuGraduationCap } from 'react-icons/lu'
import type { AdmissionEligibilityData, EligibilityCourseGroup } from '@/template/admission/types'
import { admissionDefaults } from '@/template/admission/defaults'

export interface AdmissionEligibilitySectionProps {
  data?: AdmissionEligibilityData
  className?: string
}

export default function AdmissionEligibilitySection({
  data,
  className = '',
}: AdmissionEligibilitySectionProps) {
  const {
    eyebrow = 'ELIGIBILITY',
    title = 'Three steps. One meaningful beginning.',
    levels: rawLevels = [],
  } = data || {}

  const levels =
    Array.isArray(rawLevels) && rawLevels.length > 0
      ? rawLevels
      : admissionDefaults.eligibility.levels

  // Unselected by default so the user must select both
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null)
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null)
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(null)

  const [levelDropdownOpen, setLevelDropdownOpen] = useState(false)
  const [courseDropdownOpen, setCourseDropdownOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  const levelDropdownRef = useRef<HTMLDivElement>(null)
  const courseDropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (window.innerWidth < 640) return
      if (levelDropdownRef.current && !levelDropdownRef.current.contains(event.target as Node)) {
        setLevelDropdownOpen(false)
      }
      if (courseDropdownRef.current && !courseDropdownRef.current.contains(event.target as Node)) {
        setCourseDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Lock body scroll and listen for Escape key when filter modal is open
  useEffect(() => {
    const isAnyOpen = levelDropdownOpen || courseDropdownOpen
    if (!isAnyOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLevelDropdownOpen(false)
        setCourseDropdownOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    const isMobile = window.innerWidth < 640
    const originalOverflow = document.body.style.overflow

    if (isMobile) {
      document.body.style.overflow = 'hidden'
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      if (isMobile) {
        document.body.style.overflow = originalOverflow === 'hidden' ? '' : originalOverflow
      }
    }
  }, [levelDropdownOpen, courseDropdownOpen])

  // Resolve currently selected level
  const currentLevel = levels.find((l) => l.level === selectedLevel) || null

  // Courses available for the selected level, or all courses across all levels if no level is selected yet
  const availableCourses: (EligibilityCourseGroup & { parentLevel: string })[] = currentLevel
    ? (currentLevel.courses || []).map((c) => ({ ...c, parentLevel: currentLevel.level }))
    : levels.flatMap((l) =>
        (l.courses || []).map((c) => ({
          ...c,
          parentLevel: l.level,
        })),
      )

  // Resolve currently selected course
  const currentCourse = availableCourses.find((c) => c.courseName === selectedCourse) || null

  // Resolve criteria cards
  const currentCriteria = currentCourse?.criteria || []

  // Check if both are selected and criteria exist
  const hasSelection = Boolean(selectedLevel && selectedCourse)
  const hasCriteria = Boolean(currentCriteria && currentCriteria.length > 0)
  const shouldShowCriteria = hasSelection && hasCriteria

  const handleLevelSelect = (levelName: string) => {
    setSelectedLevel(levelName)
    // If the previously selected course is not in the newly selected level, reset course
    const newLevelObj = levels.find((l) => l.level === levelName)
    const courseStillValid = newLevelObj?.courses?.some((c) => c.courseName === selectedCourse)
    if (!courseStillValid) {
      setSelectedCourse(null)
    }
    setLevelDropdownOpen(false)
    setMobileOpenIndex(null)
  }

  const handleCourseSelect = (courseName: string, parentLevel?: string) => {
    setSelectedCourse(courseName)
    if (parentLevel && (!selectedLevel || selectedLevel !== parentLevel)) {
      setSelectedLevel(parentLevel)
    }
    setCourseDropdownOpen(false)
    setMobileOpenIndex(null)
  }

  const getIcon = (iconType?: string, title?: string) => {
    const t = (title || '').toLowerCase()
    if (t.includes('affiliat') || t.includes('recogniz')) {
      return <FiShield className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
    }
    if (t.includes('excellence')) {
      return <FiAward className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
    }
    if (t.includes('rule') || t.includes('regulat')) {
      return <FiFileText className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
    }
    switch (iconType) {
      case 'marks':
        return <FiPercent className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
      case 'subjects':
        return <FiBookOpen className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
      case 'entrance':
        return <FiFileText className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
      case 'qualification':
      default:
        return <LuGraduationCap className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
    }
  }

  return (
    <section id="eligibility" className={`w-full bg-secondary/50 py-16 sm:py-20 md:py-24 overflow-x-clip ${className}`}>
      <Container>
        {/* Section Header */}
        <div className="max-w-2xl mx-auto flex flex-col items-center text-center mb-8 sm:mb-10">
          {eyebrow && (
            <Animate as="div" variant="fadeUp" className="mb-2 sm:mb-2.5">
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-primary/80">
                {eyebrow}
              </span>
            </Animate>
          )}

          {title && (
            <Animate
              as="h2"
              variant="fadeUp"
              delay={0.08}
              className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-gray-900 leading-tight mb-7"
            >
              {title}
            </Animate>
          )}

          {/* Filter Dropdowns */}
          <Animate
            as="div"
            variant="fadeUp"
            delay={0.12}
            className="flex items-center justify-center gap-3 sm:gap-3.5 flex-wrap"
          >
            {/* Program Level Dropdown Pill */}
            <div className="relative" ref={levelDropdownRef}>
              <button
                type="button"
                onClick={() => {
                  setLevelDropdownOpen((prev) => !prev)
                  setCourseDropdownOpen(false)
                }}
                className={`rounded-full px-6 py-2.5 sm:px-7 sm:py-3 text-xs sm:text-[13px] font-medium tracking-wide shadow-sm transition-colors inline-flex items-center gap-2 cursor-pointer ${
                  selectedLevel
                    ? 'bg-primary text-white hover:bg-primary/95'
                    : 'bg-primary text-white hover:bg-primary/90'
                }`}
              >
                <span className="truncate max-w-[140px] sm:max-w-none">
                  {selectedLevel || 'Program Level'}
                </span>
                <FiChevronDown
                  className={`h-3.5 w-3.5 text-white/80 transition-transform duration-200 ${
                    levelDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Desktop Program Level Dropdown */}
              <div className="hidden sm:block">
                <AnimatePresence>
                  {levelDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.16 }}
                      className="absolute left-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-40 text-left"
                    >
                      <p className="text-[10px] uppercase font-bold tracking-wider text-gray-400 px-3 py-1.5">
                        Select Program Level
                      </p>
                      <div className="space-y-1">
                        {levels.map((lvl, idx) => {
                          const isSelected = lvl.level === selectedLevel
                          return (
                            <button
                              key={lvl.level || idx}
                              type="button"
                              onClick={() => handleLevelSelect(lvl.level)}
                              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-[12.5px] transition-colors flex items-center justify-between cursor-pointer ${
                                isSelected
                                  ? 'bg-primary/10 text-primary font-semibold'
                                  : 'text-muted hover:bg-primary/[0.05] hover:text-primary'
                              }`}
                            >
                              <span>{lvl.level}</span>
                              {isSelected && <FiCheck className="h-4 w-4 text-primary" />}
                            </button>
                          )
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Course Dropdown Pill */}
            <div className="relative" ref={courseDropdownRef}>
              <button
                type="button"
                onClick={() => {
                  setCourseDropdownOpen((prev) => !prev)
                  setLevelDropdownOpen(false)
                }}
                className={`rounded-full px-6 py-2.5 sm:px-7 sm:py-3 text-xs sm:text-[13px] font-medium tracking-wide shadow-2xs transition-colors inline-flex items-center gap-2 cursor-pointer ${
                  selectedCourse
                    ? 'bg-white border-2 border-primary/50 text-primary font-semibold hover:border-primary'
                    : 'bg-white border border-gray-200/90 text-gray-700 hover:text-gray-900 hover:border-gray-300'
                }`}
              >
                <span className="truncate max-w-[130px] sm:max-w-[200px] md:max-w-none">
                  {selectedCourse || 'Course'}
                </span>
                <FiChevronDown
                  className={`h-3.5 w-3.5 text-gray-400 transition-transform duration-200 ${
                    courseDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Desktop Course Dropdown */}
              <div className="hidden sm:block">
                <AnimatePresence>
                  {courseDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.16 }}
                      className="absolute right-0 top-full mt-2 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-40 text-left max-h-72 overflow-y-auto custom-scrollbar"
                    >
                      <p className="text-[10px] uppercase font-bold tracking-wider text-gray-400 px-3 py-1.5">
                        {selectedLevel ? `Courses for ${selectedLevel}` : 'All Courses'}
                      </p>
                      <div className="space-y-1">
                        {availableCourses.map((course, cIdx) => {
                          const isSelected = course.courseName === selectedCourse
                          return (
                            <button
                              key={course.courseName || cIdx}
                              type="button"
                              onClick={() => handleCourseSelect(course.courseName, course.parentLevel)}
                              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-[12.5px] transition-colors flex items-center justify-between cursor-pointer ${
                                isSelected
                                  ? 'bg-primary/10 text-primary font-semibold'
                                  : 'text-muted hover:bg-primary/[0.05] hover:text-primary'
                              }`}
                            >
                              <div className="flex flex-col truncate pr-2">
                                <span className="truncate">{course.courseName}</span>
                                {!selectedLevel && (
                                  <span className="text-[10px] text-gray-400 font-normal">
                                    {course.parentLevel}
                                  </span>
                                )}
                              </div>
                              {isSelected && <FiCheck className="h-4 w-4 text-primary shrink-0" />}
                            </button>
                          )
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Animate>
        </div>

        {/* Content Area: Criteria Cards Stack OR Not Found State */}
        <AnimatePresence mode="wait">
          {shouldShowCriteria ? (
            <motion.div
              key={`${selectedLevel}-${selectedCourse}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="max-w-4xl lg:max-w-5xl mx-auto space-y-3 sm:space-y-5"
            >
              {currentCriteria.map((item, idx) => {
                const isMobileOpen = mobileOpenIndex === idx
                return (
                  <div
                    key={item.number || idx}
                    className="bg-white rounded-[16px] sm:rounded-[24px] p-4 sm:p-7 md:p-8 sm:px-9 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100/80 transition-all duration-300 hover:shadow-md hover:border-gray-200"
                  >
                    {/* Header Row */}
                    <div
                      onClick={() => setMobileOpenIndex((prev) => (prev === idx ? null : idx))}
                      className="flex items-center justify-between cursor-pointer sm:cursor-default select-none"
                    >
                      <div className="flex items-center gap-3 sm:gap-4 flex-1 pr-2">
                        <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-primary/[0.08] flex items-center justify-center shrink-0">
                          {getIcon(item.iconType, item.title)}
                        </div>
                        <h3 className="font-bold text-[13.5px] sm:text-lg text-primary tracking-tight">
                          {item.title}
                        </h3>
                      </div>

                      {/* Desktop Step Number */}
                      <span className="hidden sm:inline-block text-sm sm:text-base font-semibold text-primary/50 font-mono tracking-wider">
                        {item.number || `0${idx + 1}`}
                      </span>

                      {/* Mobile Round Chevron Toggle */}
                      <div
                        role="button"
                        tabIndex={0}
                        aria-label={isMobileOpen ? 'Collapse criteria' : 'Expand criteria'}
                        className="sm:hidden w-7 h-7 rounded-full bg-gray-100/90 flex items-center justify-center shrink-0 text-gray-500 hover:bg-primary/10 hover:text-primary transition-colors"
                      >
                        <FiChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isMobileOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </div>

                    {/* Description Body */}
                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isMobileOpen
                          ? 'grid-rows-[1fr] opacity-100 mt-3 sm:mt-4'
                          : 'grid-rows-[0fr] opacity-0 sm:grid-rows-[1fr] sm:opacity-100 sm:mt-4'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-xs sm:text-[13.5px] leading-relaxed text-muted font-normal max-w-4xl pt-1 sm:pt-0">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </motion.div>
          ) : (
            /* Not Found State */
            <motion.div
              key="not-found"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="max-w-4xl lg:max-w-5xl mx-auto bg-white rounded-[18px] sm:rounded-[24px] p-8 sm:p-14 text-center border border-gray-100/90 shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col items-center justify-center min-h-[220px] sm:min-h-[260px]"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4 shadow-2xs">
                <FiSearch className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2]" />
              </div>

              <h3 className="text-base sm:text-xl font-bold text-dark tracking-tight mb-2">
                Not Found
              </h3>

              <p className="text-xs sm:text-sm text-muted max-w-md mx-auto leading-relaxed">
                {!selectedLevel && !selectedCourse
                  ? 'Please select both a Program Level and Course from the filters above to view the eligibility criteria.'
                  : !selectedLevel
                  ? 'Please select a Program Level above to view the eligibility criteria.'
                  : !selectedCourse
                  ? `Please select a Course for ${selectedLevel} above to view the eligibility criteria.`
                  : 'No eligibility criteria found for the selected course.'}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>

      {/* Mobile Modal Dialog for Program Level & Course Filters */}
      {mounted &&
        typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {(levelDropdownOpen || courseDropdownOpen) && (
              <motion.div
                key="admission-mobile-filter-modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:hidden"
              >
                {/* Backdrop */}
                <div
                  onClick={() => {
                    setLevelDropdownOpen(false)
                    setCourseDropdownOpen(false)
                  }}
                  className="fixed inset-0 bg-black/50 backdrop-blur-xs"
                />

                {/* Modal Card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 16 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 z-10 flex flex-col max-h-[80vh]"
                >
                  <div className="flex items-center justify-between pb-3 mb-2 border-b border-gray-100">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      {levelDropdownOpen
                        ? 'Select Program Level'
                        : selectedLevel
                        ? `Select Course (${selectedLevel})`
                        : 'Select Course'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setLevelDropdownOpen(false)
                        setCourseDropdownOpen(false)
                      }}
                      className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors cursor-pointer"
                      aria-label="Close"
                    >
                      <FiX className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-1.5 overflow-y-auto max-h-[60vh] custom-scrollbar pr-1">
                    {levelDropdownOpen &&
                      levels.map((lvl, idx) => {
                        const isSelected = lvl.level === selectedLevel
                        return (
                          <button
                            key={lvl.level || idx}
                            type="button"
                            onClick={() => handleLevelSelect(lvl.level)}
                            className={`w-full text-left px-3.5 py-3 rounded-xl text-xs sm:text-[13px] transition-colors flex items-center justify-between cursor-pointer ${
                              isSelected
                                ? 'bg-primary/10 text-primary font-semibold'
                                : 'text-muted hover:bg-primary/[0.05] hover:text-primary'
                            }`}
                          >
                            <span>{lvl.level}</span>
                            {isSelected && <FiCheck className="h-4 w-4 text-primary shrink-0" />}
                          </button>
                        )
                      })}

                    {courseDropdownOpen &&
                      availableCourses.map((course, cIdx) => {
                        const isSelected = course.courseName === selectedCourse
                        return (
                          <button
                            key={course.courseName || cIdx}
                            type="button"
                            onClick={() => handleCourseSelect(course.courseName, course.parentLevel)}
                            className={`w-full text-left px-3.5 py-3 rounded-xl text-xs sm:text-[13px] transition-colors flex items-center justify-between cursor-pointer ${
                              isSelected
                                ? 'bg-primary/10 text-primary font-semibold'
                                : 'text-muted hover:bg-primary/[0.05] hover:text-primary'
                            }`}
                          >
                            <div className="flex flex-col truncate pr-2">
                              <span className="truncate">{course.courseName}</span>
                              {!selectedLevel && (
                                <span className="text-[10px] text-gray-400 font-normal">
                                  {course.parentLevel}
                                </span>
                              )}
                            </div>
                            {isSelected && <FiCheck className="h-4 w-4 text-primary shrink-0" />}
                          </button>
                        )
                      })}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  )
}
