import React from 'react'
import type { SiteFooterData } from '@/lib/globals/types'
import Container from './Container'
import {
  FooterBrand,
  FooterCta,
  FooterNavSections,
  FooterSocials,
  FooterContact,
  FooterBottomBar,
} from './footer'

export interface SiteFooterProps {
  data: SiteFooterData
}

/**
 * Production SiteFooter Component.
 * Orchestrates modular footer subcomponents (Brand, CTA, Navigation, Socials, Contact, BottomBar).
 * Uses official logo from @/assets/logo with CMS dynamic overrides.
 */
export default function SiteFooter({ data }: SiteFooterProps) {
  const {
    brandName,
    logo,
    description,
    sections = [],
    contactInfo = {},
    socialLinks = [],
    legalLinks = [],
    copyrightText,
    cta,
  } = data

  return (
    <footer className="bg-primary text-white selection:bg-white/20">
      <Container className="py-12 md:py-16 lg:py-20">
        {/* Top Brand Header: Logo from @/assets/logo (left) + Institutional Description (right) */}
        <FooterBrand
          logoUrl={logo}
          brandName={brandName}
          description={description}
        />

        {/* ========================================================= */}
        {/* DESKTOP 4-COLUMN GRID                                     */}
        {/* ========================================================= */}
        <div className="hidden lg:grid mt-16 xl:mt-20 grid-cols-12 gap-8 items-start">
          {/* Column 1: Dynamic CTA Button & Site Settings Contact Details */}
          <div className="col-span-4 pr-6 space-y-6">
            <FooterCta cta={cta} variant="desktop" />
            <FooterContact contactInfo={contactInfo} variant="desktop" />
          </div>

          {/* Columns 2 & 3: Dynamic Nav Link Groups (e.g. Quick Links, Other Links) */}
          <FooterNavSections sections={sections} variant="desktop" />

          {/* Column 4: Follow Us Social Media Links */}
          <FooterSocials socialLinks={socialLinks} variant="desktop" />
        </div>

        {/* ========================================================= */}
        {/* MOBILE / TABLET STACKED LAYOUT                            */}
        {/* ========================================================= */}
        <div className="block lg:hidden mt-8 space-y-8">
          <div className="border-t border-white/10 pt-6">
            <FooterCta cta={cta} variant="mobile" />
          </div>

          <FooterNavSections sections={sections} variant="mobile" />

          <div className="border-t border-white/10 pt-6 space-y-4">
            <FooterSocials socialLinks={socialLinks} variant="mobile" />
            <FooterContact contactInfo={contactInfo} variant="mobile" />
          </div>
        </div>

        {/* Bottom Bar: Dynamic Copyright & Legal Links */}
        <FooterBottomBar
          copyrightText={copyrightText}
          legalLinks={legalLinks}
        />
      </Container>
    </footer>
  )
}
