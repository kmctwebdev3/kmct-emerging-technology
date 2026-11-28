import { describe, it, expect } from 'vitest'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import AnimatedCounter, { parseStatValue } from '@/components/animations/AnimatedCounter'
import FrontendTemplate from '@/app/(frontend)/template'
import AboutStatsSection from '@/components/sections/aboutUs/AboutStatsSection'

describe('parseStatValue utility', () => {
  it('parses numbers with plus suffix correctly', () => {
    const result = parseStatValue('25+')
    expect(result.isNumeric).toBe(true)
    expect(result.target).toBe(25)
    expect(result.suffix).toBe('+')
    expect(result.prefix).toBe('')
    expect(result.hasCommas).toBe(false)
  })

  it('parses percentage values correctly', () => {
    const result = parseStatValue('100%')
    expect(result.isNumeric).toBe(true)
    expect(result.target).toBe(100)
    expect(result.suffix).toBe('%')
    expect(result.prefix).toBe('')
  })

  it('parses comma-separated thousands correctly', () => {
    const result = parseStatValue('10,000+')
    expect(result.isNumeric).toBe(true)
    expect(result.target).toBe(10000)
    expect(result.hasCommas).toBe(true)
    expect(result.suffix).toBe('+')
  })

  it('parses currency and letter prefixes/suffixes correctly', () => {
    const result = parseStatValue('₹12 LPA')
    expect(result.isNumeric).toBe(true)
    expect(result.target).toBe(12)
    expect(result.prefix).toBe('₹')
    expect(result.suffix).toBe(' LPA')
  })

  it('parses decimal ratings correctly', () => {
    const result = parseStatValue('4.8/5')
    expect(result.isNumeric).toBe(true)
    expect(result.target).toBe(4.8)
    expect(result.decimals).toBe(1)
    expect(result.suffix).toBe('/5')
  })

  it('gracefully handles non-numeric strings', () => {
    const result = parseStatValue('A++')
    expect(result.isNumeric).toBe(false)
    expect(result.raw).toBe('A++')
  })

  it('gracefully handles empty/null inputs', () => {
    const result = parseStatValue(null)
    expect(result.isNumeric).toBe(false)
  })

  it('handles raw number inputs', () => {
    const result = parseStatValue(500)
    expect(result.isNumeric).toBe(true)
    expect(result.target).toBe(500)
  })
})

describe('AnimatedCounter Component', () => {
  it('renders initial SSR string with tabular-nums and accessibility label', () => {
    const html = renderToStaticMarkup(
      React.createElement(AnimatedCounter, { value: '25+', delay: 0.1, duration: 2, className: 'text-primary' })
    )
    expect(html).toContain('tabular-nums')
    expect(html).toContain('25+')
    expect(html).toContain('aria-label="25+"')
  })

  it('renders non-numeric stat values safely without throwing', () => {
    const html = renderToStaticMarkup(
      React.createElement(AnimatedCounter, { value: 'NAAC A++' })
    )
    expect(html).toContain('NAAC A++')
  })
})

describe('AboutStatsSection Component', () => {
  const mockStats = [
    { id: 'stat-years', value: '25+', label: 'Years of Academic Excellence' },
    { id: 'stat-students', value: '5000+', label: 'Successful Engineers Graduated' },
    { id: 'stat-placement', value: '100%', label: 'Placement Assistance' },
    { id: 'stat-labs', value: '50+', label: 'Advanced Labs & MoUs' },
  ]

  it('renders all stat counters inside responsive grid', () => {
    const html = renderToStaticMarkup(
      React.createElement(AboutStatsSection, { stats: mockStats })
    )
    expect(html).toContain('25+')
    expect(html).toContain('5000+')
    expect(html).toContain('100%')
    expect(html).toContain('50+')
    expect(html).toContain('Years of Academic Excellence')
    expect(html).toContain('Successful Engineers Graduated')
    expect(html).toContain('Placement Assistance')
    expect(html).toContain('Advanced Labs &amp; MoUs')
    expect(html).toContain('tabular-nums')
  })

  it('returns null when stats array is empty or undefined', () => {
    const htmlEmpty = renderToStaticMarkup(
      React.createElement(AboutStatsSection, { stats: [] })
    )
    expect(htmlEmpty).toBe('')

    const htmlUndef = renderToStaticMarkup(
      React.createElement(AboutStatsSection, {})
    )
    expect(htmlUndef).toBe('')
  })
})

describe('FrontendTemplate Component', () => {
  it('renders child page content wrapped in animation container', () => {
    const html = renderToStaticMarkup(
      React.createElement(
        FrontendTemplate,
        null,
        React.createElement('div', { id: 'test-page' }, 'Hello KMCT')
      )
    )
    expect(html).toContain('id="test-page"')
    expect(html).toContain('Hello KMCT')
  })
})
