export interface RouteNamespace {
  value: string
  label: string
}

export const ROUTE_NAMESPACES: readonly RouteNamespace[] = [
  {
    value: 'none',
    label: 'No Namespace (Top-Level Page)',
  },
  {
    value: 'about',
    label: 'About',
  },
  {
    value: 'about/principal',
    label: 'About › Principal',
  },
  {
    value: 'academics',
    label: 'Academics (General)',
  },
  {
    value: 'academics/ug',
    label: 'Academics › Under Graduate (UG)',
  },
  {
    value: 'academics/pg',
    label: 'Academics › Post Graduate (PG)',
  },
  {
    value: 'academics/diploma',
    label: 'Academics › Diploma',
  },
  {
    value: 'departments',
    label: 'Departments',
  },
  {
    value: 'fees',
    label: 'Fees',
  },
  {
    value: 'admission',
    label: 'Admission',
  },
  {
    value: 'placement',
    label: 'Placement',
  },
  {
    value: 'research',
    label: 'Research ',
  },
  {
    value: 'research/innovation-centre',
    label: 'Research › Innovation Centre',
  },
] as const

export type RouteNamespaceValue = (typeof ROUTE_NAMESPACES)[number]['value']

export function isValidNamespace(value: unknown): value is RouteNamespaceValue {
  if (typeof value !== 'string') return false
  return ROUTE_NAMESPACES.some((ns) => ns.value === value)
}

/**
 * Resolves the final canonical URL path for a page from its urlNamespace and single-segment slug.
 * Examples:
 * - urlNamespace: 'academics/ug', slug: 'b-tech' -> '/academics/ug/b-tech'
 * - urlNamespace: 'academics', slug: 'faculty' -> '/academics/faculty'
 * - urlNamespace: 'about', slug: 'overview' -> '/about/overview'
 * - urlNamespace: 'none' (or null), slug: 'about' -> '/about'
 */
export function resolvePageUrl(input: {
  urlNamespace?: string | null
  slug?: string | null
}): string {
  const rawNs = typeof input.urlNamespace === 'string' ? input.urlNamespace.trim().toLowerCase() : null
  const ns = rawNs && rawNs !== 'none' && isValidNamespace(rawNs) ? rawNs : null

  let cleanSlug = typeof input.slug === 'string' ? input.slug.trim().toLowerCase() : ''
  // Strip any accidental leading/trailing slashes
  cleanSlug = cleanSlug.replace(/^\/+|\/+$/g, '')

  // If slug was accidentally saved with namespace prefix (e.g. academics/ug/b-tech), take last segment
  if (cleanSlug.includes('/')) {
    cleanSlug = cleanSlug.split('/').pop() || cleanSlug
  }

  if (!cleanSlug) return '/'
  if (cleanSlug === 'home' && !ns) return '/'

  if (ns) {
    return `/${ns}/${cleanSlug}`
  }

  return `/${cleanSlug}`
}

/**
 * Parses a raw URL pathname or array of path segments into urlNamespace and single segment slug.
 * Supports multi-segment namespaces (e.g. 'academics/diploma' or 'academics/ug') via greedy matching.
 * Examples:
 * - ['academics', 'diploma', 'computer-science-engineering'] -> { urlNamespace: 'academics/diploma', slug: 'computer-science-engineering' }
 * - ['academics', 'faculty'] -> { urlNamespace: 'academics', slug: 'faculty' }
 * - ['about', 'overview'] -> { urlNamespace: 'about', slug: 'overview' }
 * - ['about'] -> { urlNamespace: null, slug: 'about' }
 */
export function parsePathSegments(segments: string[] | string): {
  urlNamespace: string | null
  slug: string
} {
  let parts: string[] = []
  if (Array.isArray(segments)) {
    parts = segments
      .flatMap((s) => s.split('/'))
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
  } else if (typeof segments === 'string') {
    parts = segments
      .split('/')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
  }

  if (parts.length === 0) {
    return { urlNamespace: null, slug: 'home' }
  }

  // Greedy match: check from longest candidate namespace prefix down to 1 segment
  for (let i = parts.length - 1; i >= 1; i--) {
    const candidateNs = parts.slice(0, i).join('/')
    if (isValidNamespace(candidateNs) && candidateNs !== 'none') {
      return {
        urlNamespace: candidateNs,
        slug: parts.slice(i).join('/'),
      }
    }
  }

  return {
    urlNamespace: null,
    slug: parts.join('/'),
  }
}
