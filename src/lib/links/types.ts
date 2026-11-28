export type LinkType = 'internal' | 'external' | 'phone' | 'email' | 'whatsapp' | 'media'

export interface RawLinkField {
  type?: LinkType | null
  page?: string | { id?: string; slug?: string; urlNamespace?: string | null } | null
  media?: string | { id?: string; url?: string; filename?: string } | null
  url?: string | null
  phone?: string | null
  email?: string | null
  whatsapp?: string | null
  newTab?: boolean | null
}

export interface ResolvedLink {
  href: string
  target: '_blank' | '_self'
  type: LinkType
}
