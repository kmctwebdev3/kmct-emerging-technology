import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import ButtonLink from '@/components/reusable/ButtonLink'
import type { AdmissionCTAData } from '@/template/admission/types'

export interface AdmissionCTASectionProps {
  data: AdmissionCTAData
  className?: string
}

export default function AdmissionCTASection({
  data,
  className = '',
}: AdmissionCTASectionProps) {
  const {
    title = 'Turn Your Ideas To Successfull Ventures',
    description = 'Join the KMCT ecosystem today and get access to all the resources, mentorship, and funding you need to scale globally.',
    buttonText = 'Apply Now',
    buttonLink = '/contact',
  } = data || {}

  return (
    <section className={`w-full bg-white pb-16 sm:pb-20 md:pb-24 ${className}`}>
      <Container>
        <Animate
          variant="fadeUp"
          className="w-full bg-primary rounded-[20px] sm:rounded-[24px] px-6 sm:px-10 lg:px-14 py-10 sm:py-12 lg:py-14 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8"
        >
          <div className="max-w-2xl text-left">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white mb-2 sm:mb-3">
              {title}
            </h2>
            <p className="text-xs sm:text-[13.5px] leading-relaxed text-white/80 font-normal">
              {description}
            </p>
          </div>

          <div className="shrink-0">
            <ButtonLink
              href={buttonLink}
              size="lg"
              className="rounded-xl px-7 py-3 text-sm font-bold bg-white text-[#3E1A29] hover:bg-gray-100 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              {buttonText}
            </ButtonLink>
          </div>
        </Animate>
      </Container>
    </section>
  )
}
