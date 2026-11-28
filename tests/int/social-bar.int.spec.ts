import { describe, it, expect } from 'vitest'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import SocialBar from '@/components/layout/SocialBar'
import type { SiteSettingsData } from '@/lib/globals/types'

describe('SocialBar Component', () => {
  const mockSettings: SiteSettingsData = {
    siteName: 'KMCT College of Engineering',
    logo: null,
    favicon: null,
    rootPage: null,
    contact: {
      phone: '+91 98765 43210',
      email: 'admissions@kmct.edu.in',
      virtualTourUrl: 'https://tour.kmct.edu.in',
    },
    socialProfiles: {
      whatsapp: '+919876543210',
    },
    globalActions: {
      primaryCTA: null,
      floatingActions: [],
    },
  }

  it('renders a floating bar with bg-primary styling', () => {
    const html = renderToStaticMarkup(React.createElement(SocialBar, { settings: mockSettings }))
    expect(html).toContain('bg-primary')
    expect(html).toContain('rounded-lg')
    expect(html).toContain('fixed right-2')
  })

  it('renders all 4 items in exact order: Phone, Email, WhatsApp, 360° Virtual Tour', () => {
    const html = renderToStaticMarkup(React.createElement(SocialBar, { settings: mockSettings }))
    
    // Check all hrefs are present
    expect(html).toContain('tel:+919876543210')
    expect(html).toContain('mailto:admissions@kmct.edu.in')
    expect(html).toContain('https://wa.me/919876543210')
    expect(html).toContain('https://tour.kmct.edu.in')

    // Check order: Phone -> Email -> WhatsApp -> 360
    const phoneIdx = html.indexOf('tel:+919876543210')
    const emailIdx = html.indexOf('mailto:admissions@kmct.edu.in')
    const whatsappIdx = html.indexOf('https://wa.me/919876543210')
    const tourIdx = html.indexOf('https://tour.kmct.edu.in')

    expect(phoneIdx).toBeLessThan(emailIdx)
    expect(emailIdx).toBeLessThan(whatsappIdx)
    expect(whatsappIdx).toBeLessThan(tourIdx)
  })

  it('renders 360° virtual tour item with 360 text and label', () => {
    const html = renderToStaticMarkup(React.createElement(SocialBar, { settings: mockSettings }))
    expect(html).toContain('360°')
    expect(html).toContain('360° Virtual Tour')
  })

  it('falls back gracefully when settings are empty', () => {
    const html = renderToStaticMarkup(React.createElement(SocialBar, {}))
    expect(html).toContain('bg-primary')
    expect(html).toContain('360°')
    expect(html).toContain('#virtual-tour')
  })
})
