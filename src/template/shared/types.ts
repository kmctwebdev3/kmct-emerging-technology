export interface WhyKIICItem {
  id: string
  title: string
  icon?: string | null
  points: string[]
}

export interface WhyKIICData {
  eyebrow?: string
  title: string
  description: string
  items: WhyKIICItem[]
}
