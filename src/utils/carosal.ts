import type { CarouselBreakpoints, CarouselResponsive } from '../types/carosel.type';

export const DEFAULT_BREAKPOINTS: CarouselBreakpoints = { tablet: 640, desktop: 1024 };
export const DEFAULT_RESPONSIVE: CarouselResponsive = { mobile: 1 };
export const DEFAULT_GAP = 16;

/** Distance (as a fraction of one step) a drag must cover to advance. */
export const DRAG_THRESHOLD = 0.25;
/** Flick speed (px/s) that advances a slide regardless of distance. */
export const DRAG_VELOCITY_THRESHOLD = 400;

/** Splits items into fixed-size groups. Always returns at least size-1 groups. */
export function chunk<T>(items: readonly T[], size: number): T[][] {
  const groupSize = Math.max(1, Math.floor(size));
  const groups: T[][] = [];
  for (let i = 0; i < items.length; i += groupSize) {
    groups.push(items.slice(i, i + groupSize));
  }
  return groups;
}

/** Picks the visible count for a measured viewport width. */
export function resolveVisibleItems(
  width: number,
  responsive: CarouselResponsive,
  breakpoints: CarouselBreakpoints,
): number {
  const mobile = Math.max(1, Math.floor(responsive.mobile));
  const tablet = Math.max(1, Math.floor(responsive.tablet ?? mobile));
  const desktop = Math.max(1, Math.floor(responsive.desktop ?? tablet));

  if (width >= breakpoints.desktop) return desktop;
  if (width >= breakpoints.tablet) return tablet;
  return mobile;
}

/**
 * Highest valid logical index for finite mode.
 */
export function getMaxIndex(slideCount: number, visibleItems: number, loop: boolean = false): number {
  if (slideCount <= 0) return 0;
  if (loop) return Math.max(0, slideCount - 1);
  return Math.max(0, slideCount - Math.max(1, visibleItems));
}

/** Clamps or wraps a logical index to [0, maxIndex]. */
export function resolveIndex(index: number, maxIndex: number, loop: boolean): number {
  if (!Number.isFinite(index) || maxIndex <= 0) return 0;
  const target = Math.round(index);
  if (!loop) return Math.min(Math.max(target, 0), maxIndex);

  const positions = maxIndex + 1;
  return ((target % positions) + positions) % positions;
}

/** Width of a single slide, derived from viewport width, visible items count, and gap. */
export function getSlideWidth(viewportWidth: number, visibleItems: number, gap: number): number {
  const visible = Math.max(1, visibleItems);
  if (viewportWidth <= 0) return 0;
  return Math.max(0, (viewportWidth - gap * (visible - 1)) / visible);
}

/** Track translation offset for any visual index. Negative moves track left. */
export function getOffset(index: number, slideWidth: number, gap: number): number {
  if (slideWidth <= 0 || index === 0) return 0;
  return -index * (slideWidth + gap);
}

export interface DragSettleInput {
  startIndex: number;
  offset: number;
  velocity: number;
  slideWidth: number;
  gap: number;
  maxIndex: number;
  loop: boolean;
}

/**
 * Resolves the visual/logical target index after a drag gesture based on distance and velocity.
 */
export function getIndexAfterDrag({
  startIndex,
  offset,
  velocity,
  slideWidth,
  gap,
  maxIndex,
  loop,
}: DragSettleInput): number {
  const step = slideWidth + gap;
  if (step <= 0 || maxIndex <= 0) return 0;

  const distance = -offset / step;
  const whole = Math.trunc(distance);
  const fraction = distance - whole;
  const forwardVelocity = -velocity;

  let extra = 0;
  if (forwardVelocity > DRAG_VELOCITY_THRESHOLD) {
    extra = 1;
  } else if (forwardVelocity < -DRAG_VELOCITY_THRESHOLD) {
    extra = fraction > 0 ? 0 : -1;
  } else if (fraction > DRAG_THRESHOLD) {
    extra = 1;
  } else if (fraction < -DRAG_THRESHOLD) {
    extra = -1;
  }

  return resolveIndex(startIndex + whole + extra, maxIndex, loop);
}