import type { IconType } from 'react-icons'
import {
  FiArrowRight,
  FiPhone,
  FiMail,
  FiFileText,
  FiExternalLink,
  FiGlobe,
  FiShare2,
  FiBriefcase,
  FiTarget,
  FiUsers,
} from 'react-icons/fi'
import { FaWhatsapp, FaLightbulb } from 'react-icons/fa6'
import type { IconKey } from './options'

export const iconRegistry: Record<string, IconType> = {
  'arrow-right': FiArrowRight,
  phone: FiPhone,
  whatsapp: FaWhatsapp,
  mail: FiMail,
  'file-text': FiFileText,
  'external-link': FiExternalLink,
  globe: FiGlobe,
  'share-2': FiShare2,
  briefcase: FiBriefcase,
  lightbulb: FaLightbulb,
  target: FiTarget,
  users: FiUsers,
}

export function getIconComponent(key?: string | null): IconType | null {
  if (!key) return null
  const normalizedKey = key.trim().toLowerCase() as IconKey
  return iconRegistry[normalizedKey] || null
}
