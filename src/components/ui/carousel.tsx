'use client';

import { Children, useImperativeHandle, type KeyboardEvent, type ReactNode } from 'react';
import { motion } from 'motion/react';

import { CarouselControls, CarouselPagination } from '../../controllers/carouselcontrols';
import type {
  CarouselBaseProps,
  CarouselGroupedProps,
  CarouselItemsProps,
  CarouselProps,
} from '../../types/carosel.type';
import { useCarousel } from '../../hooks/useCarousel';
import { DEFAULT_BREAKPOINTS, DEFAULT_GAP, DEFAULT_RESPONSIVE, chunk, getOffset } from '../../utils/carosal';

function isGrouped<T>(props: CarouselProps<T>): props is CarouselBaseProps & CarouselGroupedProps<T> {
  return typeof props.renderSlide === 'function';
}

function isItemList<T>(props: CarouselProps<T>): props is CarouselBaseProps & CarouselItemsProps<T> {
  return typeof props.renderItem === 'function';
}

/** Turns any of the three input shapes into one flat list of logical slides. */
function resolveSlides<T>(props: CarouselProps<T>): ReactNode[] {
  if (isGrouped(props)) {
    const { items, itemsPerSlide, renderSlide } = props;
    return chunk(items, itemsPerSlide).map((group, slideIndex) => renderSlide(group, slideIndex));
  }
  if (isItemList(props)) {
    const { items, renderItem } = props;
    return items.map((item, itemIndex) => renderItem(item, itemIndex));
  }
  return Children.toArray(props.children);
}

/**
 * Generic, production-grade carousel component.
 * Features: logical vs visual index separation, seamless loop resets, Motion physics, touch-pan-y, and accessibility.
 */
export function Carousel<T = unknown>(props: CarouselProps<T>) {
  const {
    label,
    responsive = DEFAULT_RESPONSIVE,
    breakpoints = DEFAULT_BREAKPOINTS,
    gap = DEFAULT_GAP,
    loop = false,
    controls = true,
    pagination = false,
    draggable = true,
    autoplay = false,
    autoplayInterval = 5000,
    defaultIndex = 0,
    index: controlledIndex,
    onIndexChange,
    className,
    viewportClassName,
    springConfig,
    ref,
  } = props;

  const slides = resolveSlides(props);

  const {
    viewportRef,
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
    pauseAutoplay,
    resumeAutoplay,
  } = useCarousel({
    slideCount: slides.length,
    responsive,
    breakpoints,
    gap,
    loop,
    autoplay,
    autoplayInterval,
    defaultIndex,
    index: controlledIndex,
    onIndexChange,
    springConfig,
  });

  useImperativeHandle(ref, () => ({ next, previous, goTo, getIndex: () => logicalIndex }), [
    goTo,
    logicalIndex,
    next,
    previous,
  ]);

  if (slides.length === 0) return null;

  const isMovable = slides.length > 1;
  const canDrag = draggable && isMovable;

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (!isMovable) return;
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        previous();
        break;
      case 'ArrowRight':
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
  };

  // Render 3 copy sets for infinite loop mode, or 1 set for finite mode
  const renderedSlides = loopActive
    ? [
        ...slides.map((slide, i) => ({ slide, copy: 0, index: i })),
        ...slides.map((slide, i) => ({ slide, copy: 1, index: i })),
        ...slides.map((slide, i) => ({ slide, copy: 2, index: i })),
      ]
    : slides.map((slide, i) => ({ slide, copy: 0, index: i }));

  const slideStyle =
    slideWidth > 0
      ? { width: `${slideWidth}px` }
      : { width: `calc((100% - ${(visibleItems - 1) * gap}px) / ${visibleItems})` };

  const dragMaxOffset = loopActive
    ? getOffset(3 * slides.length - visibleItems, slideWidth, gap)
    : getOffset(maxIndex, slideWidth, gap);

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={['w-full', className].filter(Boolean).join(' ')}
      onKeyDown={handleKeyDown}
      onPointerEnter={() => pauseAutoplay('hover')}
      onPointerLeave={() => resumeAutoplay('hover')}
      onFocus={() => pauseAutoplay('focus')}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          resumeAutoplay('focus');
        }
      }}
    >
      <div
        ref={viewportRef}
        tabIndex={0}
        className={['overflow-hidden touch-pan-y', viewportClassName].filter(Boolean).join(' ')}
      >
        <motion.div
          className="flex will-change-transform cursor-grab select-none items-center"
          style={{ x, gap: `${gap}px` }}
          aria-live={autoplay ? 'off' : 'polite'}
          drag={canDrag ? 'x' : false}
          dragDirectionLock
          dragMomentum={false}
          dragElastic={0.16}
          dragConstraints={{ left: dragMaxOffset, right: 0 }}
          onDragStart={startDrag}
          onDragEnd={(_, info) => endDrag(info.offset.x, info.velocity.x)}
        >
          {renderedSlides.map(({ slide, copy, index: slideIdx }, globalIdx) => {
            const isMainCopy = !loopActive || copy === 1;

            return (
              <div
                key={`copy-${copy}-slide-${slideIdx}-${globalIdx}`}
                role={isMainCopy ? 'group' : undefined}
                aria-roledescription={isMainCopy ? 'slide' : undefined}
                aria-label={isMainCopy ? `${slideIdx + 1} of ${slides.length}` : undefined}
                aria-hidden={!isMainCopy ? true : undefined}
                className="shrink-0 grow-0"
                style={slideStyle}
              >
                {slide}
              </div>
            );
          })}
        </motion.div>
      </div>

      {(controls || pagination)  && (
        <div className="mt-6 flex items-center justify-center gap-6">
          {controls && (
            <CarouselControls
              onPrevious={previous}
              onNext={next}
              canPrevious={canPrevious}
              canNext={canNext}
            />
          )}
          {pagination && (
            <CarouselPagination count={slides.length} activeIndex={logicalIndex} onSelect={goTo} />
          )}
        </div>
      )}
    </section>
  );
}