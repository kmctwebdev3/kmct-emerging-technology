import type { Validate } from 'payload'

export const validateText = (options?: {
  label?: string
  min?: number
  max?: number
  required?: boolean
}): Validate => {
  return (value) => {
    if (value === undefined || value === null || value === '') {
      if (options?.required) return `${options?.label || 'This field'} is required.`
      return true
    }

    if (typeof value !== 'string')
      return `${options?.label || 'This field'} must be a valid text string.`

    const trimmed = value.trim()

    if (trimmed.length === 0) {
      if (options?.required) return `${options?.label || 'This field'} is required.`
      return true
    }

    if (options?.min !== undefined && trimmed.length < options.min) {
      return `${options?.label || 'This field'} must be at least ${options.min} characters.`
    }

    if (options?.max !== undefined && trimmed.length > options.max) {
      return `${options?.label || 'This field'} must be no more than ${options.max} characters.`
    }

    return true
  }
}

export const validateUrlOrPath = (options?: { required?: boolean }): Validate => {
  return (value) => {
    if (value === undefined || value === null || value === '') {
      if (options?.required) return 'Target link is required.'
      return true
    }
    if (typeof value !== 'string') return 'Target link must be a text string.'
    const trimmed = value.trim()
    if (trimmed.length === 0) {
      if (options?.required) return 'Target link is required.'
      return true
    }
    const isPath = trimmed.startsWith('/') || trimmed.startsWith('#')
    let isUrl = false
    try {
      new URL(trimmed)
      isUrl = true
    } catch (_e) {
      isUrl = false
    }
    if (!isPath && !isUrl) {
      return 'Target link must be a valid relative path (e.g. /about) or absolute URL (e.g. https://example.com).'
    }
    return true
  }
}
