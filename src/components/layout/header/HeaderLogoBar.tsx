"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RiMenu4Fill } from "react-icons/ri";
import Container from "@/components/layout/Container";
import { Button } from "@/components/reusable/Button";
import type { HeaderUtilityLink, HeaderAccreditationBadge } from "@/lib/globals/types";

interface HeaderLogoBarProps {
    logoSrc: string | StaticImageData;
    logoAlt: string;
    isStringLogo: boolean;
    utilityLinks?: HeaderUtilityLink[];
    accreditationBadge?: HeaderAccreditationBadge;
    onOpenMenu: () => void;
    isMenuOpen: boolean;
}

export function HeaderLogoBar({
    logoSrc,
    logoAlt,
    isStringLogo,
    utilityLinks = [],
    accreditationBadge,
    onOpenMenu,
    isMenuOpen,
}: HeaderLogoBarProps) {
    const pathname = usePathname();

    // Enforce strict limit of 5 links max from CMS
    const displayLinks = utilityLinks.slice(0, 5);

    return (
        <div className="bg-white border-b border-gray-200 xl:border-none py-2 xl:py-2.5">
            <Container className="flex items-center justify-between gap-4 sm:gap-6 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20">
                <div className="min-w-0 flex-1">
                    <Link href="/" className="inline-block max-w-full py-0.5">
                        <Image
                            src={logoSrc}
                            alt={logoAlt}
                            {...(isStringLogo ? { width: 371, height: 47 } : {})}
                            sizes="(max-width: 639px) 360px, (max-width: 1023px) 420px, 420px"
                            className="h-12 sm:h-12 md:h-14 xl:h-14 w-auto max-w-full sm:max-w-[380px] md:max-w-[420px] xl:max-w-[420px] object-contain object-left"
                            priority
                        />
                    </Link>
                </div>

                {/* Desktop Top Utilities (100% CMS-Driven, Capped at 5) */}
                {(displayLinks.length > 0 || accreditationBadge?.enabled) && (
                    <div className="hidden xl:flex shrink-0 items-center gap-5 2xl:gap-6 text-[13px] font-medium text-muted">
                        {displayLinks.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    target={item.target || "_self"}
                                    rel={item.target === "_blank" ? "noopener noreferrer" : undefined}
                                    className={`whitespace-nowrap transition-colors py-1 ${isActive
                                        ? "text-primary font-bold border-b-2 border-primary"
                                        : "hover:text-primary"
                                        }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}

                        {/* Dynamic Accreditation Badge */}
                        {accreditationBadge?.enabled && (
                            <div className="flex items-center gap-2 pl-3 border-l border-gray-200 whitespace-nowrap">
                                <div className="flex flex-col text-[10px] leading-tight text-gray-500 font-semibold text-right">
                                    <span className="text-primary font-bold tracking-tight">
                                        {accreditationBadge.title}
                                    </span>
                                    <span className="text-gray-400">
                                        {accreditationBadge.subtitle}
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Mobile / Tablet Menu Button */}
                <Button
                    variant="icon"
                    size="iconSm"
                    aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-navigation-drawer"
                    onClick={onOpenMenu}
                    className="xl:hidden shrink-0 text-primary hover:bg-secondary/70"
                >
                    <RiMenu4Fill className="h-6 w-6" />
                </Button>
            </Container>
        </div>
    );
}
