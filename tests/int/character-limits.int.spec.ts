import { describe, it, expect } from 'vitest'
import { CHARACTER_LIMITS, getLimitByFieldName } from '@/lib/constants/limits'
import { validateText } from '@/template/shared/validators'
import { validateNavLabel } from '@/globals/SiteHeader'
import { validateRequiredText, validateOptionalText } from '@/globals/SiteFooter'
import { formatSeedTitle } from '@/scripts/seed'
import { pageFixtures } from '@/scripts/fixtures/pages'
import { admissionDefaults } from '@/template/admission/defaults'
import { createHeroFields, createEventsFields, getWhyKIICFields } from '@/template/shared/fields'
import { templateFields } from '@/template/registry'
import { Pages } from '@/collections/Pages'

describe('Character Limits Enforcement & Validation', () => {
  describe('Authoritative Character Limit Constants', () => {
    it('strictly adheres to the requirements specification', () => {
      expect(CHARACTER_LIMITS.TITLE).toBe(50)
      expect(CHARACTER_LIMITS.SUBTITLE).toBe(70)
      expect(CHARACTER_LIMITS.EYEBROW).toBe(30)
      expect(CHARACTER_LIMITS.DESCRIPTION).toBe(250)
      expect(CHARACTER_LIMITS.CARD_TITLE).toBe(35)
      expect(CHARACTER_LIMITS.CARD_DESCRIPTION).toBe(120)
      expect(CHARACTER_LIMITS.STAT_VALUE).toBe(15)
      expect(CHARACTER_LIMITS.STAT_LABEL).toBe(35)
      expect(CHARACTER_LIMITS.IMAGE_ALT).toBe(100)
      expect(CHARACTER_LIMITS.BUTTON).toBe(20)
      expect(CHARACTER_LIMITS.FAQ_QUESTION).toBe(120)
      expect(CHARACTER_LIMITS.FAQ_ANSWER).toBe(500)
    })
  })

  describe('Field Name Purpose Resolver (getLimitByFieldName)', () => {
    it('correctly maps title fields to 50 chars', () => {
      expect(getLimitByFieldName('title')).toBe(50)
      expect(getLimitByFieldName('heroTitle')).toBe(50)
      expect(getLimitByFieldName('sectionTitle')).toBe(50)
      expect(getLimitByFieldName('pageTitle')).toBe(50)
    })

    it('correctly maps subtitle and tagline fields to 70 chars', () => {
      expect(getLimitByFieldName('subtitle')).toBe(70)
      expect(getLimitByFieldName('tagline')).toBe(70)
    })

    it('correctly maps eyebrow and badge fields to 30 chars', () => {
      expect(getLimitByFieldName('eyebrow')).toBe(30)
      expect(getLimitByFieldName('badge')).toBe(30)
      expect(getLimitByFieldName('cardBadge')).toBe(30)
    })

    it('correctly maps narrative description fields to 250 chars', () => {
      expect(getLimitByFieldName('description')).toBe(250)
      expect(getLimitByFieldName('heroDescription')).toBe(250)
      expect(getLimitByFieldName('overviewDescription')).toBe(250)
    })

    it('correctly maps card title fields to 35 chars', () => {
      expect(getLimitByFieldName('cardTitle')).toBe(35)
      expect(getLimitByFieldName('card_title')).toBe(35)
    })

    it('correctly maps card description, excerpt, and point fields to 120 chars', () => {
      expect(getLimitByFieldName('cardDescription')).toBe(120)
      expect(getLimitByFieldName('card_desc')).toBe(120)
      expect(getLimitByFieldName('excerpt')).toBe(120)
      expect(getLimitByFieldName('point')).toBe(120)
    })

    it('correctly maps stat/metric value fields to 15 chars and labels to 35 chars', () => {
      expect(getLimitByFieldName('statValue')).toBe(15)
      expect(getLimitByFieldName('metricValue')).toBe(15)
      expect(getLimitByFieldName('value')).toBe(15)
      expect(getLimitByFieldName('statLabel')).toBe(35)
      expect(getLimitByFieldName('metricLabel')).toBe(35)
    })

    it('correctly maps image alt text fields to 100 chars', () => {
      expect(getLimitByFieldName('alt')).toBe(100)
      expect(getLimitByFieldName('imageAlt')).toBe(100)
      expect(getLimitByFieldName('featureImageAlt')).toBe(100)
    })

    it('correctly maps button and action label fields to 20 chars', () => {
      expect(getLimitByFieldName('buttonText')).toBe(20)
      expect(getLimitByFieldName('label')).toBe(20)
      expect(getLimitByFieldName('buttonLabel')).toBe(20)
      expect(getLimitByFieldName('primaryCtaLabel')).toBe(20)
      expect(getLimitByFieldName('tag')).toBe(20)
    })

    it('correctly maps FAQ question and answer fields', () => {
      expect(getLimitByFieldName('question')).toBe(120)
      expect(getLimitByFieldName('faqQuestion')).toBe(120)
      expect(getLimitByFieldName('answer')).toBe(500)
      expect(getLimitByFieldName('faqAnswer')).toBe(500)
    })
  })

  describe('Payload CMS Field Validators', () => {
    it('validates text length constraints accurately', () => {
      const mockOptions = {} as any

      const titleValidator = validateText({ label: 'Title', max: CHARACTER_LIMITS.TITLE })
      expect(titleValidator('Valid Title Under 50', mockOptions)).toBe(true)
      expect(titleValidator('a'.repeat(50), mockOptions)).toBe(true)
      expect(titleValidator('a'.repeat(51), mockOptions)).toContain('no more than 50 characters')

      const eyebrowValidator = validateText({ label: 'Eyebrow', max: CHARACTER_LIMITS.EYEBROW })
      expect(eyebrowValidator('ABOUT COLLEGE', mockOptions)).toBe(true)
      expect(eyebrowValidator('a'.repeat(30), mockOptions)).toBe(true)
      expect(eyebrowValidator('a'.repeat(31), mockOptions)).toContain('no more than 30 characters')

      const cardTitleValidator = validateText({ label: 'Card Title', max: CHARACTER_LIMITS.CARD_TITLE })
      expect(cardTitleValidator('Our Vision', mockOptions)).toBe(true)
      expect(cardTitleValidator('a'.repeat(35), mockOptions)).toBe(true)
      expect(cardTitleValidator('a'.repeat(36), mockOptions)).toContain('no more than 35 characters')

      const cardDescValidator = validateText({ label: 'Card Description', max: CHARACTER_LIMITS.CARD_DESCRIPTION })
      expect(cardDescValidator('a'.repeat(120), mockOptions)).toBe(true)
      expect(cardDescValidator('a'.repeat(121), mockOptions)).toContain('no more than 120 characters')

      const statValValidator = validateText({ label: 'Stat Value', max: CHARACTER_LIMITS.STAT_VALUE })
      expect(statValValidator('16+', mockOptions)).toBe(true)
      expect(statValValidator('a'.repeat(15), mockOptions)).toBe(true)
      expect(statValValidator('a'.repeat(16), mockOptions)).toContain('no more than 15 characters')

      const statLabelValidator = validateText({ label: 'Stat Label', max: CHARACTER_LIMITS.STAT_LABEL })
      expect(statLabelValidator('YEARS OF EXCELLENCE', mockOptions)).toBe(true)
      expect(statLabelValidator('a'.repeat(35), mockOptions)).toBe(true)
      expect(statLabelValidator('a'.repeat(36), mockOptions)).toContain('no more than 35 characters')

      const imageAltValidator = validateText({ label: 'Image Alt', max: CHARACTER_LIMITS.IMAGE_ALT })
      expect(imageAltValidator('Accessible image description', mockOptions)).toBe(true)
      expect(imageAltValidator('a'.repeat(100), mockOptions)).toBe(true)
      expect(imageAltValidator('a'.repeat(101), mockOptions)).toContain('no more than 100 characters')

      const buttonValidator = validateText({ label: 'Button', max: CHARACTER_LIMITS.BUTTON })
      expect(buttonValidator('Apply Now', mockOptions)).toBe(true)
      expect(buttonValidator('a'.repeat(20), mockOptions)).toBe(true)
      expect(buttonValidator('a'.repeat(21), mockOptions)).toContain('no more than 20 characters')

      const faqQValidator = validateText({ label: 'Question', max: CHARACTER_LIMITS.FAQ_QUESTION })
      expect(faqQValidator('a'.repeat(120), mockOptions)).toBe(true)
      expect(faqQValidator('a'.repeat(121), mockOptions)).toContain('no more than 120 characters')

      const faqAValidator = validateText({ label: 'Answer', max: CHARACTER_LIMITS.FAQ_ANSWER })
      expect(faqAValidator('a'.repeat(500), mockOptions)).toBe(true)
      expect(faqAValidator('a'.repeat(501), mockOptions)).toContain('no more than 500 characters')
    })

    it('validates header navigation label (max 20)', () => {
      expect(validateNavLabel('About Us')).toBe(true)
      expect(validateNavLabel('a'.repeat(20))).toBe(true)
      expect(validateNavLabel('a'.repeat(21))).toContain('cannot exceed 20 characters')
    })

    it('validates footer required and optional fields with limits', () => {
      const groupTitleValidator = validateRequiredText(CHARACTER_LIMITS.CARD_TITLE, 'Group title')
      expect(groupTitleValidator('Useful Links')).toBe(true)
      expect(groupTitleValidator('a'.repeat(35))).toBe(true)
      expect(groupTitleValidator('a'.repeat(36))).toContain('cannot exceed 35 characters')

      const footerDescValidator = validateOptionalText(CHARACTER_LIMITS.DESCRIPTION, 'Description')
      expect(footerDescValidator('a'.repeat(250))).toBe(true)
      expect(footerDescValidator('a'.repeat(251))).toContain('cannot exceed 250 characters')
    })
  })

  describe('Preservation of Existing Data & Canonical Fixtures', () => {
    it('ensures all 37 canonical seed pages conform to max 50 characters', () => {
      for (const page of pageFixtures) {
        expect(page.title.length).toBeLessThanOrEqual(50)
      }
    })

    it('ensures formatSeedTitle guarantees title length <= 50', () => {
      const longTitle = 'Artificial Intelligence & Data Science Engineering - KMCT College of Engineering'
      const formatted = formatSeedTitle(longTitle)
      expect(formatted.length).toBeLessThanOrEqual(50)
    })

    it('ensures all canonical admission FAQ questions <= 120 and answers <= 500', () => {
      for (const item of admissionDefaults.faqs.items) {
        expect(item.question.length).toBeLessThanOrEqual(120)
        expect(item.answer.length).toBeLessThanOrEqual(500)
      }
    })
  })

  describe('Standardized Shared Field Configurations', () => {
    it('configures createHeroFields with title: 50, description: 250, and imageAlt: 100 by default', () => {
      const heroGroup = createHeroFields()
      const titleField = (heroGroup.fields as any[]).find((f) => f.name === 'title')
      const descField = (heroGroup.fields as any[]).find((f) => f.name === 'description')
      const imageAltField = (heroGroup.fields as any[]).find((f) => f.name === 'imageAlt')

      expect(titleField.maxLength).toBe(50)
      expect(descField.maxLength).toBe(250)
      expect(imageAltField.maxLength).toBe(100)
    })

    it('configures createEventsFields with eyebrow: 30, title: 50, and viewAll: 20', () => {
      const eventsGroup = createEventsFields()
      const eyebrowField = (eventsGroup.fields as any[]).find((f) => f.name === 'eyebrow')
      const titleField = (eventsGroup.fields as any[]).find((f) => f.name === 'title')
      const viewAllGroup = (eventsGroup.fields as any[]).find((f) => f.name === 'viewAllLink')
      const labelField = (viewAllGroup.fields as any[]).find((f) => f.name === 'label')

      expect(eyebrowField.maxLength).toBe(30)
      expect(titleField.maxLength).toBe(50)
      expect(labelField.maxLength).toBe(20)
    })

    it('configures getWhyKIICFields with title: 50, desc: 250, cardTitle: 35, and points: 120', () => {
      const [whyKIICGroup] = getWhyKIICFields() as any[]
      const titleField = whyKIICGroup.fields.find((f: any) => f.name === 'title')
      const descField = whyKIICGroup.fields.find((f: any) => f.name === 'description')
      const itemsArray = whyKIICGroup.fields.find((f: any) => f.name === 'items')
      const itemTitleField = itemsArray.fields.find((f: any) => f.name === 'title')
      const pointsArray = itemsArray.fields.find((f: any) => f.name === 'points')
      const pointField = pointsArray.fields.find((f: any) => f.name === 'point')

      expect(titleField.maxLength).toBe(50)
      expect(descField.maxLength).toBe(250)
      expect(itemTitleField.maxLength).toBe(35)
      expect(pointField.maxLength).toBe(120)
    })
  })

  describe('Universal Template Fields Character Limit & Counter Enforcement', () => {
    it('enforces character limits, validate, and counter components across all template fields', () => {
      expect(templateFields.length).toBeGreaterThan(20)

      const textFields: any[] = []
      const textareaFields: any[] = []

      function collect(f: any) {
        if (!f) return
        if (f.type === 'text') textFields.push(f)
        if (f.type === 'textarea') textareaFields.push(f)
        if (f.fields && Array.isArray(f.fields)) f.fields.forEach(collect)
        if (f.tabs && Array.isArray(f.tabs)) f.tabs.forEach((t: any) => t.fields?.forEach(collect))
        if (f.blocks && Array.isArray(f.blocks)) f.blocks.forEach((b: any) => b.fields?.forEach(collect))
      }

      templateFields.forEach(collect)

      expect(textFields.length).toBeGreaterThan(100)
      expect(textareaFields.length).toBeGreaterThan(20)

      const nonTechnicalTextFields = textFields.filter(
        (f) =>
          f.name !== 'activeSection' &&
          f.name !== 'slug' &&
          !f.name.toLowerCase().includes('url') &&
          !f.name.toLowerCase().includes('link') &&
          !f.name.toLowerCase().includes('href') &&
          f.name !== 'icon' &&
          f.name !== 'id' &&
          !f.name.toLowerCase().includes('downloadurl') &&
          !f.name.toLowerCase().includes('phone') &&
          !f.name.toLowerCase().includes('email'),
      )

      expect(nonTechnicalTextFields.length).toBeGreaterThan(50)

      for (const field of nonTechnicalTextFields) {
        expect(field.maxLength).toBeDefined()
        expect(field.maxLength).toBeGreaterThan(0)
        expect(field.validate).toBeDefined()
        expect(field.admin?.components?.Field).toBe(
          '@/admin/components/Fields/TextWithCounter#TextWithCounter',
        )
      }

      for (const field of textareaFields) {
        expect(field.maxLength).toBeDefined()
        expect(field.maxLength).toBeGreaterThan(0)
        expect(field.validate).toBeDefined()
        expect(field.admin?.components?.Field).toBe(
          '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
        )
      }
    })

    it('enforces character limits and validation on Pages collection Page Details Title', async () => {
      const tabsField = Pages.fields.find((f: any) => f.type === 'tabs') as any
      const pageDetailsTab = tabsField.tabs.find((t: any) => t.label === 'Page Details')
      const titleField = pageDetailsTab.fields.find((f: any) => f.name === 'title')

      expect(titleField.maxLength).toBe(50)
      expect(titleField.validate).toBeDefined()
      expect(titleField.admin?.components?.Field).toBe(
        '@/admin/components/Fields/TextWithCounter#TextWithCounter',
      )

      const validationRes = await titleField.validate('a'.repeat(51), {})
      expect(typeof validationRes === 'string' && validationRes.includes('no more than 50 characters')).toBe(true)
    })

    it('enforces card-specific limits inside array card items across templates', () => {
      const academicTpl = templateFields.find((f: any) => f.name === 'academicprogram') as any
      expect(academicTpl).toBeDefined()

      const outcomesGroup = academicTpl.fields.find((f: any) => f.name === 'outcomes')
      const posArray = outcomesGroup.fields.find((f: any) => f.name === 'pos')
      const poTitleField = posArray.fields.find((f: any) => f.name === 'title')
      const poDescField = posArray.fields.find((f: any) => f.name === 'description')

      expect(poTitleField.maxLength).toBe(CHARACTER_LIMITS.CARD_TITLE)
      expect(poDescField.maxLength).toBe(CHARACTER_LIMITS.CARD_DESCRIPTION)

      const downloadsTpl = templateFields.find((f: any) => f.name === 'downloads') as any
      expect(downloadsTpl).toBeDefined()
      const headerGroup = downloadsTpl.fields.find((f: any) => f.name === 'header')
      const eyebrowField = headerGroup.fields.find((f: any) => f.name === 'eyebrow')
      const titleField = headerGroup.fields.find((f: any) => f.name === 'title')

      expect(eyebrowField.maxLength).toBe(CHARACTER_LIMITS.EYEBROW)
      expect(titleField.maxLength).toBe(CHARACTER_LIMITS.TITLE)

      // Curriculum schemes regulationBadge (max 40)
      const curriculumGroup = academicTpl.fields.find((f: any) => f.name === 'curriculum')
      const schemesArray = curriculumGroup.fields.find((f: any) => f.name === 'schemes')
      const regBadgeField = schemesArray.fields.find((f: any) => f.name === 'regulationBadge')
      expect(regBadgeField.maxLength).toBe(40)
      const fileInfoField = schemesArray.fields.find((f: any) => f.name === 'fileInfo')
      expect(fileInfoField.maxLength).toBe(60)

      // Overview badgeText (max 40) and cardBadge (max 50)
      const overviewGroup = academicTpl.fields.find((f: any) => f.name === 'overview')
      const badgeTextField = overviewGroup.fields.find((f: any) => f.name === 'badgeText')
      expect(badgeTextField.maxLength).toBe(40)
      const syllabusGroup = academicTpl.fields.find((f: any) => f.name === 'syllabus')
      const cardBadgeField = syllabusGroup.fields.find((f: any) => f.name === 'cardBadge')
      expect(cardBadgeField.maxLength).toBe(50)
    })
  })
})
