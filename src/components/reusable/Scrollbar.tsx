'use client'

import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  forwardRef,
} from 'react'
import { cn } from '@/lib/utils'

export type ScrollbarOrientation = 'horizontal' | 'vertical'
export type ScrollbarTheme = 'primary' | 'light' | 'neutral' | 'dark'
export type ScrollbarSize = 'xs' | 'sm' | 'md' | 'lg'

export interface ScrollbarProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Reference to the scrollable element that this scrollbar controls.
   */
  targetRef?: React.RefObject<HTMLElement | null>
  /**
   * Orientation of the scrollbar: 'horizontal' (default) or 'vertical'.
   */
  orientation?: ScrollbarOrientation
  /**
   * Color theme:
   * - 'primary': KMCT deep maroon (#5A2F43)
   * - 'light': Translucent white (for dark/maroon backgrounds)
   * - 'neutral': Clean subtle gray
   * - 'dark': Deep charcoal
   */
  theme?: ScrollbarTheme
  /**
   * Thickness of the scrollbar. Defaults to 'sm'.
   */
  size?: ScrollbarSize
  /**
   * Automatically hide the scrollbar if the target element cannot scroll. Defaults to true.
   */
  autoHide?: boolean
  /**
   * Optional custom track className.
   */
  trackClassName?: string
  /**
   * Optional custom thumb className.
   */
  thumbClassName?: string
  /**
   * Accessible label.
   */
  ariaLabel?: string
}

const themeStyles: Record<
  ScrollbarTheme,
  { track: string; thumb: string; thumbActive: string }
> = {
  primary: {
    track: 'bg-primary/10 hover:bg-primary/15',
    thumb: 'bg-primary/60 hover:bg-primary',
    thumbActive: 'bg-primary',
  },
  light: {
    track: 'bg-white/10 hover:bg-white/15',
    thumb: 'bg-white/40 hover:bg-white/70',
    thumbActive: 'bg-white/90',
  },
  neutral: {
    track: 'bg-gray-100 hover:bg-gray-200',
    thumb: 'bg-gray-300 hover:bg-gray-500',
    thumbActive: 'bg-gray-600',
  },
  dark: {
    track: 'bg-gray-200 hover:bg-gray-300',
    thumb: 'bg-gray-700 hover:bg-gray-900',
    thumbActive: 'bg-black',
  },
}

const sizeStyles: Record<
  ScrollbarOrientation,
  Record<ScrollbarSize, { track: string; thumb: string }>
> = {
  horizontal: {
    xs: { track: 'h-1 rounded-full', thumb: 'h-1 rounded-full' },
    sm: { track: 'h-1.5 rounded-full', thumb: 'h-1.5 rounded-full' },
    md: { track: 'h-2 rounded-full', thumb: 'h-2 rounded-full' },
    lg: { track: 'h-3 rounded-full', thumb: 'h-3 rounded-full' },
  },
  vertical: {
    xs: { track: 'w-1 rounded-full', thumb: 'w-1 rounded-full' },
    sm: { track: 'w-1.5 rounded-full', thumb: 'w-1.5 rounded-full' },
    md: { track: 'w-2 rounded-full', thumb: 'w-2 rounded-full' },
    lg: { track: 'w-3 rounded-full', thumb: 'w-3 rounded-full' },
  },
}

/**
 * Custom hook to sync scroll progress and dimensions with a target element.
 */
