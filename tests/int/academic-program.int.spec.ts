import { describe, it, expect } from 'vitest'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { academicProgramFields } from '@/template/academicprogram/fields'
import { resolveAcademicProgramData } from '@/template/academicprogram/resolve'
import AcademicProgramDimensionsSection from '@/components/sections/academicprogram/AcademicProgramDimensionsSection'
import AcademicProgramRecruitersSection from '@/components/sections/academicprogram/AcademicProgramRecruitersSection'
import { CHARACTER_LIMITS } from '@/lib/constants/limits'

describe('Academic Program Template Fields & Card Options', () => {
  it('defines card array fields for dimensions, outcomes, curriculum, and recruiters', () => {
    const fields = academicProgramFields.fields as any[]
    
    // Find groups
    const dimensionsGroup = fields.find((f) => f.name === 'dimensions')
    expect(dimensionsGroup).toBeDefined()
    const dimensionsCards = dimensionsGroup.fields.find((f: any) => f.name === 'dimensions' && f.type === 'array')
    expect(dimensionsCards).toBeDefined()

    const outcomesGroup = fields.find((f) => f.name === 'outcomes')
    expect(outcomesGroup).toBeDefined()
    const posCards = outcomesGroup.fields.find((f: any) => f.name === 'pos' && f.type === 'array')
    const psosCards = outcomesGroup.fields.find((f: any) => f.name === 'psos' && f.type === 'array')
    const peosCards = outcomesGroup.fields.find((f: any) => f.name === 'peos' && f.type === 'array')
    expect(posCards).toBeDefined()
    expect(psosCards).toBeDefined()
    expect(peosCards).toBeDefined()

    const curriculumGroup = fields.find((f) => f.name === 'curriculum')
    expect(curriculumGroup).toBeDefined()
    const schemesCards = curriculumGroup.fields.find((f: any) => f.name === 'schemes' && f.type === 'array')
    expect(schemesCards).toBeDefined()

    const recruitersGroup = fields.find((f) => f.name === 'recruiters')
    expect(recruitersGroup).toBeDefined()
    const recruitersCards = recruitersGroup.fields.find((f: any) => f.name === 'recruiters' && f.type === 'array')
    expect(recruitersCards).toBeDefined()
  })

  it('enforces character limits across titles, eyebrows, descriptions, and cards', () => {
    const fields = academicProgramFields.fields as any[]

    const overview = fields.find((f) => f.name === 'overview')
    expect(overview.fields.find((f: any) => f.name === 'eyebrow').maxLength).toBe(CHARACTER_LIMITS.EYEBROW)
    expect(overview.fields.find((f: any) => f.name === 'title').maxLength).toBe(CHARACTER_LIMITS.TITLE)
    expect(overview.fields.find((f: any) => f.name === 'imageAlt').maxLength).toBe(CHARACTER_LIMITS.IMAGE_ALT)
    expect(overview.fields.find((f: any) => f.name === 'ctaText').maxLength).toBe(CHARACTER_LIMITS.BUTTON)

    const dimensions = fields.find((f) => f.name === 'dimensions')
    expect(dimensions.fields.find((f: any) => f.name === 'eyebrow').maxLength).toBe(CHARACTER_LIMITS.EYEBROW)
    expect(dimensions.fields.find((f: any) => f.name === 'title').maxLength).toBe(CHARACTER_LIMITS.TITLE)
    expect(dimensions.fields.find((f: any) => f.name === 'description').maxLength).toBe(CHARACTER_LIMITS.DESCRIPTION)
    
    const dimCard = dimensions.fields.find((f: any) => f.name === 'dimensions').fields
    expect(dimCard.find((f: any) => f.name === 'title').maxLength).toBe(CHARACTER_LIMITS.CARD_TITLE)
    expect(dimCard.find((f: any) => f.name === 'description').maxLength).toBe(CHARACTER_LIMITS.CARD_DESCRIPTION)

    const syllabus = fields.find((f) => f.name === 'syllabus')
    expect(syllabus.fields.find((f: any) => f.name === 'cardTitle').maxLength).toBe(CHARACTER_LIMITS.CARD_TITLE)
    expect(syllabus.fields.find((f: any) => f.name === 'cardDescription').maxLength).toBe(CHARACTER_LIMITS.CARD_DESCRIPTION)
  })

  it('resolves custom cards from overrides into structured page data', () => {
    const resolved = resolveAcademicProgramData({
      academicprogram: {
        dimensions: {
          dimensions: [
            {
              number: '01',
              title: 'Custom Dimension',
              description: 'Custom description for dimension',
              tags: [{ tag: 'REACT' }, { tag: 'NODE' }],
            },
          ],
        },
      },
    })

    expect(resolved.dimensions.dimensions).toHaveLength(1)
    expect(resolved.dimensions.dimensions[0].title).toBe('Custom Dimension')
    expect(resolved.dimensions.dimensions[0].tags).toEqual(['REACT', 'NODE'])
  })
})

describe('AcademicProgramDimensionsSection Component', () => {
  it('renders section description visible on mobile (not hidden with hidden lg:block)', () => {
    const mockData = {
      eyebrow: '— CORE FOCUS',
      title: 'Key Dimensions',
      description: 'Mobile visible training experience description.',
      dimensions: [
        {
          id: '1',
          number: '01',
          title: 'Cloud Systems',
          description: 'Cloud native computing description.',
          tags: ['AWS', 'GCP'],
          icon: 'cpu',
        },
      ],
    }

    const html = renderToStaticMarkup(
      React.createElement(AcademicProgramDimensionsSection, { data: mockData })
    )

    // Description must be rendered
    expect(html).toContain('Mobile visible training experience description.')
    // Must NOT have 'hidden lg:block' class on the description
    expect(html).not.toContain('hidden lg:block')
  })
})

describe('AcademicProgramRecruitersSection Component', () => {
  it('renders entered title, description, and custom recruiters without hardcoded text or mobile-only blocks', () => {
    const mockData = {
      title: 'Our Elite Hiring Partners',
      description: 'Global brands actively recruiting our tech graduates.',
      recruiters: [
        { id: '1', name: 'Google' },
        { id: '2', name: 'Microsoft' },
        { id: '3', name: 'Custom Startup Tech', logo: { url: '/media/startup.png', alt: 'Startup' } },
      ],
    }

    const html = renderToStaticMarkup(
      React.createElement(AcademicProgramRecruitersSection, { data: mockData as any })
    )

    // Entered title & description must be rendered
    expect(html).toContain('Our Elite Hiring Partners')
    expect(html).toContain('Global brands actively recruiting our tech graduates.')

    // All custom recruiters must be rendered
    expect(html).toContain('Google')
    expect(html).toContain('Microsoft')
    expect(html).toContain('Custom Startup Tech')

    // Must NOT contain hardcoded mobile title or arbitrary fallback
    expect(html).not.toContain('• ACCREDITED FRAMEWORK')
    expect(html).not.toContain('block lg:hidden')
  })
})
