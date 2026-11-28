'use client'

import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import { OptimizedImage } from '@/components/ui/image/OptimizedImage'

export interface ClubCardProps {
  title: string
  slug: string
  shortDescription: string
  cardImage?: any
  category?: string
  basePath?: string
  className?: string
}


export function ClubCard({
  title,
  slug,
  shortDescription,
  cardImage,
  basePath = '/clubs-and-associations',
  className = '',
}: ClubCardProps) {
  const imageUrl =
    typeof cardImage === 'object' && cardImage !== null && cardImage.url
      ? cardImage.url
      : typeof cardImage === 'string'
      ? cardImage
      : '/assets/about/about-fallback.png'

  return (
    <Link
      href={`${basePath}/${slug}`}
      className={`group bg-white rounded-[22px] sm:rounded-[26px] p-5 sm:p-6 border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between h-full ${className}`}
    >
      <div>
        {/* Card Image with Inset Padding */}
        <div className="relative aspect-[16/10] w-full rounded-[14px] sm:rounded-[18px] overflow-hidden mb-4 sm:mb-5 bg-gray-100">
          <OptimizedImage
            src={imageUrl}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Title */}
        <h3 className="text-lg sm:text-xl font-bold text-dark group-hover:text-primary transition-colors tracking-tight line-clamp-1 mb-1.5 sm:mb-2">
          {title}
        </h3>

        {/* Short Description */}
        <p className="text-xs sm:text-[13px] text-muted leading-relaxed line-clamp-3">
          {shortDescription}
        </p>
      </div>

      {/* Bottom Action Arrow Button at Bottom-Right */}
      <div className="flex justify-end pt-3 sm:pt-4 mt-auto">
        <span
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary text-white flex items-center justify-center group-hover:bg-[#401C2B] transition-all duration-200 shadow-2xs group-hover:scale-105 shrink-0"
          aria-hidden="true"
        >
          <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  )
}
