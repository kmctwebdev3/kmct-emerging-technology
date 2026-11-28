'use client'

import React from 'react'
import { twMerge } from 'tailwind-merge'

export interface MarqueeProps {
  children: React.ReactNode
  /**
   * Direction of the marquee animation
   * @default 'left'
   */
  direction?: 'left' | 'right'
  /**
   * Speed in pixels per second (approximate)
   * @default 50
   */
  speed?: number
  /**
   * Should the animation pause when hovered?
   * @default true
   */
  pauseOnHover?: boolean
  className?: string
  /**
   * Class applied to the inner flex container
   */
  innerClassName?: string
}

export function Marquee({
  children,
  direction = 'left',
  speed = 40,
  pauseOnHover = true,
  className,
  innerClassName,
}: MarqueeProps) {
  const duration = `${1000 / speed}s`

  return (
    <div
      className={twMerge(
        'w-full overflow-hidden flex items-center',
        className
      )}
      style={{
        '--duration': duration,
      } as React.CSSProperties}
    >
      <div
        className={twMerge(
          'flex items-center shrink-0 w-max',
          direction === 'left' ? 'animate-marquee' : 'animate-marquee-reverse',
          pauseOnHover && 'hover:[animation-play-state:paused]',
          innerClassName
        )}
      >
        {/* Render duplicate sets without w-1/4 or forced stretch */}
        <div className="flex shrink-0 items-center gap-4 px-2">{children}</div>
        <div className="flex shrink-0 items-center gap-4 px-2" aria-hidden="true">{children}</div>
        <div className="flex shrink-0 items-center gap-4 px-2" aria-hidden="true">{children}</div>
        <div className="flex shrink-0 items-center gap-4 px-2" aria-hidden="true">{children}</div>
      </div>
    </div>
  )
}