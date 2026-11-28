import Container from '@/components/layout/Container'
import { OptimizedImage } from '@/components/ui/image'
import { Animate } from '@/components/animations'
import type { PrincipalDeskMessageData } from '@/template/principal-desk/types'

export interface PrincipalDeskSectionProps {
  data: PrincipalDeskMessageData
  className?: string
}

function renderByline(byline: string) {
  const match = byline.match(/^(BY\s+)([^,-]+)(.*)$/i)
  if (match) {
    return (
      <>
        <span>{match[1]}</span>
        <span className="font-semibold text-primary underline decoration-primary/60 underline-offset-3">
          {match[2].trim()}
        </span>
        <span>{match[3]}</span>
      </>
    )
  }
  return byline
}

export default function PrincipalDeskSection({
  data,
  className = '',
}: PrincipalDeskSectionProps) {
  const {
    photo,
    photoAlt,
    eyebrow,
    title,
    byline,
    paragraphs = [],
    closingSalutation = 'Warm regards,',
    name,
    qualifications,
    badge = 'Principal',
  } = data || {}

  return (
    <section id="principal-message" className={`w-full bg-white py-14 sm:py-20 md:py-24 lg:py-28 ${className}`}>
      <Container>
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          {/* Principal Portrait Photo */}
          <Animate
            as="div"
            variant="fadeUp"
            className="relative w-64 sm:w-80 md:w-[350px] aspect-square rounded-[10px] sm:rounded-[10px] overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.12)] border-[10px] border-primary mb-8 sm:mb-10 bg-gray-50"
          >
            <OptimizedImage
              src={photo || '/assets/about/principal-desk-portrait.jpg'}
              alt={photoAlt || name || 'Principal Portrait'}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
            />
          </Animate>

          {/* Eyebrow Tag */}
          {eyebrow && (
            <Animate
              as="div"
              variant="fadeUp"
              delay={0.05}
              className="mb-2.5 sm:mb-3"
            >
              <span className="text-xs sm:text-[13px] font-bold text-muted tracking-[0.2em] uppercase">
                {eyebrow}
              </span>
            </Animate>
          )}

          {/* Message Heading */}
          {title && (
            <Animate
              as="h2"
              variant="fadeUp"
              delay={0.1}
              className="text-xl sm:text-2xl md:text-3xl lg:text-3xl font-bold text-primary tracking-tight leading-[1.25] mb-3 sm:mb-4 max-w-3xl"
            >
              {title}
            </Animate>
          )}

          {/* Byline Credentials */}
          {byline && (
            <Animate
              as="p"
              variant="fadeUp"
              delay={0.15}
              className="text-xs sm:text-[13px] text-muted font-medium tracking-wider uppercase mb-5 sm:mb-6"
            >
              {renderByline(byline)}
            </Animate>
          )}

          {/* Decorative Primary Divider */}
          <Animate
            as="div"
            variant="fadeUp"
            delay={0.2}
            className="w-12 sm:w-16 h-[2px] bg-primary mx-auto mb-8 sm:mb-10"
          />

          {/* Message Paragraphs */}
          {paragraphs.length > 0 && (
            <Animate
              as="div"
              variant="fadeUp"
              delay={0.25}
              className="space-y-6 sm:space-y-7 text-xs sm:text-[14px] md:text-[14.5px] leading-[1.8] sm:leading-[1.85] text-muted text-left sm:text-justify max-w-6xl"
            >
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </Animate>
          )}

          {/* Signature / Credentials Block */}
          <Animate
            as="div"
            variant="fadeUp"
            delay={0.3}
            className="mt-12 sm:mt-16 flex flex-col items-center text-center"
          >
            {closingSalutation && (
              <p className="text-xs sm:text-[13px] text-muted italic mb-2">
                {closingSalutation}
              </p>
            )}

            {name && (
              <h3 className="text-xl sm:text-2xl font-bold text-primary tracking-tight">
                {name}
              </h3>
            )}

            {qualifications && (
              <p className="text-xs  text-muted font-medium mt-2 mb-4">
                {qualifications}
              </p>
            )}

            {badge && (
              <span className="inline-block px-4 py-1 rounded-full bg-secondary/95 text-xs font-medium text-primary shadow-2xs">
                {badge}
              </span>
            )}
          </Animate>
        </div>
      </Container>
    </section>
  )
}
