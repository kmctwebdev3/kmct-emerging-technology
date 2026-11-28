import React from 'react'
import Link from 'next/link'
import type { FooterLinkDTO } from '@/lib/globals/types'

export interface FooterBottomBarProps {
  copyrightText: string
  legalLinks?: FooterLinkDTO[]
}

export const FALLBACK_LEGAL_LINKS: FooterLinkDTO[] = [
  { label: 'Terms and Condition', href: '/terms-and-conditions', target: '_self' },
  { label: 'Privacy Policy', href: '/privacy-policy', target: '_self' },
]

export function FooterBottomBar({
  copyrightText,
  legalLinks = [],
}: FooterBottomBarProps) {
  const links = legalLinks.length > 0 ? legalLinks : FALLBACK_LEGAL_LINKS

  return (
    <div className="mt-16 md:mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11.5px] text-white/60 font-light">
      <p>{copyrightText}</p>

      {links.length > 0 && (
        <nav aria-label="Legal Links" className="flex flex-wrap items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              target={link.target || '_self'}
              rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
              className="hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  )
}
