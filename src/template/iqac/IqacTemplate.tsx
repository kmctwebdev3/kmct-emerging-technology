import React from 'react'
import type { IqacPageData } from './types'
import ReusableHero from '@/components/reusable/ReusableHero'
import {
  IqacCoordinatorSection,
  IqacStatsSection,
  IqacAboutSection,
  IqacCompositionSection,
  IqacAuditFrameworkSection,
  IqacCoreFrameworkSection,
  IqacInitiativesSection,
  IqacCtaSection,
} from '@/components/sections/iqac'

export interface IqacTemplateProps {
  data: IqacPageData
  children?: React.ReactNode
}

/**
 * Internal Quality Assurance Cell (IQAC) Template Component.
 * Establishes developer-owned section composition:
 * 1. ReusableHero (IQAC Banner & Breadcrumb)
 * 2. IqacCoordinatorSection (Coordinator Message & Portrait)
 * 3. IqacStatsSection (5 Key Quality & Accreditation Metrics Strip)
 * 4. IqacAboutSection (About the IQAC & Featured Quality Quote)
 * 5. IqacCompositionSection (Statutory Committee Composition Table)
 * 6. IqacAuditFrameworkSection (Audit Framework & Cycles - Section 1 with bg-primary)
 * 7. IqacCoreFrameworkSection (Continuous Quality Improvement & Feedback Loops)
 * 8. IqacInitiativesSection (Faculty Engagement & Quality Initiatives Grid)
 * 9. IqacCtaSection (IQAC Policy, AQAR Download & Contacts - Section 2 with bg-primary)
 */
export function IqacTemplate({ data, children }: IqacTemplateProps) {
  const showHero = data?.visibility?.hero !== false
  const showCoordinator = data?.visibility?.coordinator !== false
  const showStats = data?.visibility?.stats !== false
  const showAbout = data?.visibility?.about !== false
  const showComposition = data?.visibility?.composition !== false
  const showAuditFramework = data?.visibility?.auditFramework !== false
  const showCoreFramework = data?.visibility?.coreFramework !== false
  const showInitiatives = data?.visibility?.initiatives !== false
  const showCta = data?.visibility?.cta !== false

  const heroData = {
    title: data?.hero?.title || 'Internal Quality Assurance Cell (IQAC)',
    description: data?.hero?.description,
    backgroundImage: data?.hero?.backgroundImage || '/assets/about/about-hero-fallback.png',
    imageAlt: data?.hero?.imageAlt || 'KMCT CEET IQAC Cell',
  }

  return (
    <main data-template="iqac" className="bg-white min-h-screen">
      {/* 1. Hero Section */}
      {showHero && <ReusableHero data={heroData} />}

      {/* 2. Coordinator Message */}
      {showCoordinator && data?.coordinator && (
        <IqacCoordinatorSection data={data.coordinator} />
      )}

      {/* 3. Key Metrics Strip */}
      {showStats && data?.stats && data.stats.length > 0 && (
        <IqacStatsSection stats={data.stats} />
      )}

      {/* 4. About the IQAC */}
      {showAbout && data?.about && (
        <IqacAboutSection data={data.about} />
      )}

      {/* 5. Composition & Governance Table */}
      {showComposition && data?.composition && (
        <IqacCompositionSection data={data.composition} />
      )}

      {/* 6. Audit Framework & Cycles (bg-primary section 1) */}
      {showAuditFramework && data?.auditFramework && (
        <IqacAuditFrameworkSection
          data={data.auditFramework}
          bgClassName="bg-primary"
          cardVariant="white"
        />
      )}

      {/* 7. IQAC Core Framework */}
      {showCoreFramework && data?.coreFramework && (
        <IqacCoreFrameworkSection data={data.coreFramework} />
      )}

      {/* 8. Faculty Engagement & Initiatives */}
      {showInitiatives && data?.initiatives && (
        <IqacInitiativesSection data={data.initiatives} />
      )}

      {/* 9. Quality Documentation & CTA (bg-primary section 2) */}
      {showCta && data?.cta && (
        <IqacCtaSection data={data.cta} bgClassName="bg-primary" />
      )}

      {children}
    </main>
  )
}

export default IqacTemplate

