'use client'

import React, { useRef, useState, useCallback } from 'react'
import Container from '@/components/layout/Container'
import { OptimizedImage } from '@/components/ui/image'
import { Animate } from '@/components/animations'
import { FiArrowUpRight, FiLinkedin, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import type { IedcTeamData, IedcTeamMember } from '@/template/iedc/types'

export interface IedcTeamSectionProps {
  data: IedcTeamData
  className?: string
  id?: string
}

function TeamMemberCard({ member, index }: { member: IedcTeamMember; index: number }) {
  const imgSrc =
    typeof member.image === 'string' && member.image.trim().length > 0
      ? member.image
      : (member.image as any)?.url || `/assets/iedc/iedc-member-${(index % 8) + 1}.jpg`

  return (
    <div className="group relative bg-white rounded-tl-[20px] rounded-tr-[20px] rounded-bl-[20px] rounded-br-[48px] border border-gray-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-lg hover:border-primary/20 transition-all duration-300 p-3.5 sm:p-4 flex flex-col justify-between h-full hover:-translate-y-1">
      <div>
        {/* Inset Photo Frame with Rounded Corners */}
        <div className="relative w-full aspect-[16/10] bg-gray-100 overflow-hidden rounded-[14px] mb-4 shrink-0">
          <OptimizedImage
            src={imgSrc}
            alt={member.imageAlt || member.name}
            fill
            sizes="(max-width: 768px) 85vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Middle Row: Name & Role with Plum Left Border + Circular Action Arrow */}
        <div className="flex items-center justify-between gap-3">
          <div className="border-l-2 border-primary pl-3 flex-1 min-w-0">
            <h3 className="font-bold text-[15px] sm:text-[16px] text-dark leading-snug truncate group-hover:text-primary transition-colors">
              {member.name}
            </h3>
            <p className="text-xs text-muted leading-tight mt-1 truncate font-normal">
              {member.role}
            </p>
          </div>

          {/* Top-Right Blush Circular Button with Up-Right Arrow or LinkedIn */}
          {member.linkedin ? (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} LinkedIn Profile`}
              className="w-7 h-7 sm:w-7.5 sm:h-7.5 rounded-full bg-[#FAF0F3] text-primary flex items-center justify-center shrink-0 hover:bg-primary hover:text-white transition-all duration-200"
            >
              <FiLinkedin className="w-3.5 h-3.5" />
            </a>
          ) : (
            <div className="w-7 h-7 sm:w-7.5 sm:h-7.5 rounded-full bg-[#FAF0F3] text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
              <FiArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />
            </div>
          )}
        </div>
      </div>

      {/* Bottom Area: Subtle Divider Line + Department / Field Tag */}
      <div className="mt-4">
        <div className="w-full h-px bg-gray-100 mb-3" />
        <p className="text-[11px] sm:text-[11.5px] text-muted/80 font-normal leading-normal truncate pl-0.5">
          {member.department || 'KMCT IEDC Innovation Council'}
        </p>
      </div>
    </div>
  )
}

export default function IedcTeamSection({
  data,
  className = '',
  id = 'team',
}: IedcTeamSectionProps) {
  const {
    eyebrow = 'OUR PEOPLE',
    title = 'Meet Our Team',
    subtitle = 'Dedicated educators and professionals working together for a better tomorrow Dedicated educators and professionals working together for a better tomorrow..',
    members = [],
  } = data || {}

  const [activeIndex, setActiveIndex] = useState(0)
  const mobileSliderRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  const scrollToMember = useCallback(
    (index: number) => {
      const container = mobileSliderRef.current
      if (!container || members.length === 0) return
      const safeIndex = Math.max(0, Math.min(index, members.length - 1))
      const card = cardRefs.current[safeIndex]
      if (card) {
        const paddingOffset = 16 // matches px-4 on mobile
        const targetScroll = card.offsetLeft - paddingOffset
        container.scrollTo({
          left: Math.max(0, targetScroll),
          behavior: 'smooth',
        })
        setActiveIndex(safeIndex)
      }
    },
    [members.length]
  )

  const handleScroll = useCallback(
    (direction: 'prev' | 'next') => {
      const container = mobileSliderRef.current
      if (!container || members.length === 0) return

      const scrollLeft = container.scrollLeft
      const paddingOffset = 16

      // Find which card is currently closest to the left padding
      let currentIdx = activeIndex
      let minDiff = Infinity
      cardRefs.current.forEach((card, idx) => {
        if (!card) return
        const diff = Math.abs(card.offsetLeft - paddingOffset - scrollLeft)
        if (diff < minDiff) {
          minDiff = diff
          currentIdx = idx
        }
      })

      let targetIdx = currentIdx
      if (direction === 'next') {
        targetIdx = currentIdx < members.length - 1 ? currentIdx + 1 : 0
      } else {
        targetIdx = currentIdx > 0 ? currentIdx - 1 : members.length - 1
      }

      scrollToMember(targetIdx)
    },
    [activeIndex, members.length, scrollToMember]
  )

  const handleMobileScroll = useCallback(() => {
    const container = mobileSliderRef.current
    if (!container || members.length === 0) return

    const scrollLeft = container.scrollLeft
    const paddingOffset = 16

    let closestIdx = 0
    let minDiff = Infinity
    cardRefs.current.forEach((card, idx) => {
      if (!card) return
      const diff = Math.abs(card.offsetLeft - paddingOffset - scrollLeft)
      if (diff < minDiff) {
        minDiff = diff
        closestIdx = idx
      }
    })

    setActiveIndex(closestIdx)
  }, [members.length])

  if (!members || members.length === 0) return null

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, '').trim() : ''

  return (
    <section id={id} className={`w-full bg-secondary/40 py-16 sm:py-20 md:py-24 ${className}`}>
      <Container>
        {/* MOBILE VIEW (< md): Header with Arrow Navigation & Horizontal Card Slider */}
        <div className="block md:hidden">
          {/* Mobile Header with Eyebrow, Title, Subtitle and Top Arrow Buttons */}
          <div className="mb-6 flex items-end justify-between gap-3">
            <div className="flex-1 min-w-0 pr-1">
              {cleanEyebrow && (
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-4 h-px bg-primary" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                    {cleanEyebrow}
                  </span>
                </div>
              )}
              <h2 className="text-2xl sm:text-3xl font-bold text-dark tracking-tight leading-tight mb-2">
                {title}
              </h2>
              {subtitle && (
                <p className="text-xs text-muted leading-relaxed line-clamp-2">
                  {subtitle}
                </p>
              )}
              <div className="w-8 h-[2px] bg-primary mt-3" />
            </div>

          </div>

          {/* Horizontally Scrollable Cards Track */}
          <div
            ref={mobileSliderRef}
            onScroll={handleMobileScroll}
            className="relative flex overflow-x-auto gap-4 snap-x snap-mandatory pb-4 pt-1 -mx-4 px-4 sm:-mx-6 sm:px-6 scroll-smooth [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {members.map((member, index) => (
              <div
                key={member.id || index}
                ref={(el) => {
                  cardRefs.current[index] = el
                }}
                className="w-[82vw] max-w-[310px] shrink-0 snap-start h-full"
              >
                <TeamMemberCard member={member} index={index} />
              </div>
            ))}
          </div>

          {/* Mobile Bottom Navigation & Dots Indicator */}
          <div className="flex items-center justify-between mt-3 px-1">
            <div className="flex items-center gap-1.5">
              {members.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => scrollToMember(i)}
                  aria-label={`Go to team member ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${activeIndex === i ? 'w-6 bg-primary' : 'w-1.5 bg-gray-300'
                    }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-[11px] font-semibold tracking-wider text-muted font-mono">
                {String(activeIndex + 1).padStart(2, '0')} / {String(members.length).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleScroll('prev')}
                  aria-label="Previous member"
                  className="w-8 h-8 rounded-full border border-gray-300/80 bg-white text-dark hover:bg-primary hover:text-white hover:border-primary active:scale-95 flex items-center justify-center transition-colors shadow-xs"
                >
                  <FiChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleScroll('next')}
                  aria-label="Next member"
                  className="w-8 h-8 rounded-full bg-primary text-white hover:bg-primary/90 active:scale-95 flex items-center justify-center transition-colors shadow-xs"
                >
                  <FiChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* DESKTOP & TABLET VIEW (md:grid): 3-Column Grid with Header in First Slot */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {/* Header Block (Slot 1 on desktop) */}
          <div className="flex flex-col justify-between pr-0 sm:pr-4 py-2 md:col-span-2 lg:col-span-1">
            <div>
              {cleanEyebrow && (
                <Animate as="div" variant="fadeUp" className="flex items-center gap-2.5 mb-3">
                  <span className="w-5 h-px bg-primary" />
                  <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    {cleanEyebrow}
                  </span>
                </Animate>
              )}

              <Animate
                as="h2"
                variant="fadeUp"
                delay={0.08}
                className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-dark tracking-tight leading-[1.12] mb-5"
              >
                {title.includes(' ') ? (
                  <>
                    <span>{title.split(' ').slice(0, -1).join(' ')}</span>
                    <br />
                    <span>{title.split(' ').slice(-1).join(' ')}</span>
                  </>
                ) : (
                  title
                )}
              </Animate>

              {subtitle && (
                <Animate
                  as="p"
                  variant="fadeUp"
                  delay={0.16}
                  className="text-xs sm:text-[13px] text-muted leading-relaxed font-normal max-w-sm"
                >
                  {subtitle}
                </Animate>
              )}
            </div>

            {/* Bottom short accent line matching mockup */}
            <Animate as="div" variant="fadeUp" delay={0.2} className="w-8 h-[2px] bg-primary mt-6" />
          </div>

          {/* Member Cards */}
          {members.map((member, index) => (
            <Animate
              as="div"
              key={member.id || index}
              variant="fadeUp"
              delay={0.06 * (index + 1)}
              className="h-full"
            >
              <TeamMemberCard member={member} index={index} />
            </Animate>
          ))}
        </div>
      </Container>
    </section>
  )
}


