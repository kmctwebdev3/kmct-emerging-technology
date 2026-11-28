'use client'

import React, { useEffect, useState } from 'react'
import type { HeadingMeta } from '@/lib/lexical/extractHeadings'

export function TableOfContents({
  headings,
  isMobile = false,
  className = ''
}: {
  headings: HeadingMeta[]
  isMobile?: boolean
  className?: string
}) {
  const [activeId, setActiveId] = useState<string>('')
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Find the topmost visible heading
        const visibleEntries = entries.filter((entry) => entry.isIntersecting)
        if (visibleEntries.length > 0) {
          setActiveId(visibleEntries[0].target.id)
        }
      },
      {
        rootMargin: '-100px 0px -60% 0px',
        threshold: 1.0,
      }
    )

    headings.forEach((h) => {
      const el = document.getElementById(h.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [headings])

  if (!headings.length) return null

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    setIsOpen(false)

    // Smooth scroll to element, accounting for fixed headers
    const element = document.getElementById(id)
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 120 // Offset for sticky header
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  // --- Mobile Accordion Layout ---
  if (isMobile) {
    return (
      <div className={`relative ${className}`}>
        {/* Sticky Trigger Pill */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between bg-white/90 backdrop-blur-md rounded-2xl p-3 shadow-sm border border-gray-100/80 transition-colors"
        >
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-primary">
            Table of Contents
          </span>
          <svg
            className={`w-5 h-5 text-primary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Dropdown Drawer */}
        <div
          className={`absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 origin-top ${isOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'
            }`}
        >
          <ul className="p-4 space-y-3 max-h-[60vh] overflow-y-auto">
            {headings.map((h, index) => {
              const isActive = activeId ? activeId === h.id : index === 0
              return (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    onClick={(e) => handleLinkClick(e, h.id)}
                    className="group flex items-center gap-3 text-sm transition-colors py-1"
                  >
                    <span
                      className={`w-2 h-2 rounded-xs shrink-0 transition-colors duration-200 ${isActive ? 'bg-primary' : 'bg-gray-200'
                        }`}
                    />
                    <span
                      className={`text-base font-normal transition-colors ${isActive ? 'text-primary font-medium' : 'text-muted'
                        }`}
                    >
                      {h.text}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    )
  }

  // --- Desktop Sidebar Layout ---
  return (
    <div className={`bg-white rounded-3xl p-8 shadow-sm border border-gray-100/80 mb-8 max-w-sm ${className}`}>
      {/* Title & Underline */}
      <div className="pb-3 mb-5 border-b border-gray-200/60">
        <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-primary w-fit">
          Contents
        </h3>
      </div>

      {/* Navigation List */}
      <ul className="space-y-3">
        {headings.map((h, index) => {
          const isActive = activeId ? activeId === h.id : index === 0

          return (
            <li key={h.id}>
              <a
                href={`#${h.id}`}
                onClick={(e) => handleLinkClick(e, h.id)}
                className="group flex items-center gap-3 text-sm transition-colors"
              >
                {/* Square Bullet Accent */}
                <span
                  className={`w-2 h-2 rounded-xs shrink-0 transition-colors duration-200 ${isActive
                      ? 'bg-primary'
                      : 'bg-gray-200 group-hover:bg-gray-300'
                    }`}
                />

                {/* Heading Text */}
                <span
                  className={`text-base font-normal transition-colors ${isActive
                      ? 'text-primary font-medium'
                      : 'text-muted hover:text-dark'
                    }`}
                >
                  {h.text}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}