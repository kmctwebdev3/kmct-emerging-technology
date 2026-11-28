'use client'

import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import type { IicKeyObjectivesData, IicKeyObjectiveItem } from './types'

export interface IicKeyObjectivesSectionProps {
  data?: IicKeyObjectivesData
  id?: string
  title?: string
  items?: IicKeyObjectiveItem[]
  className?: string
}

export function IicKeyObjectivesSection({
  data,
  id = 'key-objectives',
  title: propTitle,
  items: propItems,
  className = '',
}: IicKeyObjectivesSectionProps) {
  const title = propTitle ?? data?.title ?? 'Our Key Objectives'
  const items = propItems ?? data?.items ?? []

  if (!items || items.length === 0) {
    return null
  }

  return (
    <section
      id={id}
      className={`w-full bg-primary py-16 sm:py-20 md:py-24 text-white ${className}`}
    >
      <Container>
        {/* Section Title (Left-aligned) */}
        <Animate
          as="h2"
          variant="fadeUp"
          className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold text-white tracking-tight leading-[1.2] mb-10 sm:mb-12 md:mb-14 text-left"
        >
          {title}
        </Animate>

        {/* 6-Card Grid: 2 rows of 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {items.map((item, index) => {
            const formattedNumber =
              item.number || (index + 1 < 10 ? `0${index + 1}` : `${index + 1}`)

            return (
              <Animate
                key={item.id || item.title || index}
                variant="fadeUp"
                delay={0.08 + index * 0.06}
                className="h-full"
              >
                <div className="group bg-white rounded-[20px] p-6 sm:p-7 flex items-start gap-4 sm:gap-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full border border-white/10">
                  {/* Number Badge */}
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-secondary/80 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs sm:text-[13px] text-primary transition-transform duration-300 group-hover:scale-110">
                    {formattedNumber}
                  </div>

                  {/* Title & Description */}
                  <div className="flex flex-col text-left min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-dark tracking-tight leading-snug mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-muted leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Animate>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default IicKeyObjectivesSection
