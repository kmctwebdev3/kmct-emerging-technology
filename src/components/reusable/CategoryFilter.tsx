"use client";

import React, { useState, useEffect, useTransition } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FiSearch, FiX } from "react-icons/fi";

export interface CategoryFilterProps {
  categories: any[];
  activeCategory?: string;
  baseUrl: string;
  allLabel?: string;
  className?: string;
  searchPlaceholder?: string;
  showSearch?: boolean;
}

export function CategoryFilter({
  categories = [],
  activeCategory,
  baseUrl,
  allLabel = "All",
  className = "",
  searchPlaceholder = "Find an Article",
  showSearch = true,
}: CategoryFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const inputRef = React.useRef<HTMLInputElement>(null);

  const currentSearch = searchParams?.get("search") || "";
  const [searchValue, setSearchValue] = useState(currentSearch);

  // Sync from URL if input is not currently focused (e.g. Back/Forward navigation or Clear button)
  useEffect(() => {
    const urlSearch = searchParams?.get("search") || "";
    if (typeof document !== "undefined" && document.activeElement !== inputRef.current) {
      setSearchValue(urlSearch);
    }
  }, [searchParams]);

  const updateSearch = React.useCallback((query: string) => {
    const params = new URLSearchParams(searchParams?.toString() || "");
    const trimmed = query.trim();

    if (trimmed) {
      params.set("search", trimmed);
    } else {
      params.delete("search");
    }

    params.delete("page");

    startTransition(() => {
      const qs = params.toString();
      router.push(`${baseUrl}${qs ? `?${qs}` : ""}`, { scroll: false });
    });
  }, [searchParams, baseUrl, router]);

  // Debounced auto-search as user types (350ms)
  useEffect(() => {
    const trimmed = searchValue.trim();
    const currentParam = (searchParams?.get("search") || "").trim();

    if (trimmed === currentParam) return;

    const timer = setTimeout(() => {
      updateSearch(searchValue);
    }, 350);

    return () => clearTimeout(timer);
  }, [searchValue, searchParams, updateSearch]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSearch(searchValue);
  };

  const handleClearSearch = () => {
    setSearchValue("");
    updateSearch("");
    inputRef.current?.focus();
  };

  const getCategoryHref = (catSlug?: string) => {
    const params = new URLSearchParams();
    if (catSlug) {
      params.set("category", catSlug);
    }
    const currentParamSearch = searchParams?.get("search");
    if (currentParamSearch) {
      params.set("search", currentParamSearch);
    }
    const qs = params.toString();
    return `${baseUrl}${qs ? `?${qs}` : ""}`;
  };

  if ((!categories || categories.length === 0) && !showSearch) {
    return null;
  }
  return (
    <div className={`w-full border-b border-gray-200/90 ${className}`}>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 -mb-px">
        {/* Navigation Tabs */}
        <nav
          className="flex items-center gap-6 sm:gap-8 overflow-x-auto scrollbar-none no-scrollbar flex-nowrap"
          aria-label="Category navigation tabs"
        >
          {/* All Events Tab */}
          <Link
            href={getCategoryHref(undefined)}
            scroll={false}
            className={`text-sm md:text-[15px] pb-3 md:pb-3.5 whitespace-nowrap transition-all border-b-2 font-medium ${!activeCategory
                ? "text-primary font-bold border-primary"
                : "text-muted hover:text-dark border-transparent"
              }`}
          >
            {allLabel}
          </Link>

          {/* Dynamic Categories */}
          {categories.map((cat) => {
            const isActive = activeCategory === cat.slug;

            return (
              <Link
                key={cat.id || cat.slug}
                href={getCategoryHref(cat.slug)}
                scroll={false}
                className={`text-sm md:text-[15px] pb-3 md:pb-3.5 whitespace-nowrap transition-all border-b-2 ${isActive
                    ? "text-primary font-bold border-primary"
                    : "text-muted hover:text-dark font-medium border-transparent"
                  }`}
              >
                {cat.title}
              </Link>
            );
          })}
        </nav>

        {/* Right Action: Search Box */}
        {showSearch && (
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center gap-2 pb-3 md:pb-3.5 shrink-0 w-full sm:w-auto md:ml-auto group"
            role="search"
          >
            <button
              type="submit"
              className="p-1 -ml-1 text-muted group-focus-within:text-primary hover:text-primary transition-colors cursor-pointer"
              aria-label="Search"
              title="Search"
            >
              <FiSearch className={`w-4 h-4 ${isPending ? 'animate-pulse text-primary' : ''}`} />
            </button>
            <div className="relative flex items-center w-full sm:w-auto">
              <input
                ref={inputRef}
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder={searchPlaceholder}
                className="bg-transparent text-xs sm:text-sm text-dark placeholder:text-muted placeholder:font-normal focus:outline-none w-full sm:w-36 md:w-44 focus:sm:w-48 transition-all duration-300 font-medium"
                aria-label={searchPlaceholder}
              />
              {searchValue && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="p-0.5 text-muted hover:text-dark transition-colors ml-1 cursor-pointer"
                  aria-label="Clear search"
                >
                  <FiX className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default CategoryFilter;