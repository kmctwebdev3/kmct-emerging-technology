import React from 'react'
import {
  FaInstagram,
  FaLinkedinIn,
  FaFacebookF,
  FaYoutube,
  FaWhatsapp,
  FaGlobe,
} from 'react-icons/fa'
import { FaXTwitter } from "react-icons/fa6";
import { FiMail, FiPhone } from 'react-icons/fi'
import type { SocialLinkDTO } from '@/lib/globals/types'

export interface FooterSocialsProps {
  socialLinks?: SocialLinkDTO[]
  variant?: 'desktop' | 'mobile'
}

export const FALLBACK_SOCIALS: SocialLinkDTO[] = [
  { platform: 'facebook', href: 'https://facebook.com' },
  { platform: 'twitter', href: 'https://twitter.com' },
  { platform: 'linkedin', href: 'https://linkedin.com' },
  { platform: 'instagram', href: 'https://instagram.com' },
]

export function getSocialIcon(platform: string, className = 'w-3.5 h-3.5') {
  switch (platform.toLowerCase()) {
    case 'facebook':
      return <FaFacebookF className={className} />
    case 'twitter':
      return <FaXTwitter className={className} />
    case 'linkedin':
      return <FaLinkedinIn className={className} />
    case 'instagram':
      return <FaInstagram className={className} />
    case 'youtube':
      return <FaYoutube className={className} />
    case 'whatsapp':
      return <FaWhatsapp className={className} />
    case 'email':
      return <FiMail className={className} />
    case 'phone':
      return <FiPhone className={className} />
    default:
      return <FaGlobe className={className} />
  }
}

export function getSocialLabel(platform: string) {
  switch (platform.toLowerCase()) {
    case 'facebook':
      return 'Facebook'
    case 'twitter':
      return 'Twitter'
    case 'linkedin':
      return 'LinkedIn'
    case 'instagram':
      return 'Instagram'
    case 'youtube':
      return 'YouTube'
    case 'whatsapp':
      return 'WhatsApp'
    default:
      return platform
  }
}

export function FooterSocials({
  socialLinks = [],
  variant = 'desktop',
}: FooterSocialsProps) {
  const list = socialLinks.length > 0 ? socialLinks : FALLBACK_SOCIALS

  if (variant === 'mobile') {
    return (
      <div className="flex items-center gap-3">
        {list.map((social, idx) => {
          const label = getSocialLabel(social.platform)
          return (
            <a
              key={`${social.platform}-${idx}`}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              aria-label={`Follow KMCT on ${label}`}
            >
              {getSocialIcon(social.platform, 'w-4 h-4')}
            </a>
          )
        })}
      </div>
    )
  }

  // Desktop layout (Column 4)
  return (
    <div className="col-span-2">
      <h4 className="text-sm font-semibold text-white mb-5 tracking-tight">Follow us</h4>
      <ul className="space-y-3.5 text-[13px] text-white/75 font-light">
        {list.map((social, idx) => {
          const label = getSocialLabel(social.platform)
          return (
            <li key={`${social.platform}-${idx}`}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 hover:text-white transition-colors capitalize"
                aria-label={`Follow KMCT on ${label}`}
              >
                <span className="shrink-0">{getSocialIcon(social.platform)}</span>
                <span>{label}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
