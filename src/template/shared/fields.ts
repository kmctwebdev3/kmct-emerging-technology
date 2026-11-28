import type { Field, GroupField, TextField, TextareaField, Validate } from 'payload'
import { validateText, validateUrlOrPath } from './validators'
import { CHARACTER_LIMITS, getLimitByFieldName } from '@/lib/constants/limits'

// ==============================================================================
// 0. Active Section Controller Factory (Single Source of Truth)
// ==============================================================================

export interface CreateActiveSectionFieldOptions {
  /**
   * The default active section when opening the template in the admin panel.
   * Defaults to 'all' (Overview / Directory card view).
   */
  defaultValue?: string
}

/**
 * Standardized Section Navigator drill-down field for Payload Admin.
 * Renders the SectionNavigator UI component allowing editors to jump between sections.
 */
export const createActiveSectionField = (
  options?: CreateActiveSectionFieldOptions | string,
): Field => {
  const defaultValue =
    typeof options === 'string' ? options : (options?.defaultValue ?? 'all')

  return {
    name: 'activeSection',
    type: 'text',
    defaultValue,
    admin: {
      components: {
        Field: '/admin/components/SectionNavigator/SectionNavigator#SectionNavigator',
      },
    },
  }
}

// ==============================================================================
// Standard Reusable Field Helpers Enforcing Character Limits
// ==============================================================================

export const createStandardTitleField = (options?: {
  name?: string
  label?: string
  placeholder?: string
  description?: string
  required?: boolean
  maxLength?: number
}): TextField => ({
  name: options?.name ?? 'title',
  label: options?.label ?? 'Title',
  type: 'text',
  required: options?.required,
  maxLength: options?.maxLength ?? CHARACTER_LIMITS.TITLE,
  validate: validateText({
    label: options?.label ?? 'Title',
    required: options?.required,
    max: options?.maxLength ?? CHARACTER_LIMITS.TITLE,
  }),
  admin: {
    placeholder: options?.placeholder,
    description: options?.description,
    components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
  },
})

export const createStandardSubtitleField = (options?: {
  name?: string
  label?: string
  placeholder?: string
  description?: string
  required?: boolean
  maxLength?: number
}): TextField => ({
  name: options?.name ?? 'subtitle',
  label: options?.label ?? 'Subtitle',
  type: 'text',
  required: options?.required,
  maxLength: options?.maxLength ?? CHARACTER_LIMITS.SUBTITLE,
  validate: validateText({
    label: options?.label ?? 'Subtitle',
    required: options?.required,
    max: options?.maxLength ?? CHARACTER_LIMITS.SUBTITLE,
  }),
  admin: {
    placeholder: options?.placeholder,
    description: options?.description,
    components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
  },
})

