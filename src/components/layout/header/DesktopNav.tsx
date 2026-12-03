
import Link from "next/link";
import { HiChevronDown, HiChevronRight } from "react-icons/hi";
import Container from "@/components/layout/Container";
import ButtonLink from "@/components/reusable/ButtonLink";
import type { HeaderNavigationItem, HeaderPrimaryCTA } from "@/lib/globals/types";
import { useNavActive } from "./useNavActive";

interface DesktopNavProps {
    navigation: HeaderNavigationItem[];
    primaryCTA?: HeaderPrimaryCTA;
    isScrolled: boolean;
}

export function DesktopNav({ navigation, primaryCTA, isScrolled }: DesktopNavProps) {
    const { isChildActive, isItemActive, isTopLevelActive } = useNavActive();

    return (
        <div
            className={`hidden xl:block transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${isScrolled
                ? "fixed top-0 left-0 right-0 z-50 pt-2 px-4 sm:px-6 lg:px-8"
                : "relative w-full pt-0 px-0 bg-primary"
                }`}
        >
            <div
                className={`mx-auto transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] w-full ${isScrolled ? "max-w-full px-0 xl:px-8" : "max-w-none"
                    }`}
            >
                <Container
                    className={`backdrop-blur-md flex items-center justify-between gap-4 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${isScrolled
                        ? "bg-primary h-14 2xl:h-16 rounded-2xl px-6 shadow-xl"
                        : "bg-transparent min-h-14 2xl:min-h-16 rounded-none px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20"
                        }`}
                >
                    {/* Desktop Navigation Links */}
                    <nav
                        className={`hidden xl:flex min-w-0 items-center transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${isScrolled ? "gap-4 2xl:gap-6" : "gap-5 2xl:gap-7"
                            }`}
                        aria-label="Main navigation"
                    >
                        {navigation.map((link, index) => {
                            const hasChildren = link.children && link.children.length > 0;
                            const childHrefs = link.children?.map((c) => c.href) ?? [];
                            const isActive = isTopLevelActive(link);

                            if (hasChildren || !link.href) {
                                return (
                                    <div key={index} className="group relative">
                                        {link.href ? (
                                            <Link
                                                href={link.href}
                                                target={link.target}
                                                rel={
                                                    link.target === "_blank"
                                                        ? "noopener noreferrer"
                                                        : undefined
                                                }
                                                aria-current={
                                                    isActive ? "page" : undefined
                                                }
                                                className={`relative flex items-center gap-1 whitespace-nowrap text-[13px] 2xl:text-sm font-medium text-white transition-all duration-300 ${isScrolled ? "py-1" : "py-1.5"
                                                    } ${isActive
                                                        ? "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-white after:rounded-full"
                                                        : "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-white after:rounded-full after:transition-all after:duration-300 hover:after:w-full"
                                                    }`}
                                            >
                                                {link.label}
                                                {hasChildren && (
                                                    <HiChevronDown className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-rotate-180 text-white/80" />
                                                )}
                                            </Link>
                                        ) : (
                                            <button
                                                type="button"
                                                className={`relative flex items-center gap-1 whitespace-nowrap text-[13px] 2xl:text-sm font-medium text-white transition-all duration-300 cursor-pointer ${isScrolled ? "py-1" : "py-1.5"
                                                    } ${isActive
                                                        ? "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-white after:rounded-full"
                                                        : "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-white after:rounded-full after:transition-all after:duration-300 hover:after:w-full"
                                                    }`}
                                            >
                                                {link.label}
                                                {hasChildren && (
                                                    <HiChevronDown className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-rotate-180 text-white/80" />
                                                )}
                                            </button>
                                        )}

                                        {/* Dropdown Menu */}
                                        {hasChildren && (
                                            <div className="invisible absolute left-0 top-full z-50 pt-3 opacity-0 translate-y-1 transition-all duration-200 ease-out group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0">
                                                <div className="min-w-[220px] rounded-xl bg-white p-2 shadow-xl ring-1 ring-black/5">
                                                    {link.children!.map(
                                                        (child, childIndex) => {
                                                            const hasSubChildren = child.children && child.children.length > 0;
                                                            const isChildLinkActive = isItemActive(child, childHrefs);
                                                            const subChildHrefs = child.children?.map((c) => c.href) ?? [];

                                                            if (hasSubChildren) {
                                                                return (
                                                                    <div key={childIndex} className="group/sub relative">
                                                                        {child.href ? (
                                                                            <Link
                                                                                href={child.href}
                                                                                target={child.target}
                                                                                rel={
                                                                                    child.target === "_blank"
                                                                                        ? "noopener noreferrer"
                                                                                        : undefined
                                                                                }
                                                                                className={`flex items-center justify-between gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${isChildLinkActive
                                                                                    ? "bg-secondary text-primary font-semibold"
                                                                                    : "text-gray-700 hover:bg-gray-50 hover:text-primary"
                                                                                    }`}
                                                                            >
                                                                                <span>{child.label}</span>
                                                                                <HiChevronRight className="h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200 group-hover/sub:translate-x-0.5 group-hover/sub:text-primary" />
                                                                            </Link>
                                                                        ) : (
                                                                            <button
                                                                                type="button"
                                                                                className={`w-full flex items-center justify-between gap-3 text-left rounded-lg px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${isChildLinkActive
                                                                                    ? "bg-secondary text-primary font-semibold"
                                                                                    : "text-gray-700 hover:bg-gray-50 hover:text-primary"
                                                                                    }`}
                                                                            >
                                                                                <span>{child.label}</span>
                                                                                <HiChevronRight className="h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200 group-hover/sub:translate-x-0.5 group-hover/sub:text-primary" />
                                                                            </button>
                                                                        )}

                                                                        {/* Level-2 Flyout Submenu */}
                                                                        <div className="invisible absolute left-full top-0 z-50 pl-2 opacity-0 -translate-x-1 transition-all duration-200 ease-out group-hover/sub:visible group-hover/sub:opacity-100 group-hover/sub:translate-x-0 group-focus-within/sub:visible group-focus-within/sub:opacity-100 group-focus-within/sub:translate-x-0">
                                                                            <div className="min-w-[220px] rounded-xl bg-white p-2 shadow-xl ring-1 ring-black/5">
                                                                                {child.children!.map((subChild, subIndex) => {
                                                                                    const isSubActive = isChildActive(subChild.href, subChildHrefs);
                                                                                    return (
                                                                                        <Link
                                                                                            key={subIndex}
                                                                                            href={subChild.href ?? "#"}
                                                                                            target={subChild.target}
                                                                                            rel={
                                                                                                subChild.target === "_blank"
                                                                                                    ? "noopener noreferrer"
                                                                                                    : undefined
                                                                                            }
                                                                                            className={`block rounded-lg px-4 py-2 text-sm font-medium transition-colors ${isSubActive
                                                                                                ? "bg-secondary text-primary font-semibold"
                                                                                                : "text-gray-700 hover:bg-gray-50 hover:text-primary"
                                                                                                }`}
                                                                                        >
                                                                                            {subChild.label}
                                                                                        </Link>
                                                                                    );
                                                                                })}
                                                                            </div>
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
                                                                        child.target ===
                                                                            "_blank"
                                                                            ? "noopener noreferrer"
                                                                            : undefined
                                                                    }
                                                                    className={`block rounded-lg px-4 py-2 text-sm font-medium transition-colors ${isChildLinkActive
                                                                        ? "bg-secondary text-primary font-semibold"
                                                                        : "text-gray-700 hover:bg-gray-50 hover:text-primary"
                                                                        }`}
                                                                >
                                                                    {child.label}
                                                                </Link>
                                                            );
                                                        }
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            }

                            return (
                                <Link
                                    key={`${link.label || link.href || 'nav'}-${index}`}
                                    href={link.href}
                                    target={link.target}
                                    rel={
                                        link.target === "_blank"
                                            ? "noopener noreferrer"
                                            : undefined
                                    }
                                    aria-current={isActive ? "page" : undefined}
                                    className={`relative whitespace-nowrap text-[13px] 2xl:text-sm font-medium text-white transition-all duration-300 ${isScrolled ? "py-1" : "py-1.5"
                                        } ${isActive
                                            ? "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-white after:rounded-full"
                                            : "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-white after:rounded-full after:transition-all after:duration-300 hover:after:w-full"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Desktop Primary CTA */}
                    {primaryCTA && (
                        <ButtonLink
                            href={primaryCTA.href}
                            target={primaryCTA.target}
                            rel={
                                primaryCTA.target === "_blank"
                                    ? "noopener noreferrer"
                                    : undefined
                            }
                            size="sm"
                            variant="header"
                            className={`hidden xl:inline-flex shrink-0 transition-all duration-500 ${isScrolled ? "scale-95 shadow-md" : "scale-100"
                                }`}
                        >
                            {primaryCTA.label}
                        </ButtonLink>
                    )}
                </Container>
            </div>
        </div>
    );
}
