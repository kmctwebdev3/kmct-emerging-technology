
import Container from '@/components/layout/Container'
import type { ProfileSummaryData } from '@/template/principal-message/types'
import { OptimizedImage } from '@/components/ui/image'
import { Animate, Stagger } from '@/components/animations'

export interface ProfileSummaryProps {
  data: ProfileSummaryData
}

export default function ProfileSummary({ data }: ProfileSummaryProps) {
  if (!data.enabled) return null

  return (
    <section className="py-12 bg-background relative z-10">
      <Container>
        <div className="bg-white rounded-[2rem] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 md:p-10 flex flex-col lg:flex-row gap-8 lg:gap-14 items-center lg:items-start">

          {/* Left: Image */}
          <Animate
            as="div"
            variant="fadeUp"
            className="w-full lg:w-[400px] shrink-0"
          >
            <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-[5/4] rounded-3xl overflow-hidden border border-gray-100 shadow-sm bg-gray-50">
              {data.image ? (
                <OptimizedImage
                  src={data.image}
                  alt={data.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 400px"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-300 bg-gray-100">
                  No Image
                </div>
              )}
            </div>
          </Animate>

          {/* Right: Content */}
          <Stagger className="flex flex-col w-full lg:py-8">
            {/* Eyebrow */}
            {data.eyebrow && (
              <Animate as="div" variant="fadeUp" className="mb-6">
                <span className="inline-block px-3 py-1 bg-secondary text-primary text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase rounded-md">
                  {data.eyebrow}
                </span>
              </Animate>
            )}

            {/* Title */}
            <Animate as="h2" variant="fadeUp" className="text-2xl md:text-3xl lg:text-5xl font-bold text-dark tracking-tight mb-4">
              {data.name}
            </Animate>

            {/* Role & Qualifications */}
            <Animate as="div" variant="fadeUp" className="flex flex-col gap-1 mb-8">
              <span className="text-lg md:text-xl font-bold text-primary">
                {data.role}
              </span>
              {data.qualifications && (
                <span className="text-sm md:text-base text-muted font-medium tracking-wide">
                  {data.qualifications}
                </span>
              )}
            </Animate>

            {/* Description */}
            <Animate as="p" variant="fadeUp" className="text-muted leading-relaxed text-sm md:text-base">
              {data.shortDescription}
            </Animate>
          </Stagger>
        </div>
      </Container>
    </section>
  )
}
