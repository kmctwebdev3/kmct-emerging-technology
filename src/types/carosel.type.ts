import type { ReactNode, Ref } from 'react';

/**
 * Number of items visible at each breakpoint tier.
 * `tablet` falls back to `mobile`, `desktop` falls back to `tablet`.
 */
export interface CarouselResponsive {
  mobile: number;
  tablet?: number;
  desktop?: number;
}

/**
 * Widths (px) at which each tier takes over. Measured against the carousel
 * viewport itself, not `window`, so a carousel inside a narrow column behaves
 * correctly.
 */
export interface CarouselBreakpoints {
  tablet: number;
  desktop: number;
}

/** Imperative handle for external control. */
export interface CarouselHandle {
  next: () => void;
  previous: () => void;
  goTo: (index: number) => void;
  getIndex: () => number;
}

export interface CarouselBaseProps {
  /** Accessible name for the carousel region. */
  label: string;
  /** Visible items per breakpoint tier. Default: `{ mobile: 1 }`. */
  responsive?: CarouselResponsive;
  /** Viewport widths for the tiers. Default: `{ tablet: 640, desktop: 1024 }`. */
  breakpoints?: CarouselBreakpoints;
  /** Gap between slides in px. Default: 16. */
  gap?: number;
  /** Wrap from last position to first and back. Default: false. */
  loop?: boolean;
  /** Render the previous/next buttons. Default: true. */
  controls?: boolean;
  /** Render the pagination dots. Default: false. */
  pagination?: boolean;
  /** Allow pointer/touch dragging. Default: true. */
  draggable?: boolean;
  /** Advance automatically. Default: false. */
  autoplay?: boolean;
  /** Autoplay delay in ms. Default: 5000. */
  autoplayInterval?: number;
  /** Starting position for uncontrolled usage. Default: 0. */
  defaultIndex?: number;
  /** Controlled position. Pass with `onIndexChange`. */
  index?: number;
  /** Fires whenever the position changes, including clamping and drag settle. */
  onIndexChange?: (index: number) => void;
  /** Class applied to the outer region. */
  className?: string;
  /** Class applied to the overflow-hidden viewport. */
  viewportClassName?: string;
  /** Custom spring physics configuration for slide transition. */
  springConfig?: {
    type?: 'spring';
    stiffness?: number;
    damping?: number;
    mass?: number;
  };
  ref?: Ref<CarouselHandle>;
}

/** `<Carousel>{cards}</Carousel>` — one child per slide. */
export interface CarouselChildrenProps {
  children: ReactNode;
  items?: never;
  renderItem?: never;
  itemsPerSlide?: never;
  renderSlide?: never;
}

/** `items` + `renderItem` — one data item per slide. */
export interface CarouselItemsProps<T> {
  items: readonly T[];
  renderItem: (item: T, index: number) => ReactNode;
  children?: never;
  itemsPerSlide?: never;
  renderSlide?: never;
}

/** `items` + `itemsPerSlide` + `renderSlide` — the consumer lays out each group. */
export interface CarouselGroupedProps<T> {
  items: readonly T[];
  itemsPerSlide: number;
  renderSlide: (items: readonly T[], slideIndex: number) => ReactNode;
  children?: never;
  renderItem?: never;
}

export type CarouselProps<T> = CarouselBaseProps &
  (CarouselChildrenProps | CarouselItemsProps<T> | CarouselGroupedProps<T>);