export function useScrollbar(
  targetRef?: React.RefObject<HTMLElement | null>,
  orientation: ScrollbarOrientation = 'horizontal',
) {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [thumbRatio, setThumbRatio] = useState(1)
  const [canScroll, setCanScroll] = useState(false)

  const updateMetrics = useCallback(() => {
    const el = targetRef?.current
    if (!el) {
      setCanScroll(false)
      setThumbRatio(1)
      setScrollProgress(0)
      return
    }

    if (orientation === 'horizontal') {
      const client = el.clientWidth
      const scroll = el.scrollWidth
      const maxScroll = scroll - client
      const isScrollable = maxScroll > 1

      setCanScroll(isScrollable)
      if (isScrollable) {
        const ratio = Math.min(1, Math.max(0.08, client / scroll))
        setThumbRatio(ratio)
        const progress = Math.min(1, Math.max(0, el.scrollLeft / maxScroll))
        setScrollProgress(progress)
      } else {
        setThumbRatio(1)
        setScrollProgress(0)
      }
    } else {
      const client = el.clientHeight
      const scroll = el.scrollHeight
      const maxScroll = scroll - client
      const isScrollable = maxScroll > 1

      setCanScroll(isScrollable)
      if (isScrollable) {
        const ratio = Math.min(1, Math.max(0.08, client / scroll))
        setThumbRatio(ratio)
        const progress = Math.min(1, Math.max(0, el.scrollTop / maxScroll))
        setScrollProgress(progress)
      } else {
        setThumbRatio(1)
        setScrollProgress(0)
      }
    }
  }, [targetRef, orientation])

  useEffect(() => {
    const el = targetRef?.current
    if (!el) return

    updateMetrics()

    const onScroll = () => updateMetrics()
    el.addEventListener('scroll', onScroll, { passive: true })

    let resizeObserver: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        updateMetrics()
      })
      resizeObserver.observe(el)
      if (el.firstElementChild) {
        resizeObserver.observe(el.firstElementChild)
      }
    }

    window.addEventListener('resize', updateMetrics)

    return () => {
      el.removeEventListener('scroll', onScroll)
      resizeObserver?.disconnect()
      window.removeEventListener('resize', updateMetrics)
    }
  }, [targetRef, updateMetrics])

  return { scrollProgress, thumbRatio, canScroll, updateMetrics }
}

/**
 * Reusable Scrollbar Component.
 * Can be attached to any scrollable element via `targetRef`, or used as a standalone controller.
 */
export const Scrollbar = forwardRef<HTMLDivElement, ScrollbarProps>(
  function Scrollbar(
    {
      targetRef,
      orientation = 'horizontal',
      theme = 'primary',
      size = 'sm',
      autoHide = true,
      trackClassName = '',
      thumbClassName = '',
      ariaLabel,
      className = '',
      ...rest
    },
    ref,
  ) {
    const trackRef = useRef<HTMLDivElement | null>(null)
    const [isDragging, setIsDragging] = useState(false)
    const dragStartRef = useRef<{ pointerPos: number; initialScroll: number }>({
      pointerPos: 0,
      initialScroll: 0,
    })

    const { scrollProgress, thumbRatio, canScroll } = useScrollbar(
      targetRef,
      orientation,
    )

    const isHorizontal = orientation === 'horizontal'
    const themeStyle = themeStyles[theme]
    const sizeStyle = sizeStyles[orientation][size]

    // Handle track click (seek to position)
    const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
      const el = targetRef?.current
      const track = trackRef.current
      if (!el || !track) return

      const rect = track.getBoundingClientRect()
      if (isHorizontal) {
        const clickRatio = (e.clientX - rect.left) / rect.width
        const maxScroll = el.scrollWidth - el.clientWidth
        el.scrollTo({ left: clickRatio * maxScroll, behavior: 'smooth' })
      } else {
        const clickRatio = (e.clientY - rect.top) / rect.height
        const maxScroll = el.scrollHeight - el.clientHeight
        el.scrollTo({ top: clickRatio * maxScroll, behavior: 'smooth' })
      }
    }

    // Handle thumb drag start
    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      e.stopPropagation()
      e.preventDefault()
      const el = targetRef?.current
      if (!el) return

      setIsDragging(true)
      dragStartRef.current = {
        pointerPos: isHorizontal ? e.clientX : e.clientY,
        initialScroll: isHorizontal ? el.scrollLeft : el.scrollTop,
      }

      const onPointerMove = (moveEvent: PointerEvent) => {
        const target = targetRef.current
        const track = trackRef.current
        if (!target || !track) return

        const rect = track.getBoundingClientRect()
        const delta = isHorizontal
          ? moveEvent.clientX - dragStartRef.current.pointerPos
          : moveEvent.clientY - dragStartRef.current.pointerPos

        const trackLength = isHorizontal ? rect.width : rect.height
        const maxScroll = isHorizontal
          ? target.scrollWidth - target.clientWidth
          : target.scrollHeight - target.clientHeight

        const scrollDelta = (delta / trackLength) * (isHorizontal ? target.scrollWidth : target.scrollHeight)
        if (isHorizontal) {
          target.scrollLeft = dragStartRef.current.initialScroll + scrollDelta
        } else {
          target.scrollTop = dragStartRef.current.initialScroll + scrollDelta
        }
      }

      const onPointerUp = () => {
        setIsDragging(false)
        window.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('pointerup', onPointerUp)
      }

      window.addEventListener('pointermove', onPointerMove)
      window.addEventListener('pointerup', onPointerUp)
    }

    if (autoHide && !canScroll) {
      return null
    }

    const thumbSizePct = Math.max(8, thumbRatio * 100)
    const maxOffsetPct = 100 - thumbSizePct
    const thumbOffsetPct = scrollProgress * maxOffsetPct

    return (
      <div
        ref={ref}
        role="scrollbar"
        aria-controls={targetRef?.current?.id}
        aria-orientation={orientation}
        aria-valuenow={Math.round(scrollProgress * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={ariaLabel || `${orientation} scrollbar`}
        className={cn(
          'relative select-none transition-opacity duration-300',
          isHorizontal ? 'w-full my-2' : 'h-full mx-2',
          isDragging ? 'opacity-100' : 'opacity-85 hover:opacity-100',
          className,
        )}
        {...rest}
      >
        {/* Scrollbar Track */}
        <div
          ref={trackRef}
          onClick={handleTrackClick}
          className={cn(
            'w-full h-full relative cursor-pointer transition-colors',
            sizeStyle.track,
            themeStyle.track,
            trackClassName,
          )}
        >
          {/* Scrollbar Thumb */}
          <div
            onPointerDown={handlePointerDown}
            style={
              isHorizontal
                ? {
                    width: `${thumbSizePct}%`,
                    left: `${thumbOffsetPct}%`,
                  }
                : {
                    height: `${thumbSizePct}%`,
                    top: `${thumbOffsetPct}%`,
                  }
            }
            className={cn(
              'absolute cursor-grab active:cursor-grabbing transition-[background-color,shadow]',
              sizeStyle.thumb,
              isDragging ? themeStyle.thumbActive : themeStyle.thumb,
              isDragging ? 'shadow-md scale-[1.03]' : '',
              thumbClassName,
            )}
          />
        </div>
      </div>
    )
  },
)

