import { describe, expect, it, vi } from 'vitest'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import SiteHeader from '@/components/layout/SiteHeader'
import type { SiteHeaderData } from '@/lib/globals/types'

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}))

vi.mock('next/image', () => ({
  default: (props: Record<string, unknown>) => {
    const src =
      typeof props.src === 'object' && props.src !== null && 'src' in props.src
        ? String((props.src as { src: string }).src)
        : String(props.src ?? '')
    return React.createElement('img', {
      src,
      alt: String(props.alt ?? ''),
      className: typeof props.className === 'string' ? props.className : undefined,
      width: props.width,
      height: props.height,
    })
  },
}))

describe('SiteHeader Responsive Layout', () => {
  const headerData: SiteHeaderData = {
    siteName: 'KMCT Institute of Emerging Technology and Management',
    logo: '/logo.png',
    navigation: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Academics', href: '/academics' },
      { label: 'Contact', href: '/contact' },
    ],
    utilityLinks: [
      { label: 'Downloads', href: '/downloads', target: '_self' },
      { label: 'Grievance', href: '/grievance', target: '_self' },
    ],
    accreditationBadge: {
      enabled: true,
      title: 'ISO 9001:2015',
      subtitle: 'Accredited',
    },
    primaryCTA: {
      label: 'Apply Now',
      href: '/admission',
      target: '_self',
    },
  }

  it('renders a compact mobile header bar with reduced responsive logo and staggered menu button', () => {
    const html = renderToStaticMarkup(React.createElement(SiteHeader, { data: headerData }))

    expect(html).toContain('src="/logo.png"')
    expect(html).toContain('min-w-0 flex-1')
    expect(html).toContain('h-12 sm:h-12 md:h-14 xl:h-14 w-auto max-w-full')
    expect(html).toContain('xl:max-w-[420px]')
    expect(html).toContain('xl:hidden shrink-0 text-primary')
    expect(html).toContain('aria-label="Open navigation menu"')
    expect(html).toContain('aria-controls="mobile-navigation-drawer"')
    expect(html).toContain('border-b border-gray-200 xl:border-none')
  })

  it('aligns desktop navigation padding and renders primary CTA and utility links', () => {
    const html = renderToStaticMarkup(React.createElement(SiteHeader, { data: headerData }))

    expect(html).toContain('aria-label="Main navigation"')
    expect(html).toContain('Downloads')
    expect(html).toContain('ISO 9001:2015')
    expect(html).toContain('Apply Now')
    expect(html).not.toContain('bg-primary-light')
    expect(html).not.toContain('border-primary-light')
  })

  it('falls back to default logo cleanly when CMS logo is absent', () => {
    const html = renderToStaticMarkup(
      React.createElement(SiteHeader, { data: { ...headerData, logo: null } }),
    )

    expect(html).toContain('KMCT Institute of Emerging Technology and Management')
    expect(html).toContain('object-contain object-left')
  })
})
