import React from 'react'
import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi'
import type { ContactInfoDTO } from '@/lib/globals/types'

export interface FooterContactProps {
  contactInfo?: ContactInfoDTO
  variant?: 'desktop' | 'mobile'
}

export function FooterContact({
  contactInfo = {},
  variant = 'desktop',
}: FooterContactProps) {
  const { address, email, phone } = contactInfo
  const hasInfo = Boolean(address || email || phone)

  if (!hasInfo) return null

  if (variant === 'mobile') {
    return (
      <div className="space-y-2.5 text-xs text-white/70 font-light leading-relaxed pt-2">
        {address && (
          <div className="flex items-start gap-2.5">
            <FiMapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-white/80" />
            <span>{address}</span>
          </div>
        )}
        {phone && (
          <div className="flex items-center gap-2.5">
            <FiPhone className="w-3.5 h-3.5 shrink-0 text-white/80" />
            <a href={`tel:${phone.replace(/[^0-9+]/g, '')}`} className="hover:text-white transition-colors">
              Admissions: {phone}
            </a>
          </div>
        )}
        {email && (
          <div className="flex items-center gap-2.5">
            <FiMail className="w-3.5 h-3.5 shrink-0 text-white/80" />
            <a href={`mailto:${email}`} className="hover:text-white transition-colors">
              {email}
            </a>
          </div>
        )}
      </div>
    )
  }

  // Desktop presentation - placed directly underneath the Apply Now button
  return (
    <div className="pt-5 border-t border-white/10 space-y-3 text-[12.5px] text-white/75 font-light leading-relaxed">
      {phone && (
        <div className="flex items-center gap-3">
          <FiPhone className="w-4 h-4 shrink-0 text-white/80" />
          <a
            href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
            className="hover:text-white transition-colors"
          >
            Admissions: {phone}
          </a>
        </div>
      )}
      {email && (
        <div className="flex items-center gap-3">
          <FiMail className="w-4 h-4 shrink-0 text-white/80" />
          <a
            href={`mailto:${email}`}
            className="hover:text-white transition-colors"
          >
            {email}
          </a>
        </div>
      )}
      {address && (
        <div className="flex items-start gap-3">
          <FiMapPin className="w-4 h-4 mt-0.5 shrink-0 text-white/80" />
          <span>{address}</span>
        </div>
      )}
    </div>
  )
}
