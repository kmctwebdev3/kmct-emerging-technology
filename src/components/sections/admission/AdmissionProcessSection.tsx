import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import type { AdmissionProcessData } from '@/template/admission/types'

export interface AdmissionProcessSectionProps {
  data: AdmissionProcessData
  className?: string
}

export default function AdmissionProcessSection({
  data,
  className = '',
}: AdmissionProcessSectionProps) {
  const { eyebrow, title, steps = [] } = data || {}

  return (
    <section id="process" className={`w-full bg-secondary/50 py-16 sm:py-20 md:py-24 ${className}`}>
      <Container>
        {/* Section Header */}
        <div className="max-w-2xl mx-auto flex flex-col items-center text-center mb-12 sm:mb-16">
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
              className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-primary leading-tight"
            >
              {title}
            </Animate>
          )}
        </div>

        {/* 3 Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {steps.map((step, idx) => (
            <Animate
              key={step.step || idx}
              as="div"
              variant="fadeUp"
              delay={0.12 + idx * 0.08}
              className="bg-white rounded-[16px] sm:rounded-[20px] p-8 sm:p-9 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col items-center text-center transition-all duration-300 hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] hover:-translate-y-1 group"
            >
              {/* Step Pill / Badge */}
              <div className="w-10 h-10 rounded-full bg-secondary/80 flex items-center justify-center text-xs font-bold text-primary mb-5 sm:mb-6 shadow-2xs group-hover:scale-110 transition-transform duration-300">
                {step.step || `0${idx + 1}`}
              </div>

              {/* Title */}
              <h3 className="font-bold text-base sm:text-lg text-dark tracking-tight mb-2.5 sm:mb-3">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-[13px] leading-relaxed text-muted font-normal">
                {step.description}
              </p>
            </Animate>
          ))}
        </div>
      </Container>
    </section>
  )
}
