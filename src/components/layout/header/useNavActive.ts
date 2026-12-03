"use client";

import { usePathname } from "next/navigation";
import type { HeaderNavigationItem } from "@/lib/globals/types";

export const normalizePath = (path?: string | null) => {
    if (!path) return "";
    const clean = path.replace(/\/+$/, "");
    return clean === "" ? "/" : clean;
};

export function useNavActive() {
    const pathname = usePathname();

    const isChildActive = (childHref?: string, siblingHrefs: (string | undefined)[] = []) => {
        if (!childHref) return false;
        const currentPath = normalizePath(pathname);
        const targetPath = normalizePath(childHref);

        if (currentPath === targetPath) return true;

        // If currentPath is a deeper subpath (e.g. /about/governing-body/detail),
        // only consider this child active if no other sibling child is a more specific match.
        if (targetPath !== "/" && currentPath.startsWith(`${targetPath}/`)) {
            const hasMoreSpecificSibling = siblingHrefs.some((sibling) => {
                if (!sibling || sibling === childHref) return false;
                const siblingPath = normalizePath(sibling);
                return (
                    siblingPath.length > targetPath.length &&
                    (currentPath === siblingPath || currentPath.startsWith(`${siblingPath}/`))
                );
            });
            return !hasMoreSpecificSibling;
        }

        return false;
    };

    const isItemActive = (
        item: HeaderNavigationItem,
        siblingHrefs: (string | undefined)[] = []
    ): boolean => {
        if (item.href && isChildActive(item.href, siblingHrefs)) {
            return true;
        }
        if (item.children && item.children.length > 0) {
            const subHrefs = item.children.map((c) => c.href);
            return item.children.some((child) => isItemActive(child, subHrefs));
        }
        return false;
    };

    const isTopLevelActive = (link: HeaderNavigationItem) => {
        const currentPath = normalizePath(pathname);
        const childHrefs = link.children?.map((c) => c.href) ?? [];

        // Active if any submenu child (or nested grandchild) is active
        const hasActiveChild =
            link.children?.some((child) => isItemActive(child, childHrefs)) ?? false;
        if (hasActiveChild) return true;

        // Active if the parent's own href matches the current route
        if (link.href) {
            const targetPath = normalizePath(link.href);
            if (targetPath === "/") return currentPath === "/";
            return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
        }

        return false;
    };

    return {
        pathname,
        isChildActive,
        isItemActive,
        isTopLevelActive,
    };
}
