'use client'

import React from 'react'
import { OptimizedImage } from '@/components/ui/image'
import type { FacultyItemData } from './types'
import { FiMail, FiArrowRight } from 'react-icons/fi'

interface FacultyCardProps {
  faculty: FacultyItemData
}

export function FacultyCard({ faculty }: FacultyCardProps) {
  const { name, designation, departmentName, imageUrl, imageAlt, email, specialization, pdfUrl } = faculty

  // Generate initials for placeholder avatar if no image is uploaded
  const initials = name
    ? name
      .replace(/^(Dr\.|Prof\.|Mr\.|Mrs\.|Ms\.)\s+/i, '')
      .split(' ')
      .map((n) => n[0])
      .filter(Boolean)
      .slice(0, 2)
      .join('')
      .toUpperCase()
    : 'FM'

  return (
    <article className="group relative flex flex-col h-full bg-background rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_28px_rgba(74,21,37,0.09)] transition-all duration-300 overflow-hidden hover:-translate-y-1">
      {/* Photo Frame */}
      <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-primary/10 to-secondary overflow-hidden">
        {imageUrl ? (
          <OptimizedImage
            src={imageUrl}
            alt={imageAlt || name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-primary/70 bg-secondary">
            <span className="text-3xl font-extrabold tracking-wider font-sans">{initials}</span>
            <span className="text-[11px] font-medium tracking-widest uppercase mt-1 text-primary/50">
              KMCT Faculty
            </span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-5 sm:p-5.5 flex flex-col flex-1 justify-between">
        <div>
          {/* Faculty Name */}
          <h3 className="font-bold text-[16px] sm:text-[17px] text-dark tracking-tight leading-snug group-hover:text-primary transition-colors line-clamp-1">
            {name}
          </h3>

          {/* Designation */}
          <p className="text-xs sm:text-[13px] text-muted font-normal mt-1 line-clamp-1">
            {designation}
          </p>

          {/* Department Pill Badge */}
          {departmentName && (
            <div className="mt-3">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-secondary text-primary border border-secondary max-w-full truncate">
                {departmentName}
              </span>
            </div>
          )}

          {/* Area of Specialization */}
          {specialization && (
            <p className="mt-3 text-[11.5px] text-muted leading-relaxed line-clamp-2">
              <span className="font-semibold text-dark/90">Specialized : </span>
              {specialization}
            </p>
          )}
        </div>

        {/* Card Footer / Action Links */}
        <div className="mt-5 pt-3.5 border-t border-gray-100 flex items-center justify-between gap-2">
          {/* Email Link */}
          {email ? (
            <a
              href={`mailto:${email}`}
              className="text-[11.5px] text-muted hover:text-primary transition-colors truncate max-w-[140px] sm:max-w-[170px] inline-flex items-center gap-1.5"
              title={email}
            >
              <FiMail className="w-3.5 h-3.5 flex-shrink-0 text-muted/70 group-hover:text-primary transition-colors" />
              <span className="truncate">{email}</span>
            </a>
          ) : (
            <span className="text-[11px] text-muted/60 italic">KMCT Engineering</span>
          )}

          {/* View Profile PDF Button */}
          {pdfUrl ? (
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-primary hover:bg-primary/80 text-white text-[11px] font-medium transition-all shadow-sm hover:shadow active:scale-95 whitespace-nowrap"
            >
              <span>View Profile</span>
              <FiArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
            </a>
          ) : (
            <span
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-secondary text-primary/70 text-[11px] font-medium whitespace-nowrap opacity-80 cursor-default"
              title="Profile PDF not available"
            >
              <span>View Profile</span>
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
