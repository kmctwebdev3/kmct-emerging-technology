'use client'

import { useMemo } from 'react'
import Container from '@/components/layout/Container'
import { OptimizedImage } from '@/components/ui/image/OptimizedImage'
import { useImageLightbox } from '@/hooks/useimagelightbox'
import { Animate } from '@/components/animations'
import type { LightboxImage } from '@/types/LightboxImage.type'
import { HiOutlinePhotograph } from 'react-icons/hi'

export interface GalleryItem {
  id: string
  title?: string
  description?: string
  image: any
}

export interface GalleryGridProps {
  items: GalleryItem[]
  categories?: any[]
  activeCategory?: string
  className?: string
}

function resolveMediaUrl(media: any): string {
  if (!media) return ''
  if (typeof media === 'string') return media
  if (typeof media === 'object' && media !== null) {
    if (typeof media.url === 'string' && media.url) return media.url
    if (typeof media.src === 'string' && media.src) return media.src
    if (typeof media.filename === 'string' && media.filename) {
      return `/api/media/file/${media.filename}`
    }
  }
  return ''
}

function resolveMediaAlt(media: any, fallback = 'Gallery Photo'): string {
  if (!media || typeof media === 'string') return fallback
  if (typeof media === 'object' && media !== null) {
    if (typeof media.alt === 'string' && media.alt.trim()) return media.alt.trim()
  }
  return fallback
}

export function GalleryGrid({ items, className = '' }: GalleryGridProps) {
  const lightboxImages: LightboxImage[] = useMemo(
    () =>
      (items || []).map((item, idx) => ({
        src: resolveMediaUrl(item.image),
        alt: resolveMediaAlt(item.image, item.title || `Photo ${idx + 1}`),
        title: item.title || `Photo ${idx + 1}`,
        subtitle: item.description,
      })),
    [items],
  )

  const { open, Lightbox } = useImageLightbox(lightboxImages)

  if (!items || items.length === 0) {
    return (
      <Container className={className}>
        <div className="text-center py-16 px-6 bg-gray-50/75 rounded-3xl border border-gray-100 max-w-md mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3.5">
            <HiOutlinePhotograph className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-dark mb-1">No Photos in This Album</h3>
          <p className="text-muted text-xs sm:text-sm">Photos will appear here once added to this album.</p>
        </div>
      </Container>
    )
  }

  return (
    <>
      <Container className={className}>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
          {items.map((item, index) => {
            const url = resolveMediaUrl(item.image)
            const alt = resolveMediaAlt(item.image, item.title || `Photo ${index + 1}`)

            return (
              <Animate
                key={item.id || `photo-${index}`}
                variant="fadeUp"
                delay={0.03 * (index % 8)}
                duration={0.4}
              >
                <div
                  onClick={() => open(index)}
                  className="group relative overflow-hidden bg-gray-100 aspect-4/3 shadow-2xs hover:shadow-lg transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      open(index)
                    }
                  }}
                  aria-label={`Enlarge photo ${index + 1}${item.title ? `: ${item.title}` : ''}`}
                >
                  <OptimizedImage
                    src={url}
                    alt={alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  {/* Dark overlay on hover */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  {/* Caption on hover */}
                  {item.title && (
                    <div className="absolute bottom-3 left-3 right-3 text-left opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0 pointer-events-none">
                      <p className="text-white font-semibold text-xs sm:text-sm line-clamp-1 drop-shadow-sm">
                        {item.title}
                      </p>
                      {item.description && (
                        <p className="text-white/80 text-[11px] line-clamp-1 mt-0.5 font-light">
                          {item.description}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </Animate>
            )
          })}
        </div>
      </Container>

      <Lightbox />
    </>
  )
}
export default GalleryGrid
