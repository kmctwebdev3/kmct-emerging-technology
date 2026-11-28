import React from 'react'
import Link from 'next/link'
import { FiArrowUpRight, FiArrowRight } from 'react-icons/fi'
import type { FooterPrimaryCTA } from '@/lib/globals/types'

export interface FooterCtaProps {
  cta?: FooterPrimaryCTA
  variant?: 'desktop' | 'mobile'
}

export function FooterCta({
  cta,
  variant = 'desktop',
}: FooterCtaProps) {
  const ctaLabel = cta?.label || 'Apply Now'
  const ctaHref = cta?.href || '/admission'
  const ctaTarget = cta?.target || '_self'

  if (variant === 'mobile') {
    return (
      <div className="space-y-3">
        <h4 className="text-base font-bold text-white tracking-tight">Stay Informed</h4>
        <p className="text-xs text-white/70 font-light">
          Subscribe for institutional admissions, updates & announcements.
        </p>
        <div className="pt-2">
          <Link
            href={ctaHref}
            target={ctaTarget}
            rel={ctaTarget === '_blank' ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center justify-between w-full max-w-[210px] bg-white text-[#222] font-semibold text-[13px] pl-5 pr-2.5 py-2.5 rounded-full hover:bg-white/95 transition-all shadow-sm group"
          >
            <span>{ctaLabel}</span>
            <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5">
              <FiArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Link
        href={ctaHref}
        target={ctaTarget}
        rel={ctaTarget === '_blank' ? 'noopener noreferrer' : undefined}
        className="inline-flex items-center gap-3 bg-white text-[#222] font-semibold text-[13px] pl-5 pr-2.5 py-2 rounded-full hover:bg-white/95 transition-all shadow-sm group"
      >
        <span>{ctaLabel}</span>
        <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <FiArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </Link>
    </div>
  )
}
