"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RiMenu4Fill } from "react-icons/ri";
import Container from "@/components/layout/Container";
import { Button } from "@/components/reusable/Button";
import type { HeaderUtilityLink, HeaderAccreditationBadge } from "@/lib/globals/types";

interface HeaderLogoBarProps {
    logoSrc: any;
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
        <div className="bg-white border-b border-primary-light xl:border-none py-1 md:py-2">
            <Container className="flex items-center justify-between">
                <div className="flex items-center gap-4 md:gap-6">
                    <Link href="/" className="inline-block py-1">
                        <Image
                            src={logoSrc}
                            alt={logoAlt}
                            {...(isStringLogo
                                ? { width: 490, height: 120 }
                                : { sizes: "(max-width: 1023px) 400px, 440px" })}
                            className="h-14 md:h-16 lg:h-20 w-auto object-contain max-w-[400px]"
                            priority
                        />
                    </Link>
                </div>

                {/* Desktop Top Utilities (100% CMS-Driven, Capped at 5) */}
                {(displayLinks.length > 0 || accreditationBadge?.enabled) && (
                    <div className="hidden xl:flex items-center gap-6 text-[13px] font-medium text-muted">
                        {displayLinks.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    target={item.target || "_self"}
                                    rel={item.target === "_blank" ? "noopener noreferrer" : undefined}
                                    className={`transition-colors py-1 ${isActive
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
                            <div className="flex items-center gap-2 pl-3 border-l border-gray-200">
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
                    onClick={onOpenMenu}
                    className="xl:hidden text-primary"
                >
                    <RiMenu4Fill className="h-6 w-6" />
                </Button>
            </Container>
        </div>
    );
}