Scrollbar.displayName = 'Scrollbar'

/**
 * ScrollArea Component Props.
 */
export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical' | 'both'
  theme?: ScrollbarTheme
  scrollbarSize?: ScrollbarSize
  contentClassName?: string
  scrollbarClassName?: string
  autoHide?: boolean
  children: React.ReactNode
}

/**
 * Reusable ScrollArea Container.
 * Wraps arbitrary content in a scrollable container with custom branded scrollbars.
 */
export const ScrollArea = forwardRef<HTMLDivElement, ScrollAreaProps>(
  function ScrollArea(
    {
      children,
      orientation = 'horizontal',
      theme = 'primary',
      scrollbarSize = 'sm',
      contentClassName = '',
      scrollbarClassName = '',
      autoHide = true,
      className = '',
      ...rest
    },
    ref,
  ) {
    const viewportRef = useRef<HTMLDivElement | null>(null)
    const showHorizontal = orientation === 'horizontal' || orientation === 'both'
    const showVertical = orientation === 'vertical' || orientation === 'both'

    return (
      <div
        ref={ref}
        className={cn('relative flex flex-col w-full', className)}
        {...rest}
      >
        {/* Content Viewport */}
        <div
          ref={viewportRef}
          className={cn(
            'w-full hide-scrollbar',
            showHorizontal && 'overflow-x-auto',
            showVertical && 'overflow-y-auto',
            contentClassName,
          )}
        >
          {children}
        </div>

        {/* Horizontal Scrollbar */}
        {showHorizontal && (
          <Scrollbar
            targetRef={viewportRef}
            orientation="horizontal"
            theme={theme}
            size={scrollbarSize}
            autoHide={autoHide}
            className={scrollbarClassName}
          />
        )}

        {/* Vertical Scrollbar */}
        {showVertical && (
          <Scrollbar
            targetRef={viewportRef}
            orientation="vertical"
            theme={theme}
            size={scrollbarSize}
            autoHide={autoHide}
            className={scrollbarClassName}
          />
        )}
      </div>
    )
  },
)

ScrollArea.displayName = 'ScrollArea'

export default Scrollbar
