/**
 * Single source of truth for character limits across Payload CMS fields and frontend UI.
 * - Title: 50
 * - Subtitle: 70
 * - Eyebrow: 30
 * - Description: 250
 * - Card Title: 35
 * - Card Description: 120
 * - Stat Value: 15
 * - Stat Label: 35
 * - Image Alt: 100
 * - Button: 20
 * - FAQ Question: 120
 * - FAQ Answer: 500
 */
export const CHARACTER_LIMITS = {
  TITLE: 50,
  SUBTITLE: 70,
  EYEBROW: 30,
  DESCRIPTION: 250,
  CARD_TITLE: 35,
  CARD_DESCRIPTION: 120,
  STAT_VALUE: 15,
  STAT_LABEL: 35,
  IMAGE_ALT: 100,
  BUTTON: 20,
  FAQ_QUESTION: 120,
  FAQ_ANSWER: 500,
} as const

export type CharacterLimitPurpose = keyof typeof CHARACTER_LIMITS

/**
 * Resolves the character limit for a field name or purpose keyword.
 */
export function getLimitByFieldName(
  fieldName?: string,
  fallback: number = CHARACTER_LIMITS.DESCRIPTION,
  isInsideArray?: boolean,
): number {
  if (!fieldName) return fallback
  const name = fieldName.toLowerCase()

  // URLs, links, slugs, IDs, icons, phone, email should not have short artificial string caps
  if (
    name.includes('url') ||
    name.includes('link') ||
    name.includes('href') ||
    name === 'slug' ||
    name === 'icon' ||
    name === 'id' ||
    name === 'downloadurl' ||
    name.endsWith('url') ||
    name.includes('phone') ||
    name.includes('email')
  ) {
    return 500
  }

  if (name.includes('answer')) return CHARACTER_LIMITS.FAQ_ANSWER
  if (name.includes('question')) return CHARACTER_LIMITS.FAQ_QUESTION
  if (
    name.includes('statlabel') ||
    name.includes('metriclabel') ||
    name.includes('stat_label') ||
    (name.includes('stat') && name.includes('label')) ||
    (name.includes('metric') && name.includes('label'))
  ) {
    return CHARACTER_LIMITS.STAT_LABEL
  }
  if (
    name.includes('statvalue') ||
    name.includes('metricvalue') ||
    name.includes('stat_value') ||
    name === 'value' ||
    name.endsWith('value')
  ) {
    return CHARACTER_LIMITS.STAT_VALUE
  }
  if (
    name.includes('button') ||
    name === 'btn' ||
    name.includes('cta') ||
    name === 'linktext' ||
    name === 'label' ||
    name.endsWith('label') ||
    name === 'tag' ||
    name.endsWith('tag') ||
    name.includes('tag_') ||
    name.includes('_tag')
  ) {
    return CHARACTER_LIMITS.BUTTON
  }
  if (name.includes('cardtitle') || name.includes('card_title') || (name.includes('card') && name.includes('title'))) {
    return CHARACTER_LIMITS.CARD_TITLE
  }
  if (
    name.includes('carddesc') ||
    name.includes('card_desc') ||
    (name.includes('card') && name.includes('desc')) ||
    name.includes('point') ||
    name.includes('excerpt')
  ) {
    return CHARACTER_LIMITS.CARD_DESCRIPTION
  }
  if (
    name === 'alt' ||
    name.includes('imagealt') ||
    name.includes('image_alt') ||
    name.endsWith('alt') ||
    name.includes('_alt') ||
    name.includes('alttext') ||
    name.includes('alt_text')
  ) {
    return CHARACTER_LIMITS.IMAGE_ALT
  }
  if (name.includes('subtitle') || name.includes('tagline')) {
    return CHARACTER_LIMITS.SUBTITLE
  }
  if (name.includes('eyebrow') || name.includes('badge')) {
    return CHARACTER_LIMITS.EYEBROW
  }
  // If inside an array (card item), title and name are card titles
  if (isInsideArray && (name === 'title' || name === 'name' || name.endsWith('title') || name.endsWith('name'))) {
    return CHARACTER_LIMITS.CARD_TITLE
  }
  // If inside an array (card item), description is card description
  if (isInsideArray && (name === 'description' || name.endsWith('description'))) {
    return CHARACTER_LIMITS.CARD_DESCRIPTION
  }
  if (name.includes('title') || name === 'heading') {
    return CHARACTER_LIMITS.TITLE
  }
  if (name.includes('description') || name === 'text' || name === 'content' || name === 'narrative' || name === 'paragraph') {
    return CHARACTER_LIMITS.DESCRIPTION
  }

  return fallback
}
