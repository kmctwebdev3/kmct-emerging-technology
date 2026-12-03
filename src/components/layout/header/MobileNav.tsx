"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiX, HiChevronDown } from "react-icons/hi";
import ButtonLink from "@/components/reusable/ButtonLink";
import { Button } from "@/components/reusable/Button";
import { Animate, Stagger } from "@/components/animations";
import type {
    HeaderNavigationItem,
    HeaderPrimaryCTA,
    HeaderUtilityLink,
} from "@/lib/globals/types";
import { useNavActive } from "./useNavActive";

interface MobileNavProps {
    isOpen: boolean;
    onClose: () => void;
    navigation: HeaderNavigationItem[];
    primaryCTA?: HeaderPrimaryCTA;
    utilityLinks?: HeaderUtilityLink[];
    logoSrc: string | StaticImageData;
    logoAlt: string;
    isStringLogo: boolean;
}

export function MobileNav({
    isOpen,
    onClose,
    navigation,
    primaryCTA,
    utilityLinks = [],
    logoSrc,
    logoAlt,
    isStringLogo,
}: MobileNavProps) {

    const pathname = usePathname();
    const { isChildActive, isItemActive, isTopLevelActive } = useNavActive();

    const [expandedMobileMenus, setExpandedMobileMenus] = useState<Record<string, boolean>>({});

    const toggleMobileSubmenu = (label: string) => {
        setExpandedMobileMenus((prev) => ({
            ...prev,
            [label]: !prev[label],
        }));
    };

    return (
        <>
            {/* Backdrop */}
            <div
                className={`fixed inset-0 z-[90] bg-black/40 backdrop-blur-xs transition-opacity duration-300 xl:hidden ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                onClick={onClose}
                aria-hidden="true"
            />

            {/* Off-canvas Drawer Panel */}
            <div
                id="mobile-navigation-drawer"
                className={`fixed inset-y-0 right-0 z-[100] w-full max-w-sm bg-white shadow-2xl transition-transform duration-300 ease-out xl:hidden flex flex-col ${isOpen ? "translate-x-0" : "translate-x-full pointer-events-none"
                    }`}
                role="dialog"
                aria-modal="true"
                aria-hidden={!isOpen}
                aria-label="Mobile Navigation"
            >
                {/* Header of mobile menu */}
                <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-2.5 border-b border-gray-200 bg-white/95 backdrop-blur-md">
                    <Link href="/" onClick={onClose} className="inline-block min-w-0 max-w-[280px] flex-1">
                        <Image
                            src={logoSrc}
                            alt={logoAlt}
                            {...(isStringLogo ? { width: 371, height: 47 } : {})}
                            sizes="280px"
                            className="h-10 sm:h-11 w-auto max-w-full object-contain object-left"
                            priority
                        />
                    </Link>
                    <Button
                        variant="icon"
                        size="iconSm"
                        onClick={onClose}
                        aria-label="Close navigation menu"
                        className="shrink-0 rounded-full bg-gray-100 hover:bg-secondary hover:text-primary text-muted transition-colors p-2"
                    >
                        <HiX className="h-5 w-5" />
                    </Button>
                </div>

                {/* Mobile Quick Utilities (Dynamic, Capped at 5) */}
                {utilityLinks.length > 0 && (
                    <div className="flex items-center gap-2 px-5 py-2.5 bg-gray-50 border-b border-gray-100 overflow-x-auto text-xs">
                        {utilityLinks.slice(0, 5).map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    target={item.target || "_self"}
                                    rel={item.target === "_blank" ? "noopener noreferrer" : undefined}
                                    onClick={onClose}
                                    className={`px-3 py-1 rounded-md font-semibold transition-colors whitespace-nowrap ${isActive
                                        ? "bg-primary text-white"
                                        : "bg-white border border-gray-200 text-primary hover:bg-secondary"
                                        }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </div>
                )}

                {/* Scrollable links */}
                <div className="flex-1 overflow-y-auto px-5 py-6 hide-scrollbar">

                    {isOpen && (
                        <Stagger trigger="mount" staggerChildren={0.06} delayChildren={0.12} className="flex flex-col gap-1.5">
                            {navigation.map((link, indenx) => {
                                const hasChildren = link.children && link.children.length > 0;
                                const childHrefs = link.children?.map((c) => c.href) ?? [];
                                const isActive = isTopLevelActive(link);
                                const isExpanded = expandedMobileMenus[link.label] ?? false;

                                return (
                                    <Animate
                                        key={`${link.label || link.href || 'nav'}-${indenx}`}
                                        variant="fadeRight"
                                        delay={indenx * 0.06}
                                        duration={0.5}
                                        trigger="mount"
                                        className={`flex flex-col rounded-xl transition-all duration-200 ${isActive ? "bg-secondary/60" : ""
                                            }`}
                                    >
                                        <div className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors group">
                                            {link.href ? (
                                                <Link
                                                    href={link.href}
                                                    target={link.target}
                                                    rel={link.target === "_blank" ? "noopener noreferrer" : undefined}
                                                    aria-current={isActive ? "page" : undefined}
                                                    onClick={() => !hasChildren && onClose()}
                                                    className={`flex-1 text-base font-semibold transition-colors ${isActive
                                                        ? "text-primary font-bold"
                                                        : "text-dark group-hover:text-primary"
                                                        }`}
                                                >
                                                    {link.label}
                                                </Link>
                                            ) : (
                                                <button
                                                    type="button"
                                                    onClick={() => toggleMobileSubmenu(link.label)}
                                                    className={`flex-1 text-left text-base font-semibold transition-colors cursor-pointer ${isActive
                                                        ? "text-primary font-bold"
                                                        : "text-dark group-hover:text-primary"
                                                        }`}
                                                >
                                                    {link.label}
                                                </button>
                                            )}

                                            {hasChildren && (
                                                <button
                                                    type="button"
                                                    onClick={() => toggleMobileSubmenu(link.label)}
                                                    className={`h-9 w-9 flex items-center justify-center rounded-lg border transition-all ${isExpanded
                                                        ? "bg-primary text-white border-transparent shadow-xs"
                                                        : "bg-gray-50 border-gray-100 text-muted hover:bg-gray-100 hover:text-dark"
                                                        }`}
                                                    aria-label={`Toggle ${link.label} submenu`}
                                                    aria-expanded={isExpanded}
                                                >
                                                    <HiChevronDown
                                                        className={`h-4 w-4 transition-transform duration-300 ${isExpanded ? "-rotate-180" : ""
                                                            }`}
                                                    />
                                                </button>
                                            )}
                                        </div>

                                        {/* Mobile Submenu (Accordion) */}
                                        {hasChildren && (
                                            <div
                                                className={`overflow-hidden transition-all duration-300 ease-in-out flex flex-col gap-0 pl-4 ml-4 border-l-2 border-primary/20 ${isExpanded
                                                    ? "max-h-[1000px] opacity-100 my-1.5 pb-1"
                                                    : "max-h-0 opacity-0 my-0 py-0"
                                                    }`}
                                            >
                                                {link.children!.map((child, childIndex) => {
                                                    const hasSubChildren = child.children && child.children.length > 0;
                                                    const isChildLinkActive = isItemActive(child, childHrefs);
                                                    const subKey = `${link.label}-${child.label}`;
                                                    const isSubExpanded = expandedMobileMenus[subKey] ?? false;
                                                    const subChildHrefs = child.children?.map((c) => c.href) ?? [];

                                                    if (hasSubChildren) {
                                                        return (
                                                            <div key={childIndex} className="flex flex-col">
                                                                <div className="flex items-center justify-between py-1">
                                                                    {child.href ? (
                                                                        <Link
                                                                            href={child.href}
                                                                            target={child.target}
                                                                            rel={child.target === "_blank" ? "noopener noreferrer" : undefined}
                                                                            onClick={onClose}
                                                                            className={`flex-1 px-3 py-2 text-sm font-medium rounded-lg transition-all ${isChildLinkActive
                                                                                ? "bg-secondary text-primary font-semibold"
                                                                                : "text-gray-700 hover:bg-gray-100/80 hover:text-primary"
                                                                                }`}
                                                                        >
                                                                            {child.label}
                                                                        </Link>
                                                                    ) : (
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => toggleMobileSubmenu(subKey)}
                                                                            className={`flex-1 text-left px-3 py-2 text-sm font-medium rounded-lg transition-all cursor-pointer ${isChildLinkActive
                                                                                ? "text-primary font-semibold"
                                                                                : "text-gray-700 hover:text-primary"
                                                                                }`}
                                                                        >
                                                                            {child.label}
                                                                        </button>
                                                                    )}
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => toggleMobileSubmenu(subKey)}
                                                                        className={`h-7 w-7 flex items-center justify-center rounded-md border transition-all ${isSubExpanded
                                                                            ? "bg-primary text-white border-transparent shadow-xs"
                                                                            : "bg-gray-50 border-gray-200 text-muted hover:bg-gray-100 hover:text-dark"
                                                                            }`}
                                                                        aria-label={`Toggle ${child.label} submenu`}
                                                                        aria-expanded={isSubExpanded}
                                                                    >
                                                                        <HiChevronDown
                                                                            className={`h-3.5 w-3.5 transition-transform duration-300 ${isSubExpanded ? "-rotate-180" : ""
                                                                                }`}
                                                                        />
                                                                    </button>
                                                                </div>

                                                                {/* Level-2 Nested Submenu */}
                                                                <div
                                                                    className={`overflow-hidden transition-all duration-300 ease-in-out flex flex-col gap-0.5 pl-3 ml-3 border-l-2 border-primary/20 ${isSubExpanded
                                                                        ? "max-h-[500px] opacity-100 my-1 pb-1"
                                                                        : "max-h-0 opacity-0 my-0 py-0"
                                                                        }`}
                                                                >
                                                                    {child.children!.map((subChild, subIndex) => {
                                                                        const isSubActive = isChildActive(subChild.href, subChildHrefs);
                                                                        return (
                                                                            <Link
                                                                                key={subIndex}
                                                                                href={subChild.href ?? "#"}
                                                                                target={subChild.target}
                                                                                rel={subChild.target === "_blank" ? "noopener noreferrer" : undefined}
                                                                                onClick={onClose}
                                                                                className={`block px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${isSubActive
                                                                                    ? "bg-secondary text-primary font-semibold"
                                                                                    : "text-muted hover:bg-gray-100/80 hover:text-primary"
                                                                                    }`}
                                                                            >
                                                                                {subChild.label}
                                                                            </Link>
                                                                        );
                                                                    })}
                                                                </div>
                                                            </div>
                                                        );
                                                    }

                                                    return (
                                                        <Link
                                                            key={childIndex}
                                                            href={child.href ?? "#"}
                                                            target={child.target}
                                                            rel={
                                                                child.target === "_blank"
                                                                    ? "noopener noreferrer"
                                                                    : undefined
                                                            }
                                                            onClick={onClose}
                                                            className={`block px-3 py-2 text-sm font-medium rounded-lg transition-all ${isChildLinkActive
                                                                ? "bg-secondary text-primary font-semibold"
                                                                : "text-muted hover:bg-gray-100/80 hover:text-primary"
                                                                }`}
                                                        >
                                                            {child.label}
                                                        </Link>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </Animate>
                                );
                            })}
                        </Stagger>
                    )}
                </div>

                {/* Mobile Primary CTA */}
                {primaryCTA && isOpen && (
                    <Animate
                        variant="fadeUp"
                        trigger="mount"
                        delay={0.12 + navigation.length * 0.06}
                        className="p-5 border-t border-gray-100 bg-white/95 backdrop-blur-md mt-auto shadow-lg"
                    >
                        <ButtonLink
                            href={primaryCTA.href}
                            target={primaryCTA.target}
                            rel={primaryCTA.target === "_blank" ? "noopener noreferrer" : undefined}
                            variant="primary"
                            onClick={onClose}
                            className="w-full justify-center py-3 text-sm font-semibold shadow-md hover:shadow-lg transition-all"
                        >
                            {primaryCTA.label}
                        </ButtonLink>
                    </Animate>
                )}
            </div>
        </>
    );
}
