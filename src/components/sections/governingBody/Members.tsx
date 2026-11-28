import { OptimizedImage } from '@/components/ui/image/OptimizedImage'
import Container from '@/components/layout/Container'
import { Animate, Stagger } from '@/components/animations'
import type { GoverningBodyMembersData } from '@/template/governing-body/types'

export interface MembersProps {
  data: GoverningBodyMembersData
}

export default function Members({ data }: MembersProps) {
  return (
    <section className="relative w-full overflow-hidden bg-background py-16 md:py-24">
      <Container>
        {/* Header Section */}
        <div className="flex flex-col items-center justify-center text-center mx-auto mb-16">
          <Animate as="h2" variant="fadeUp" className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6 max-w-4xl mx-auto">
            {data.heading}
          </Animate>
          {data.description && (
            <Animate as="p" variant="fadeUp" delay={0.1} className="text-muted text-sm md:text-base leading-relaxed max-w-6xl mx-auto">
              {data.description}
            </Animate>
          )}
        </div>

        {/* Members Grid */}
        {data.members && data.members.length > 0 && (
          <Stagger
            trigger="view"
            staggerChildren={0.1}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
          >
            {data.members.map((member) => (
              <Animate
                key={member.id}
                as="div"
                variant="fadeUp"
                className="group relative flex flex-col rounded-xl overflow-hidden bg-background border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                {/* Image Container */}
                <div className="relative w-full aspect-5/4 overflow-hidden bg-gray-100">
                  {member.image ? (
                    <OptimizedImage
                      src={member.image}
                      alt={member.imageAlt || member.name}
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                      No Image
                    </div>
                  )}
                </div>

                {/* Content Block */}
                <div className="bg-primary p-4 md:p-5 flex flex-col items-center justify-center text-center">
                  <h3 className="text-white font-bold text-sm md:text-base mb-1 truncate w-full">
                    {member.name}
                  </h3>
                  <p className="text-white/80 text-xs md:text-sm font-medium truncate w-full">
                    {member.role}
                  </p>
                </div>
              </Animate>
            ))}
          </Stagger>
        )}
      </Container>
    </section>
  )
}
