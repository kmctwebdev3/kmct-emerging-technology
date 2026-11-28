import Link from 'next/link'
import type { FooterSectionDTO } from '@/lib/globals/types'

export interface FooterNavSectionsProps {
  sections: FooterSectionDTO[]
  variant?: 'desktop' | 'mobile'
}

export function FooterNavSections({
  sections = [],
  variant = 'desktop',
}: FooterNavSectionsProps) {
  if (sections.length === 0) return null

  if (variant === 'mobile') {
    return (
      <div className="space-y-6">
        {sections.map((section) => (
          <nav
            key={section.title}
            aria-label={`Footer ${section.title}`}
            className="pt-2"
          >
            <h5 className="text-[11.5px] font-bold tracking-[0.15em] uppercase text-white mb-3 break-words">
              {section.title}
            </h5>
            <ul className="space-y-2.5 text-[13px] text-white/75 font-light">
              {section.links.map((link) => (
                <li key={`${section.title}-${link.label}`}>
                  <Link
                    href={link.href}
                    target={link.target || '_self'}
                    rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
                    className="hover:text-white transition-colors truncate block max-w-full"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    )
  }

  // Desktop layout
  return (
    <>
      {sections.map((section) => (
        <nav
          key={section.title}
          aria-label={`Footer ${section.title}`}
          className={sections.length === 1 ? 'col-span-5' : 'col-span-3'}
        >
          <h4 className="text-sm font-semibold text-white mb-5 tracking-tight break-words">
            {section.title}
          </h4>
          <ul className="space-y-3.5 text-[13px] text-white/75 font-light">
            {section.links.map((link) => (
              <li key={`${section.title}-${link.label}`}>
                <Link
                  href={link.href}
                  target={link.target || '_self'}
                  rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
                  className="hover:text-white transition-colors truncate block max-w-full"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </>
  )
}
