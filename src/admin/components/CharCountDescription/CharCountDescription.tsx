'use client'

import React from 'react'
import { useField } from '@payloadcms/ui'
import { CHARACTER_LIMITS } from '@/lib/constants/limits'

interface CharCountHelperProps {
  max: number
  hint?: string
}

export const CharCountHelper: React.FC<CharCountHelperProps> = ({ max, hint }) => {
  const { value } = useField<string>()
  const val = typeof value === 'string' ? value : ''
  const length = val.length
  const isWarning = length > max * 0.85 && length <= max
  const isError = length > max

  return (
    <div
      className="field-description"
      style={{
        marginTop: '0.25rem',
        fontSize: '0.8125rem',
        color: isError ? '#d32f2f' : isWarning ? '#ed6c02' : '#888888',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '0.5rem',
      }}
    >
      <span>{hint || ''}</span>
      <span style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
        {length} / {max} chars
      </span>
    </div>
  )
}

export const TitleCount: React.FC = () => (
  <CharCountHelper max={CHARACTER_LIMITS.TITLE} hint="Main headline / title." />
)

export const SubtitleCount: React.FC = () => (
  <CharCountHelper max={CHARACTER_LIMITS.SUBTITLE} hint="Section subtitle or secondary tagline." />
)

export const EyebrowCount: React.FC = () => (
  <CharCountHelper max={CHARACTER_LIMITS.EYEBROW} hint="Section eyebrow tag or badge." />
)

export const DescriptionCount: React.FC = () => (
  <CharCountHelper max={CHARACTER_LIMITS.DESCRIPTION} hint="Descriptive narrative." />
)

export const CardTitleCount: React.FC = () => (
  <CharCountHelper max={CHARACTER_LIMITS.CARD_TITLE} hint="Card or feature title." />
)

export const CardDescriptionCount: React.FC = () => (
  <CharCountHelper max={CHARACTER_LIMITS.CARD_DESCRIPTION} hint="Card description or bullet point." />
)

export const StatValueCount: React.FC = () => (
  <CharCountHelper max={CHARACTER_LIMITS.STAT_VALUE} hint="Metric stat value (e.g. 16+, 991+)." />
)

export const StatLabelCount: React.FC = () => (
  <CharCountHelper max={CHARACTER_LIMITS.STAT_LABEL} hint="Metric stat description / label." />
)

export const ImageAltCount: React.FC = () => (
  <CharCountHelper max={CHARACTER_LIMITS.IMAGE_ALT} hint="Accessible image alt description." />
)

export const ButtonCount: React.FC = () => (
  <CharCountHelper max={CHARACTER_LIMITS.BUTTON} hint="Button or CTA label." />
)

export const FaqQuestionCount: React.FC = () => (
  <CharCountHelper max={CHARACTER_LIMITS.FAQ_QUESTION} hint="FAQ question prompt." />
)

export const FaqAnswerCount: React.FC = () => (
  <CharCountHelper max={CHARACTER_LIMITS.FAQ_ANSWER} hint="Detailed FAQ answer." />
)

export const NavLabelCount: React.FC = () => (
  <CharCountHelper max={CHARACTER_LIMITS.BUTTON} hint="Text displayed in header navigation." />
)

export const ChildLabelCount: React.FC = () => (
  <CharCountHelper max={35} hint="Text displayed in dropdown submenu." />
)

export const CtaLabelCount: React.FC = () => (
  <CharCountHelper max={CHARACTER_LIMITS.BUTTON} hint="Text displayed on header CTA button." />
)

export const FooterDescriptionCount: React.FC = () => (
  <CharCountHelper max={CHARACTER_LIMITS.DESCRIPTION} hint="Short organization description displayed in footer." />
)

export const GroupTitleCount: React.FC = () => (
  <CharCountHelper max={CHARACTER_LIMITS.CARD_TITLE} hint="Semantic title for link group." />
)

export const FooterLinkLabelCount: React.FC = () => (
  <CharCountHelper max={CHARACTER_LIMITS.BUTTON} hint="Label for footer link." />
)

export const LegalLinkLabelCount: React.FC = () => (
  <CharCountHelper max={CHARACTER_LIMITS.BUTTON} hint="Label for legal link." />
)

export const CopyrightCount: React.FC = () => (
  <CharCountHelper max={200} hint="Copyright text ({year} placeholder supported)." />
)
