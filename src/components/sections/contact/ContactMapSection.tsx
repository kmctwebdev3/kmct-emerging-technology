import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import { MdNearMe } from 'react-icons/md'
import type { ContactPageData } from '@/template/contact/types'

interface ContactMapSectionProps {
  data: ContactPageData['map']
}

export default function ContactMapSection({ data }: ContactMapSectionProps) {
  if (!data) return null;

  const mapEmbedUrl = data.embedUrl || `https://maps.google.com/maps?q=${encodeURIComponent(data.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`
  const mapDirectionsUrl = data.directionsUrl || `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(data.address)}`

  return (
    <section className="relative w-full h-100 md:h-112 lg:h-125 overflow-hidden bg-gray-100">
      {/* Loading Skeleton (visible behind the iframe while it loads) */}
      <div className="absolute inset-0 bg-gray-200 animate-pulse z-0" />

      {/* Map Background */}
      <iframe
        src={mapEmbedUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen={false}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 z-10"
        title="Location Map"
      />

      {/* Very subtle overlay to ensure card contrast */}
      <div className="absolute inset-0 bg-white/10 pointer-events-none z-[15]" />

      <Container className="relative h-full flex items-center pointer-events-none">
        {/* Floating Info Card */}
        <Animate as="div" variant="fadeRight" className="relative z-20 w-full max-w-85 md:max-w-95 bg-white rounded-2xl shadow-2xl p-6 md:p-8 pointer-events-auto">
          <h3 className="text-lg md:text-xl font-bold text-primary mb-2">
            {data.heading}
          </h3>
          <p className="text-muted text-sm leading-relaxed mb-6">
            {data.address}
          </p>
          <a
            href={mapDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary/80 hover:text-primary font-semibold transition-colors text-sm"
          >
            Get Directions
            <MdNearMe className="w-4 h-4" />
          </a>
        </Animate>
      </Container>
    </section>
  )
}
