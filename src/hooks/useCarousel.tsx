'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, useMotionValue, useReducedMotion } from 'motion/react';
import type { AnimationPlaybackControls } from 'motion/react';

import type { CarouselBreakpoints, CarouselResponsive } from '../types/carosel.type';
import {
  DEFAULT_BREAKPOINTS,
  DEFAULT_GAP,
  DEFAULT_RESPONSIVE,
  getMaxIndex,
  getOffset,
  getSlideWidth,
  resolveIndex,
  resolveVisibleItems,
} from '../utils/carosal';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export interface UseCarouselOptions {
  slideCount: number;
  responsive?: CarouselResponsive;
  breakpoints?: CarouselBreakpoints;
  gap?: number;
  loop?: boolean;
  autoplay?: boolean;
  /** Delay, in ms, between one slide settling and the next move starting. Small values (e.g. 400–900) read as continuous movement rather than a "wait then jump". */
  autoplayInterval?: number;
  defaultIndex?: number;
  index?: number;
  onIndexChange?: (index: number) => void;
  springConfig?: {
    type?: 'spring';
    stiffness?: number;
    damping?: number;
    mass?: number;
  };
}

const CINEMATIC_SPRING = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 30,
  mass: 0.8,
};

export function useCarousel({
  slideCount,
  responsive = DEFAULT_RESPONSIVE,
  breakpoints = DEFAULT_BREAKPOINTS,
  gap = DEFAULT_GAP,
  loop = false,
  autoplay = false,
  autoplayInterval = 900,
  defaultIndex = 0,
  index: controlledIndex,
  onIndexChange,
  springConfig: customSpringConfig,
}: UseCarouselOptions) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [viewportWidth, setViewportWidth] = useState(0);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const x = useMotionValue(0);

  const { mobile, tablet, desktop } = responsive;
  const { tablet: tabletBreakpoint, desktop: desktopBreakpoint } = breakpoints;

  const visibleItems = resolveVisibleItems(viewportWidth, { mobile, tablet, desktop }, { tablet: tabletBreakpoint, desktop: desktopBreakpoint });
  const loopActive = Boolean(loop && slideCount > visibleItems);
  const maxIndex = getMaxIndex(slideCount, visibleItems, loopActive);
  const slideWidth = getSlideWidth(viewportWidth, visibleItems, gap);

  const isControlled = controlledIndex !== undefined;
  const [internalLogicalIndex, setInternalLogicalIndex] = useState(() => Math.max(0, Math.round(defaultIndex)));
  const logicalIndex = resolveIndex(isControlled ? controlledIndex : internalLogicalIndex, maxIndex, loopActive);

  // Kept in sync every render, purely so the measurement effect below can read
  // the latest logical index WITHOUT depending on it — see the comment there.
  const logicalIndexRef = useRef(logicalIndex);
  useEffect(() => {
    logicalIndexRef.current = logicalIndex;
  });

  const initialVisualIndex = loopActive ? slideCount + logicalIndex : logicalIndex;
  const visualIndexRef = useRef(initialVisualIndex);
  const activeAnimationRef = useRef<AnimationPlaybackControls | null>(null);

  const onIndexChangeRef = useRef(onIndexChange);
  useEffect(() => {
    onIndexChangeRef.current = onIndexChange;
  });

  useEffect(() => {
    if (!isControlled && internalLogicalIndex !== logicalIndex) {
      setInternalLogicalIndex(logicalIndex);
      onIndexChangeRef.current?.(logicalIndex);
    }
  }, [isControlled, internalLogicalIndex, logicalIndex]);

  const animateToVisual = useCallback(
    async (targetVisual: number) => {
      if (slideCount <= 0) return;

      if (activeAnimationRef.current) {
        activeAnimationRef.current.stop();
        activeAnimationRef.current = null;
      }

      const boundedTargetVisual = loopActive
        ? targetVisual
        : Math.min(Math.max(targetVisual, 0), maxIndex);

      visualIndexRef.current = boundedTargetVisual;

      const targetX = getOffset(boundedTargetVisual, slideWidth, gap);
      const nextLogical = loopActive
        ? ((boundedTargetVisual % slideCount) + slideCount) % slideCount
        : boundedTargetVisual;

      if (!isControlled) {
        setInternalLogicalIndex(nextLogical);
      }
      onIndexChangeRef.current?.(nextLogical);

      const activeSpring = customSpringConfig
        ? {
            type: 'spring' as const,
            stiffness: customSpringConfig.stiffness ?? CINEMATIC_SPRING.stiffness,
            damping: customSpringConfig.damping ?? CINEMATIC_SPRING.damping,
            mass: customSpringConfig.mass ?? CINEMATIC_SPRING.mass,
          }
        : CINEMATIC_SPRING;

      const springOptions = prefersReducedMotion ? { duration: 0 } : activeSpring;

      const animation = animate(x, targetX, springOptions);
      activeAnimationRef.current = animation;

      try {
        await animation;
      } catch {
        return;
      }

      if (loopActive) {
        let normalizedVisual = boundedTargetVisual;
        if (boundedTargetVisual >= 2 * slideCount) {
          normalizedVisual = slideCount + (boundedTargetVisual % slideCount);
        } else if (boundedTargetVisual < slideCount) {
          normalizedVisual = slideCount + (((boundedTargetVisual % slideCount) + slideCount) % slideCount);
        }

        if (normalizedVisual !== boundedTargetVisual) {
          x.set(getOffset(normalizedVisual, slideWidth, gap));
          visualIndexRef.current = normalizedVisual;
        }
      }
    },
    [gap, isControlled, loopActive, maxIndex, prefersReducedMotion, slideCount, slideWidth, x],
  );

  const next = useCallback(() => {
    animateToVisual(visualIndexRef.current + 1);
  }, [animateToVisual]);

  const previous = useCallback(() => {
    animateToVisual(visualIndexRef.current - 1);
  }, [animateToVisual]);

  const goTo = useCallback(
    (targetLogical: number) => {
      const normalizedLogical = resolveIndex(targetLogical, slideCount - 1, true);
      if (loopActive) {
        animateToVisual(slideCount + normalizedLogical);
      } else {
        animateToVisual(normalizedLogical);
      }
    },
    [animateToVisual, loopActive, slideCount],
  );

  const canPrevious = slideCount > 1 && (loopActive || logicalIndex > 0);
  const canNext = slideCount > 1 && (loopActive || logicalIndex < maxIndex);

  // FIX: this effect now only reacts to structural changes — viewport size,
  // responsive config, gap, slide count, loop. It no longer depends on
  // `logicalIndex`, so it doesn't rebuild the ResizeObserver (and force-jump
  // `x`) on every slide transition. It reads the *current* logical index via
  // `logicalIndexRef` so a real resize still repositions correctly.
  useIsomorphicLayoutEffect(() => {
    const element = viewportRef.current;
    if (!element) return;

    const measure = () => {
      const width = element.getBoundingClientRect().width;
      setViewportWidth(width);

      const items = resolveVisibleItems(
        width,
        { mobile, tablet, desktop },
        { tablet: tabletBreakpoint, desktop: desktopBreakpoint },
      );
      const isLooping = Boolean(loop && slideCount > items);
      const widthPerSlide = getSlideWidth(width, items, gap);
      const currentLogical = logicalIndexRef.current;

      const currentVisual = isLooping
        ? slideCount + currentLogical
        : Math.min(currentLogical, Math.max(0, slideCount - items));

      visualIndexRef.current = currentVisual;
      x.set(getOffset(currentVisual, widthPerSlide, gap));
    };

    measure();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [desktop, desktopBreakpoint, gap, loop, mobile, slideCount, tablet, tabletBreakpoint, x]);

  const [pauseReasons, setPauseReasons] = useState<Set<string>>(() => new Set());

  const pauseAutoplay = useCallback((reason: string) => {
    setPauseReasons((prev) => {
      const nextSet = new Set(prev);
      nextSet.add(reason);
      return nextSet;
    });
  }, []);

  const resumeAutoplay = useCallback((reason: string) => {
    setPauseReasons((prev) => {
      if (!prev.has(reason)) return prev;
      const nextSet = new Set(prev);
      nextSet.delete(reason);
      return nextSet;
    });
  }, []);

  useEffect(() => {
    const element = viewportRef.current;
    if (!autoplay || !element || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) pauseAutoplay('offscreen');
        else resumeAutoplay('offscreen');
      },
      { threshold: 0.2 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [autoplay, pauseAutoplay, resumeAutoplay]);

  // Continuous-feel autoplay: reschedules every time logicalIndex actually
  // changes, using a short, configurable delay. With the ref-timing fix above,
  // this now chains cleanly move → short pause → move, with no visible
  // countdown and no risk of skipping or re-targeting the same slide.
  useEffect(() => {
    if (!autoplay || pauseReasons.size > 0 || prefersReducedMotion || slideCount <= 1) {
      return;
    }
    if (!loopActive && logicalIndex >= maxIndex) {
      return;
    }

    const timer = setTimeout(() => {
      next();
    }, Math.max(150, autoplayInterval));

    return () => clearTimeout(timer);
  }, [autoplay, autoplayInterval, logicalIndex, loopActive, maxIndex, next, pauseReasons.size, prefersReducedMotion, slideCount]);

  const startDrag = useCallback(() => {
    pauseAutoplay('drag');
    if (activeAnimationRef.current) {
      activeAnimationRef.current.stop();
      activeAnimationRef.current = null;
    }
  }, [pauseAutoplay]);

  const endDrag = useCallback(
    (offset: number, velocity: number) => {
      const step = slideWidth + gap;
      let delta = 0;

      if (-velocity > 400 || -offset > step * 0.25) {
        delta = 1;
      } else if (-velocity < -400 || -offset < -step * 0.25) {
        delta = -1;
      }

      animateToVisual(visualIndexRef.current + delta);
      resumeAutoplay('drag');
    },
    [animateToVisual, gap, resumeAutoplay, slideWidth],
  );

  return {
    viewportRef,
    viewportWidth,
    visibleItems,
    slideWidth,
    logicalIndex,
    maxIndex,
    loopActive,
    canPrevious,
    canNext,
    next,
    previous,
    goTo,
    x,
    startDrag,
    endDrag,
    prefersReducedMotion,
    pauseAutoplay,
    resumeAutoplay,
  };
}