export const createStandardDescriptionField = (options?: {
  name?: string
  label?: string
  placeholder?: string
  description?: string
  required?: boolean
  maxLength?: number
  rows?: number
}): TextareaField => ({
  name: options?.name ?? 'description',
  label: options?.label ?? 'Description',
  type: 'textarea',
  required: options?.required,
  maxLength: options?.maxLength ?? CHARACTER_LIMITS.DESCRIPTION,
  validate: validateText({
    label: options?.label ?? 'Description',
    required: options?.required,
    max: options?.maxLength ?? CHARACTER_LIMITS.DESCRIPTION,
  }),
  admin: {
    placeholder: options?.placeholder,
    description: options?.description,
    rows: options?.rows,
    components: { Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter' },
  },
})

export const createStandardCardTitleField = (options?: {
  name?: string
  label?: string
  placeholder?: string
  description?: string
  required?: boolean
  maxLength?: number
}): TextField => ({
  name: options?.name ?? 'title',
  label: options?.label ?? 'Card Title',
  type: 'text',
  required: options?.required,
  maxLength: options?.maxLength ?? CHARACTER_LIMITS.CARD_TITLE,
  validate: validateText({
    label: options?.label ?? 'Card Title',
    required: options?.required,
    max: options?.maxLength ?? CHARACTER_LIMITS.CARD_TITLE,
  }),
  admin: {
    placeholder: options?.placeholder,
    description: options?.description,
    components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
  },
})

export const createStandardCardDescriptionField = (options?: {
  name?: string
  label?: string
  placeholder?: string
  description?: string
  required?: boolean
  maxLength?: number
  rows?: number
}): TextareaField => ({
  name: options?.name ?? 'description',
  label: options?.label ?? 'Card Description',
  type: 'textarea',
  required: options?.required,
  maxLength: options?.maxLength ?? CHARACTER_LIMITS.CARD_DESCRIPTION,
  validate: validateText({
    label: options?.label ?? 'Card Description',
    required: options?.required,
    max: options?.maxLength ?? CHARACTER_LIMITS.CARD_DESCRIPTION,
  }),
  admin: {
    placeholder: options?.placeholder,
    description: options?.description,
    rows: options?.rows ?? 3,
    components: { Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter' },
  },
})

export const createStandardButtonField = (options?: {
  name?: string
  label?: string
  placeholder?: string
  description?: string
  required?: boolean
  defaultValue?: string
  maxLength?: number
}): TextField => ({
  name: options?.name ?? 'label',
  label: options?.label ?? 'Button Text',
  type: 'text',
  defaultValue: options?.defaultValue,
  required: options?.required,
  maxLength: options?.maxLength ?? CHARACTER_LIMITS.BUTTON,
  validate: validateText({
    label: options?.label ?? 'Button Text',
    required: options?.required,
    max: options?.maxLength ?? CHARACTER_LIMITS.BUTTON,
  }),
  admin: {
    placeholder: options?.placeholder,
    description: options?.description,
    components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
  },
})

export const createStandardFAQQuestionField = (options?: {
  name?: string
  label?: string
  placeholder?: string
  description?: string
  required?: boolean
  maxLength?: number
}): TextField => ({
  name: options?.name ?? 'question',
  label: options?.label ?? 'Question',
  type: 'text',
  required: options?.required ?? true,
  maxLength: options?.maxLength ?? CHARACTER_LIMITS.FAQ_QUESTION,
  validate: validateText({
    label: options?.label ?? 'Question',
    required: options?.required ?? true,
    max: options?.maxLength ?? CHARACTER_LIMITS.FAQ_QUESTION,
  }),
  admin: {
    placeholder: options?.placeholder,
    description: options?.description,
    components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
  },
})

export const createStandardFAQAnswerField = (options?: {
  name?: string
  label?: string
  placeholder?: string
  description?: string
  required?: boolean
  maxLength?: number
  rows?: number
}): TextareaField => ({
  name: options?.name ?? 'answer',
  label: options?.label ?? 'Answer',
  type: 'textarea',
  required: options?.required ?? true,
  maxLength: options?.maxLength ?? CHARACTER_LIMITS.FAQ_ANSWER,
  validate: validateText({
    label: options?.label ?? 'Answer',
    required: options?.required ?? true,
    max: options?.maxLength ?? CHARACTER_LIMITS.FAQ_ANSWER,
  }),
  admin: {
    placeholder: options?.placeholder,
    description: options?.description,
    rows: options?.rows ?? 4,
    components: { Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter' },
  },
})

export const createStandardEyebrowField = (options?: {
  name?: string
  label?: string
  placeholder?: string
  description?: string
  required?: boolean
  maxLength?: number
}): TextField => ({
  name: options?.name ?? 'eyebrow',
  label: options?.label ?? 'Eyebrow',
  type: 'text',
  required: options?.required,
  maxLength: options?.maxLength ?? CHARACTER_LIMITS.EYEBROW,
  validate: validateText({
    label: options?.label ?? 'Eyebrow',
    required: options?.required,
    max: options?.maxLength ?? CHARACTER_LIMITS.EYEBROW,
  }),
  admin: {
    placeholder: options?.placeholder,
    description: options?.description,
    components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
  },
})

export const createStandardImageAltField = (options?: {
  name?: string
  label?: string
  placeholder?: string
  description?: string
  required?: boolean
  maxLength?: number
}): TextField => ({
  name: options?.name ?? 'imageAlt',
  label: options?.label ?? 'Image Alt Text',
  type: 'text',
  required: options?.required,
  maxLength: options?.maxLength ?? CHARACTER_LIMITS.IMAGE_ALT,
  validate: validateText({
    label: options?.label ?? 'Image Alt Text',
    required: options?.required,
    max: options?.maxLength ?? CHARACTER_LIMITS.IMAGE_ALT,
  }),
  admin: {
    placeholder: options?.placeholder,
    description: options?.description ?? 'Accessible description for screen readers and SEO.',
    components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
  },
})

export const createStandardStatValueField = (options?: {
  name?: string
  label?: string
  placeholder?: string
  description?: string
  required?: boolean
  maxLength?: number
}): TextField => ({
  name: options?.name ?? 'value',
  label: options?.label ?? 'Stat Value',
  type: 'text',
  required: options?.required,
  maxLength: options?.maxLength ?? CHARACTER_LIMITS.STAT_VALUE,
  validate: validateText({
    label: options?.label ?? 'Stat Value',
    required: options?.required,
    max: options?.maxLength ?? CHARACTER_LIMITS.STAT_VALUE,
  }),
  admin: {
    placeholder: options?.placeholder,
    description: options?.description,
    components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
  },
})

export const createStandardStatLabelField = (options?: {
  name?: string
  label?: string
  placeholder?: string
  description?: string
  required?: boolean
  maxLength?: number
}): TextField => ({
  name: options?.name ?? 'label',
  label: options?.label ?? 'Stat Label',
  type: 'text',
  required: options?.required,
  maxLength: options?.maxLength ?? CHARACTER_LIMITS.STAT_LABEL,
  validate: validateText({
    label: options?.label ?? 'Stat Label',
    required: options?.required,
    max: options?.maxLength ?? CHARACTER_LIMITS.STAT_LABEL,
  }),
  admin: {
    placeholder: options?.placeholder,
    description: options?.description,
    components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
  },
})

/**
 * Traverses any Payload CMS field schema recursively and applies character limits,
 * live character counters, and strict validation across all templates, sections, and fields.
 */
export function applyCharacterLimits(field: Field, isInsideArray = false): Field {
  if (!field) return field

  // 1. Text Field
  if (field.type === 'text') {
    const name = field.name?.toLowerCase() || ''
    // Technical bypass: section navigator controller & slug
    if (field.name === 'activeSection' || field.name === 'slug') {
      return field
    }

    // Technical bypass: URLs, links, hrefs, icons, ids, phone, email
    if (
      name.includes('url') ||
      name.includes('link') ||
      name.includes('href') ||
      name === 'icon' ||
      name === 'id' ||
      name === 'downloadurl' ||
      name.includes('phone') ||
      name.includes('email')
    ) {
      return field
    }

    const purposeLimit = getLimitByFieldName(field.name, 0, isInsideArray)
    let limit: number

    let descLimit: number | undefined
    if (typeof field.admin?.description === 'string') {
      const match = field.admin.description.match(/max\s*(\d+)\s*chars?/i)
      if (match) {
        descLimit = parseInt(match[1], 10)
      }
    }

    if (descLimit && descLimit > 0) {
      limit = descLimit
    } else if (field.maxLength && field.maxLength > 0) {
      // If the field has an explicit maxLength:
      // Only clamp if it's an unconstrained section title/heading (> 50) or description (> 250)
      if (
        (purposeLimit === CHARACTER_LIMITS.TITLE && field.maxLength > CHARACTER_LIMITS.TITLE) ||
        (!isInsideArray && purposeLimit === CHARACTER_LIMITS.DESCRIPTION && field.maxLength > CHARACTER_LIMITS.DESCRIPTION) ||
        (isInsideArray && purposeLimit === CHARACTER_LIMITS.CARD_DESCRIPTION && field.maxLength > CHARACTER_LIMITS.CARD_DESCRIPTION)
      ) {
        limit = purposeLimit
      } else {
        limit = field.maxLength
      }
    } else {
      limit =
        purposeLimit > 0
          ? purposeLimit
          : (isInsideArray ? CHARACTER_LIMITS.CARD_TITLE : CHARACTER_LIMITS.TITLE)
    }

    const originalValidate = field.validate
    const textValidator = validateText({
      label: typeof field.label === 'string' ? field.label : (field.name || 'Text'),
      required: field.required,
      max: limit,
    })

    const composedValidate: Validate = (val, options: any) => {
      const res = (textValidator as any)(val, options)
      if (res !== true) return res
      if (originalValidate) {
        const origRes = (originalValidate as any)(val, options)
        if (origRes instanceof Promise) {
          return origRes.then((pRes: any) => pRes)
        }
        return origRes
      }
      return true
    }

    return {
      ...field,
      maxLength: limit,
      validate: composedValidate,
      admin: {
        ...field.admin,
        components: {
          ...field.admin?.components,
          Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter',
        },
      },
    }
  }

  // 2. Textarea Field
  if (field.type === 'textarea') {
    const purposeLimit = getLimitByFieldName(field.name, 0, isInsideArray)
    const fallback = isInsideArray ? CHARACTER_LIMITS.CARD_DESCRIPTION : CHARACTER_LIMITS.DESCRIPTION
    let limit: number

    let descLimit: number | undefined
    if (typeof field.admin?.description === 'string') {
      const match = field.admin.description.match(/max\s*(\d+)\s*chars?/i)
      if (match) {
        descLimit = parseInt(match[1], 10)
      }
    }

    if (descLimit && descLimit > 0) {
      limit = descLimit
    } else if (field.maxLength && field.maxLength > 0) {
      if (
        (!isInsideArray && purposeLimit === CHARACTER_LIMITS.DESCRIPTION && field.maxLength > CHARACTER_LIMITS.DESCRIPTION) ||
        (isInsideArray && purposeLimit === CHARACTER_LIMITS.CARD_DESCRIPTION && field.maxLength > CHARACTER_LIMITS.CARD_DESCRIPTION)
      ) {
        limit = purposeLimit
      } else {
        limit = field.maxLength
      }
    } else {
      limit = purposeLimit > 0 ? purposeLimit : fallback
    }

    const originalValidate = field.validate
    const textValidator = validateText({
      label: typeof field.label === 'string' ? field.label : (field.name || 'Description'),
      required: field.required,
      max: limit,
    })

    const composedValidate: Validate = (val, options: any) => {
      const res = (textValidator as any)(val, options)
      if (res !== true) return res
      if (originalValidate) {
        const origRes = (originalValidate as any)(val, options)
        if (origRes instanceof Promise) {
          return origRes.then((pRes: any) => pRes)
        }
        return origRes
      }
      return true
    }

    return {
      ...field,
      maxLength: limit,
      validate: composedValidate,
      admin: {
        ...field.admin,
        components: {
          ...field.admin?.components,
          Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
        },
      },
    }
  }

  // 3. Group Field
  if (field.type === 'group' && Array.isArray((field as GroupField).fields)) {
    return {
      ...field,
      fields: (field as GroupField).fields.map((f) => applyCharacterLimits(f, isInsideArray)),
    }
  }

  // 4. Array Field (Marks nested items as insideArray = true)
  if (field.type === 'array' && Array.isArray((field as any).fields)) {
    return {
      ...field,
      fields: (field as any).fields.map((f: Field) => applyCharacterLimits(f, true)),
    }
  }

  // 5. Tabs Field
  if (field.type === 'tabs' && Array.isArray((field as any).tabs)) {
    return {
      ...field,
      tabs: (field as any).tabs.map((tab: any) => ({
        ...tab,
        fields: Array.isArray(tab.fields)
          ? tab.fields.map((f: Field) => applyCharacterLimits(f, isInsideArray))
          : tab.fields,
      })),
    }
  }

  // 6. Row Field / Collapsible Field
  if ((field.type === 'row' || field.type === 'collapsible') && Array.isArray((field as any).fields)) {
    return {
      ...field,
      fields: (field as any).fields.map((f: Field) => applyCharacterLimits(f, isInsideArray)),
    }
  }

  // 7. Blocks Field
  if (field.type === 'blocks' && Array.isArray((field as any).blocks)) {
    return {
      ...field,
      blocks: (field as any).blocks.map((block: any) => ({
        ...block,
        fields: Array.isArray(block.fields)
          ? block.fields.map((f: Field) => applyCharacterLimits(f, isInsideArray))
          : block.fields,
      })),
    }
  }

  return field
}

/**
 * Helper to enforce character limits across an array of fields.
 */
export function enforceCharacterLimitsOnFields(fields: Field[], isInsideArray = false): Field[] {
  return fields.map((f) => applyCharacterLimits(f, isInsideArray))
}

// ==============================================================================
// 1. Reusable Hero Field Factory (Single Source of Truth)
// ==============================================================================

export interface CreateHeroFieldsOptions {
  /**
   * Field group name. Defaults to 'hero'.
   */
  name?: string
  /**
   * Label for the group field in Payload Admin. Defaults to 'Hero Section Content'.
   */
  label?: string
  /**
   * Condition under which this group is displayed in the admin UI.
   * Defaults to: `(_, siblingData) => siblingData?.activeSection === (name || 'hero')`
   */
  condition?: (data: any, siblingData: any) => boolean
  /**
   * Placeholder shown in the Hero Title input when empty.
   */
  titlePlaceholder?: string
  /**
   * Description or hint shown under the Hero Title input.
   */
  titleDescription?: string
  /**
   * Maximum characters for the Hero Title. Defaults to 50.
   */
  titleMaxLength?: number
  /**
   * Placeholder shown in the Hero Description input when empty.
   */
  descriptionPlaceholder?: string
  /**
   * Description or hint shown under the Hero Description input.
   */
  descriptionDescription?: string
  /**
   * Maximum characters for the Hero Description. Defaults to 250.
   */
  descriptionMaxLength?: number
  /**
   * Description or hint shown under the Hero Background Image upload.
   */
  backgroundImageDescription?: string
  /**
   * Placeholder shown in the Image Alt text input when empty.
   */
  imageAltPlaceholder?: string
  /**
   * Additional custom fields to append inside the hero group if needed.
   */
  extraFields?: Field[]
}

/**
 * Creates a standardized Hero group field matching the ReusableHero component props.
 * - Enforces title and description character counters and validation.
 * - Includes backgroundImage upload and imageAlt fields.
 * - Prevents database pollution by using placeholders instead of hardcoded default values.
 */
export const createHeroFields = (options?: CreateHeroFieldsOptions): GroupField => {
  const groupName = options?.name ?? 'hero'
  const maxTitle = options?.titleMaxLength ?? CHARACTER_LIMITS.TITLE
  const maxDesc = options?.descriptionMaxLength ?? CHARACTER_LIMITS.DESCRIPTION

  return {
    name: groupName,
    type: 'group',
    label: options?.label ?? 'Hero Section Content',
    admin: {
      condition:
        options?.condition ?? ((_, siblingData) => siblingData?.activeSection === groupName),
      hideGutter: false,
    },
    fields: [
      {
        name: 'enabled',
        type: 'checkbox',
        label: 'Show section',
        admin: {
          description: 'Uncheck to explicitly hide the Hero section on this page.',
        },
      },
      {
        name: 'title',
        label: 'Hero Title',
        type: 'text',
        maxLength: maxTitle,
        validate: validateText({ label: 'Hero Title', min: 2, max: maxTitle }),
        admin: {
          placeholder: options?.titlePlaceholder,
          description:
            options?.titleDescription ??
            (options?.titlePlaceholder
              ? `Leave empty to inherit default: "${options.titlePlaceholder}"`
              : 'Main headline displayed on the hero banner.'),
          components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
        },
      },
      {
        name: 'description',
        label: 'Hero Description',
        type: 'textarea',
        maxLength: maxDesc,
        validate: validateText({
          label: 'Hero Description',
          min: 10,
          max: maxDesc,
        }),
        admin: {
          placeholder: options?.descriptionPlaceholder,
          description:
            options?.descriptionDescription ??
            (options?.descriptionPlaceholder
              ? 'Introductory description or narrative. Leave empty to inherit default.'
              : 'Introductory description of this page.'),
          components: {
            Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
          },
        },
      },
      {
        name: 'backgroundImage',
        type: 'upload',
        relationTo: 'media',
        label: 'Hero Background Image',
        admin: {
          description:
            options?.backgroundImageDescription ??
            'Background image banner displayed behind hero heading and dark overlay.',
        },
      },
      {
        name: 'imageAlt',
        label: 'Background Image Alt Text',
        type: 'text',
        maxLength: CHARACTER_LIMITS.IMAGE_ALT,
        validate: validateText({
          label: 'Background Image Alt Text',
          max: CHARACTER_LIMITS.IMAGE_ALT,
        }),
        admin: {
          placeholder:
            options?.imageAltPlaceholder ?? 'Accessible description for the background image',
          description: 'Descriptive alt text for screen readers and SEO.',
          components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
        },
      },
      ...(options?.extraFields ?? []),
    ],
  }
}

export const getHeroFields = createHeroFields

// ==============================================================================
// 2. Reusable Events Field Factory (Single Source of Truth)
// ==============================================================================

export interface CreateEventsFieldsOptions {
  /**
   * Field group name. Defaults to 'events'.
   */
  name?: string
  /**
   * Label for the group field in Payload Admin. Defaults to 'News and Events Content'.
   */
  label?: string
  /**
   * Condition under which this group is displayed in the admin UI.
   * Defaults to: `(_, siblingData) => siblingData?.activeSection === (name || 'events')`
   */
  condition?: (data: any, siblingData: any) => boolean
  /**
   * Explanatory text for how events are tagged in News & Events.
   */
  tagDescription?: string
  /**
   * Placeholder for the section eyebrow.
   */
  eyebrowPlaceholder?: string
  /**
   * Maximum character length for the section eyebrow. Defaults to 30.
   */
  eyebrowMaxLength?: number
  /**
   * Placeholder for the section heading/title.
   */
  titlePlaceholder?: string
  /**
   * Maximum character length for the section heading/title. Defaults to 120.
   */
  titleMaxLength?: number
  /**
   * Default link destination for 'View all'. Defaults to '/news-and-events'.
   */
  viewAllDefaultHref?: string
  /**
   * Maximum number of pinned rows allowed. Defaults to 8.
   */
  maxPinnedRows?: number
  /**
   * Custom description under pinned events.
   */
  pinnedDescription?: string
}

/**
 * Creates a standardized Events group field matching ReusableEventsSection.
 * - Includes title, eyebrow, and viewAllLink with live character counters.
 * - Includes hybrid pinnedEvents relationship field.
 * - Embeds the real-time LinkedEventsPreview UI widget with 1-click management shortcuts.
 * - Prevents database pollution by using placeholders instead of hardcoded default values.
 */
export const createEventsFields = (options?: CreateEventsFieldsOptions): GroupField => {
  const groupName = options?.name ?? 'events'

  return {
    name: groupName,
    type: 'group',
    label: options?.label ?? 'News and Events Content',
    admin: {
      condition:
        options?.condition ?? ((_, siblingData) => siblingData?.activeSection === groupName),
      hideGutter: false,
      description:
        options?.tagDescription ??
        'Events displayed here are automatically populated from the News & Events collection tagged with this page.',
    },
    fields: [
      {
        name: 'enabled',
        type: 'checkbox',
        label: 'Show section',
        admin: {
          description: 'Uncheck to explicitly hide the Events section.',
        },
      },
      {
        name: 'eyebrow',
        label: 'Section Eyebrow',
        type: 'text',
        maxLength: options?.eyebrowMaxLength ?? CHARACTER_LIMITS.EYEBROW,
        validate: validateText({ label: 'Eyebrow', max: options?.eyebrowMaxLength ?? CHARACTER_LIMITS.EYEBROW }),
        admin: {
          placeholder: options?.eyebrowPlaceholder ?? 'NEWS AND EVENTS',
          description: options?.eyebrowPlaceholder
            ? `Leave empty to inherit default: "${options.eyebrowPlaceholder}"`
            : 'Small uppercase tag above the events heading.',
          components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
        },
      },
      {
        name: 'title',
        label: 'Section Title',
        type: 'text',
        maxLength: options?.titleMaxLength ?? CHARACTER_LIMITS.TITLE,
        validate: validateText({ label: 'Section Title', min: 3, max: options?.titleMaxLength ?? CHARACTER_LIMITS.TITLE }),
        admin: {
          placeholder: options?.titlePlaceholder ?? 'Latest Events & News',
          description: options?.titlePlaceholder
            ? `Leave empty to inherit default: "${options.titlePlaceholder}"`
            : 'Main heading for the events carousel.',
          components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
        },
      },
      {
        name: 'viewAllLink',
        label: 'View All Events Link',
        type: 'group',
        fields: [
          {
            name: 'label',
            label: 'Link Text',
            type: 'text',
            defaultValue: 'View all',
            maxLength: CHARACTER_LIMITS.BUTTON,
            validate: validateText({ label: 'Link Text', max: CHARACTER_LIMITS.BUTTON }),
            admin: {
              placeholder: 'View all',
              components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
            },
          },
          {
            name: 'href',
            label: 'Link URL',
            type: 'text',
            defaultValue: options?.viewAllDefaultHref ?? '/news-and-events',
            validate: validateUrlOrPath(),
          },
        ],
      },
      {
        name: 'pinnedEvents',
        label: 'Curated / Pinned Events (Optional)',
        type: 'relationship',
        relationTo: 'news-and-events',
        hasMany: true,
        maxRows: options?.maxPinnedRows ?? 8,
        admin: {
          description:
            options?.pinnedDescription ??
            'Leave empty to automatically display latest events tagged with this page. Or select specific events to pin them in custom order.',
        },
      },
      {
        name: 'eventsPreview',
        type: 'ui',
        admin: {
          components: {
            Field: '@/admin/components/EventsShortcut/LinkedEventsPreview#LinkedEventsPreview',
          },
        },
      },
    ],
  }
}

export const getEventsFields = createEventsFields

// ==============================================================================
// 3. Reusable Why KIIC Advantage Cards Factory
// ==============================================================================

export const getWhyKIICFields = (options?: {
  condition?: (data: any, siblingData: any) => boolean
}): Field[] => [
  {
    name: 'whyKIIC',
    type: 'group',
    label: 'Why KIIC Content',
    admin: {
      condition: options?.condition,
      hideGutter: false,
    },
    fields: [
      {
        name: 'enabled',
        type: 'checkbox',
        label: 'Show section',
        admin: {
          description: 'Uncheck to explicitly hide the Why KIIC section on this page.',
        },
      },
      {
        name: 'title',
        label: 'Section Title',
        type: 'text',
        maxLength: CHARACTER_LIMITS.TITLE,
        validate: validateText({ label: 'Section Title', min: 3, max: CHARACTER_LIMITS.TITLE }),
        admin: {
          components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
        },
      },
      {
        name: 'description',
        label: 'Overview Description',
        type: 'textarea',
        maxLength: CHARACTER_LIMITS.DESCRIPTION,
        validate: validateText({ label: 'Overview Description', min: 10, max: CHARACTER_LIMITS.DESCRIPTION }),
        admin: {
          components: {
            Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
          },
        },
      },
      {
        name: 'items',
        label: 'Advantage Cards',
        type: 'array',
        admin: {
          description: 'Leave empty to inherit default advantage cards.',
        },
        fields: [
          {
            name: 'id',
            type: 'text',
            required: true,
            validate: validateText({ label: 'Card ID', required: true, min: 2, max: 50 }),
          },
          {
            name: 'title',
            label: 'Card Title',
            type: 'text',
            required: true,
            maxLength: CHARACTER_LIMITS.CARD_TITLE,
            validate: validateText({ label: 'Card Title', required: true, min: 3, max: CHARACTER_LIMITS.CARD_TITLE }),
            admin: {
              components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
            },
          },
          {
            name: 'icon',
            type: 'text',
            maxLength: 50,
            validate: validateText({ label: 'Icon Identifier', max: 50 }),
            admin: {
              components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
            },
          },
          {
            name: 'points',
            label: 'Bullet Points',
            type: 'array',
            fields: [
              {
                name: 'point',
                type: 'text',
                required: true,
                maxLength: CHARACTER_LIMITS.CARD_DESCRIPTION,
                validate: validateText({ label: 'Bullet Point', required: true, min: 5, max: CHARACTER_LIMITS.CARD_DESCRIPTION }),
                admin: {
                  components: {
                    Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter',
                  },
                },
              },
            ],
          },
        ],
      },
    ],
  },
]
