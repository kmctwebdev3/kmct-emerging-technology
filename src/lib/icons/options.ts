export const iconOptions = [
  { label: 'Arrow Right', value: 'arrow-right' },
  { label: 'Phone', value: 'phone' },
  { label: 'WhatsApp', value: 'whatsapp' },
  { label: 'Email / Mail', value: 'mail' },
  { label: 'Document / File', value: 'file-text' },
  { label: 'External Link', value: 'external-link' },
  { label: 'Globe / Website', value: 'globe' },
  { label: 'Share', value: 'share-2' },
  { label: 'Briefcase', value: 'briefcase' },
  { label: 'Lightbulb', value: 'lightbulb' },
  { label: 'Target', value: 'target' },
  { label: 'Users', value: 'users' },
] as const

export type IconKey = typeof iconOptions[number]['value']
