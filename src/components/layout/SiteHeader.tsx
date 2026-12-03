"use client";

import { useState, useEffect } from "react";
import type { SiteHeaderData } from "@/lib/globals/types";
import logo from "@/assets/logo/logo.jpg";
import { HeaderLogoBar } from "./header/HeaderLogoBar";
import { DesktopNav } from "./header/DesktopNav";
import { MobileNav } from "./header/MobileNav";

interface SiteHeaderProps {
    data?: SiteHeaderData;
}

const SiteHeader = ({ data }: SiteHeaderProps) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        let isCurrentlyScrolled = false;
        const handleScroll = () => {
            const currentScroll = window.scrollY;
            if (!isCurrentlyScrolled && currentScroll > 80) {
                isCurrentlyScrolled = true;
                setIsScrolled(true);
            } else if (isCurrentlyScrolled && currentScroll < 15) {
                isCurrentlyScrolled = false;
                setIsScrolled(false);
            }
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (!isMenuOpen) {
            document.body.style.overflow = "";
            return;
        }

        document.body.style.overflow = "hidden";

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsMenuOpen(false);
            }
        };

        const mediaQuery = window.matchMedia("(min-width: 1280px)");
        const handleBreakpointChange = (event: MediaQueryListEvent) => {
            if (event.matches) {
                setIsMenuOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        mediaQuery.addEventListener("change", handleBreakpointChange);

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKeyDown);
            mediaQuery.removeEventListener("change", handleBreakpointChange);
        };
    }, [isMenuOpen]);

    const rawNavigation = data?.navigation ?? [];
    const hasHome = rawNavigation.some(
        (item) => item.label?.trim().toLowerCase() === "home" || item.href === "/"
    );
    const navigation = hasHome
        ? rawNavigation
        : [{ label: "Home", href: "/" }, ...rawNavigation];
    const primaryCTA = data?.primaryCTA;
    const utilityLinks = data?.utilityLinks;
    const accreditationBadge = data?.accreditationBadge;
    const logoSrc = data?.logo || logo;
    const logoAlt = data?.siteName || "KMCT Incubation Centre Logo";
    const isStringLogo = typeof logoSrc === "string";

    return (
        <header className="w-full sticky top-0 z-[60] bg-white xl:relative xl:bg-transparent xl:z-50 shadow-sm xl:shadow-none">
            {/* Top Logo Section (Normal scroll flow) */}
            <HeaderLogoBar
                logoSrc={logoSrc}
                logoAlt={logoAlt}
                isStringLogo={isStringLogo}
                utilityLinks={utilityLinks}
                accreditationBadge={accreditationBadge}
                onOpenMenu={() => setIsMenuOpen(true)}
                isMenuOpen={isMenuOpen}
            />

            {/* Fixed Navigation Bar (Desktop) */}
            <DesktopNav
                navigation={navigation}
                primaryCTA={primaryCTA}
                isScrolled={isScrolled}
            />

            {/* Mobile / Tablet Navigation Overlay & Drawer */}
            <MobileNav
                isOpen={isMenuOpen}
                onClose={() => setIsMenuOpen(false)}
                navigation={navigation}
                primaryCTA={primaryCTA}
                utilityLinks={utilityLinks}
                logoSrc={logoSrc}
                logoAlt={logoAlt}
                isStringLogo={isStringLogo}
            />
        </header>
    );
};

export default SiteHeader;