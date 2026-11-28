'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, WheelEvent } from 'react';
import type { PanInfo } from 'motion/react';

import type { StepperDirection } from '@/types/stepper.type';
import { resolveIndex } from '@/utils/stepper.util';

const WHEEL_DELTA_THRESHOLD = 24; // px of deltaY that counts as an intentional gesture
const WHEEL_COOLDOWN_MS = 550; // minimum time between wheel-triggered page changes
const SWIPE_DISTANCE_THRESHOLD = 60; // px
const SWIPE_VELOCITY_THRESHOLD = 500; // px/s, catches a fast short flick

export interface UseStepperOptions {
  /** Total number of logical pages. The engine has no concept of items or content. */
  totalPages: number;
  defaultIndex?: number;
  index?: number;
  onIndexChange?: (index: number) => void;
  disabled?: boolean;
}

/**
 * The reusable part: active index, direction, and the three navigation
 * gestures (keyboard, wheel, vertical swipe). It renders nothing and knows
 * nothing about pages of content, cards, or data — pair it with
 * `StepperViewport` (or your own transition boundary) and any presentation.
 */
export function useStepper({
  totalPages,
  defaultIndex = 0,
  index: controlledIndex,
  onIndexChange,
  disabled = false,
}: UseStepperOptions) {
  const maxIndex = Math.max(0, totalPages - 1);
  const isControlled = controlledIndex !== undefined;

  const [internalIndex, setInternalIndex] = useState(() => resolveIndex(defaultIndex, maxIndex));
  const index = resolveIndex(isControlled ? controlledIndex : internalIndex, maxIndex);

  const onIndexChangeRef = useRef(onIndexChange);
  useEffect(() => {
    onIndexChangeRef.current = onIndexChange;
  });

  // Self-heals when totalPages shrinks (or the dataset empties) rather than
  // requiring the consumer to reset the stepper by hand.
  useEffect(() => {
    if (!isControlled && internalIndex !== index) {
      setInternalIndex(index);
      onIndexChangeRef.current?.(index);
    }
  }, [index, internalIndex, isControlled]);

  // A ref, not state: AnimatePresence needs this value at the moment the
  // outgoing page unmounts, which can be several renders after the click
  // that started the move. Mutating it synchronously, before the state
  // update that triggers the re-render, is what keeps it correct.
  const directionRef = useRef<StepperDirection>(1);

  const goTo = useCallback(
    (target: number) => {
      if (disabled || totalPages <= 0) return;
      const resolved = resolveIndex(target, maxIndex);
      if (resolved === index) return;
      directionRef.current = resolved > index ? 1 : -1;
      if (!isControlled) setInternalIndex(resolved);
      onIndexChangeRef.current?.(resolved);
    },
    [disabled, index, isControlled, maxIndex, totalPages],
  );

  const next = useCallback(() => {
    if (disabled || index >= maxIndex) return;
    goTo(index + 1);
  }, [disabled, goTo, index, maxIndex]);

  const previous = useCallback(() => {
    if (disabled || index <= 0) return;
    goTo(index - 1);
  }, [disabled, goTo, index]);

  const canPrevious = !disabled && totalPages > 1 && index > 0;
  const canNext = !disabled && totalPages > 1 && index < maxIndex;

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      if (disabled || totalPages <= 1) return;
      switch (event.key) {
        case 'ArrowUp':
          event.preventDefault();
          previous();
          break;
        case 'ArrowDown':
          event.preventDefault();
          next();
          break;
        case 'Home':
          event.preventDefault();
          goTo(0);
          break;
        case 'End':
          event.preventDefault();
          goTo(maxIndex);
          break;
        default:
          break;
      }
    },
    [disabled, goTo, maxIndex, next, previous, totalPages],
  );

  // Throttled to one page change per gesture, and — importantly — only
  // calls `preventDefault` when it's actually going to navigate. On the
  // first or last page it does nothing at all, so the page's normal scroll
  // takes over instead of getting trapped by the stepper.
  const lastWheelAtRef = useRef(0);
  const handleWheel = useCallback(
    (event: WheelEvent<HTMLElement>) => {
      if (disabled || totalPages <= 1) return;
      if (Math.abs(event.deltaY) < WHEEL_DELTA_THRESHOLD) return;

      const now = Date.now();
      if (now - lastWheelAtRef.current < WHEEL_COOLDOWN_MS) return;

      const goingForward = event.deltaY > 0;
      if (goingForward ? !canNext : !canPrevious) return;

      event.preventDefault();
      lastWheelAtRef.current = now;
      if (goingForward) next();
      else previous();
    },
    [canNext, canPrevious, disabled, next, previous, totalPages],
  );

  // A gesture-only vertical pan: `dragConstraints` locks the panel at 0, so
  // it never visually follows the finger. It only reads the released
  // distance and velocity to decide whether to advance, exactly like the
  // Carousel's drag settle logic, adapted to one vertical axis.
  const handleDragEnd = useCallback(
    (_event: unknown, info: PanInfo) => {
      if (disabled || totalPages <= 1) return;
      const distance = info.offset.y;
      const velocity = info.velocity.y;

      const isFastEnough = Math.abs(velocity) > SWIPE_VELOCITY_THRESHOLD;
      const isFarEnough = Math.abs(distance) > SWIPE_DISTANCE_THRESHOLD;
      if (!isFastEnough && !isFarEnough) return;

      if (distance < 0 || velocity < 0) next();
      else previous();
    },
    [disabled, next, previous, totalPages],
  );

  return {
    index,
    maxIndex,
    totalPages,
    direction: directionRef.current,
    canPrevious,
    canNext,
    next,
    previous,
    goTo,
    handleKeyDown,
    handleWheel,
    handleDragEnd,
  };
}