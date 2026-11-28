import React from 'react';

export interface ImageSkeletonProps {
  className?: string;
}

/**
 * Server-compatible, zero-JS image loading skeleton primitive.
 * Uses design system token `--secondary-light` (#E3E3E3) as primary background color.
 * Uses a subtle CSS-only shimmer movement that respects `prefers-reduced-motion`.
 */
export function ImageSkeleton({ className = '' }: ImageSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden bg-secondary-light ${className}`}
    >
      <div className="absolute inset-0 -translate-x-full animate-image-shimmer bg-gradient-to-r from-transparent via-white/45 to-transparent motion-reduce:hidden pointer-events-none" />
    </div>
  );
}
