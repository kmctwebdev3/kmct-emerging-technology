import type { ReactNode, Ref } from 'react';

/** 1 = moving to a later page, -1 = moving to an earlier one. */
export type StepperDirection = 1 | -1;

export interface StepperHandle {
  next: () => void;
  previous: () => void;
  goTo: (index: number) => void;
  getIndex: () => number;
}

export interface StepperIndicatorsProps {
  totalPages: number;
  activeIndex: number;
  onSelect: (index: number) => void;
}

export interface StepperProps<T> {
  /** Accessible name for the stepper region. */
  label: string;
  items: readonly T[];
  /** Items grouped into one logical page. Default: 1 (one item per page). */
  pageSize?: number;
  /** Renders the current page's items. */
  renderContent: (pageItems: readonly T[], pageIndex: number) => ReactNode;
  /** Replaces the default dot indicators entirely. */
  renderIndicators?: (props: StepperIndicatorsProps) => ReactNode;
  /** Render the default indicators when no custom `renderIndicators` is given. Default: true. */
  pagination?: boolean;
  /** Allow vertical drag/swipe. Default: true. */
  swipeable?: boolean;
  /** Advance on wheel/trackpad scroll. Off by default — see the engine's wheel handler for why. */
  wheel?: boolean;
  /** Starting page for uncontrolled usage. Default: 0. */
  defaultIndex?: number;
  /** Controlled page. Pass with `onIndexChange`. */
  index?: number;
  onIndexChange?: (index: number) => void;
  /** Shows the skeleton instead of `renderContent`. The stepper never fetches data itself. */
  isLoading?: boolean;
  /** Skeleton item count while `isLoading`. Default: 3. Ignored if `loadingContent` is given. */
  skeletonCount?: number;
  /** Fully overrides the default skeleton. */
  loadingContent?: ReactNode;
  disabled?: boolean;
  className?: string;
  viewportClassName?: string;
  ref?: Ref<StepperHandle>;
}