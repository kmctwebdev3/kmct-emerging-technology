import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import defaultLogo from '@/assets/logo/logo.jpg'

export interface FooterBrandProps {
  logoUrl?: string | null
  brandName?: string
  description?: string
}

const DEFAULT_DESCRIPTION =
  'KMCT Group of Institutions is a premier educational group committed to academic excellence, innovative learning, research, and holistic development across engineering, technology, management, and allied disciplines.'

export function FooterBrand({
  logoUrl,
  brandName = 'KMCT Group of Institutions',
  description,
}: FooterBrandProps) {
  const displayDescription = description?.trim() || DEFAULT_DESCRIPTION
  const logoSrc = logoUrl || defaultLogo
  const isString = typeof logoSrc === 'string'

  const logoElement = (
    <Link
      href="/"
      aria-label={brandName}
    >
      <Image
        src={logoSrc}
        alt={brandName}
        {...(isString
          ? { width: 360, height: 90 }
          : { sizes: '(max-width: 768px) 240px, 320px' })}
        className="h-10 md:h-12 w-auto object-contain mb-2"
        priority={false}
      />
    </Link>
  )

  return (
    <div>
      {/* Desktop Layout */}
      <div className="hidden lg:grid grid-cols-12 gap-12 items-center">
        <div className="col-span-5 xl:col-span-4">
          {logoElement}
        </div>
        <div className="col-span-7 xl:col-span-8">
          <p className="text-[12.5px] xl:text-[13px] leading-[1.8] text-white/80 font-light text-justify break-words">
            {displayDescription}
          </p>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="block lg:hidden space-y-4">
        {logoElement}
        <p className="text-[13px] leading-relaxed text-white/80 font-light break-words">
          {displayDescription}
        </p>
      </div>
    </div>
  )
}
