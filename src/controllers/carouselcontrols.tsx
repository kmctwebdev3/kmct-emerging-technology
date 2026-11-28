'use client';

import React from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const controlClass = [
  'inline-flex h-10 w-10 items-center justify-center rounded-full',
  'bg-primary text-primary-light',
  'transition-colors duration-200',
  'hover:bg-secondary',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary',
  'disabled:pointer-events-none disabled:opacity-40',
].join(' ');

export interface CarouselControlsProps {
  onPrevious: () => void;
  onNext: () => void;
  canPrevious: boolean;
  canNext: boolean;
  previousLabel?: string;
  nextLabel?: string;
  className?: string;
}

export function CarouselControls({
  onPrevious,
  onNext,
  canPrevious,
  canNext,
  previousLabel = 'Previous slide',
  nextLabel = 'Next slide',
  className,
}: CarouselControlsProps) {
  return (
    <div className={['flex items-center gap-3', className].filter(Boolean).join(' ')}>
      <button type="button" onClick={onPrevious} disabled={!canPrevious} aria-label={previousLabel} className={controlClass}>
        <FiChevronLeft aria-hidden className="h-5 w-5" />
      </button>
      <button type="button" onClick={onNext} disabled={!canNext} aria-label={nextLabel} className={controlClass}>
        <FiChevronRight aria-hidden className="h-5 w-5" />
      </button>
    </div>
  );
}

export interface CarouselPaginationProps {
  /** Number of logical positions, not DOM slides. */
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  className?: string;
}

export function CarouselPagination({ count, activeIndex, onSelect, className }: CarouselPaginationProps) {
  if (count <= 1) return null;

  return (
    <div className={['flex items-center justify-center gap-2', className].filter(Boolean).join(' ')}>
      {Array.from({ length: count }, (_, position) => {
        const isActive = position === activeIndex;
        return (
          <button
            key={position}
            type="button"
            onClick={() => onSelect(position)}
            aria-label={`Go to slide ${position + 1}`}
            aria-current={isActive ? 'true' : undefined}
            className={[
              'h-2 rounded-full transition-all duration-200',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary',
              isActive ? 'w-6 bg-primary' : 'w-2 bg-secondary hover:bg-secondary',
            ].join(' ')}
          />
        );
      })}
    </div>
  );
}
