/** Splits items into fixed-size pages. Always returns at least size-1 groups. */
export function chunk<T>(items: readonly T[], size: number): T[][] {
  const pageSize = Math.max(1, Math.floor(size));
  const pages: T[][] = [];
  for (let i = 0; i < items.length; i += pageSize) {
    pages.push(items.slice(i, i + pageSize));
  }
  return pages;
}

/** Total pages for a dataset. 0 items → 0 pages, never a lone empty page. */
export function getTotalPages(itemCount: number, pageSize: number): number {
  if (itemCount <= 0) return 0;
  return Math.ceil(itemCount / Math.max(1, Math.floor(pageSize)));
}

/** Clamps to a valid page index. Never negative, never past the last page. */
export function resolveIndex(index: number, maxIndex: number): number {
  if (!Number.isFinite(index) || maxIndex < 0) return 0;
  return Math.min(Math.max(Math.round(index), 0), maxIndex);
}