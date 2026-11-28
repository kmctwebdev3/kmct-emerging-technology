'use client'

import React, { useRef, useState, useEffect, useLayoutEffect, useCallback, useImperativeHandle, forwardRef } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { Button } from '@/components/reusable/Button'
import { cn } from '@/lib/utils'

export interface CarouselRef {
  scrollPrev: () => void
  scrollNext: () => void
  scrollToSlide: (index: number) => void
  activeSlide: number
  totalSlides: number
  canScrollLeft: boolean
  canScrollRight: boolean
}

export interface CarouselProps {
  children: React.ReactNode
  className?: string
  trackClassName?: string
  showButtons?: boolean
  buttonsClassName?: string
  autoScroll?: boolean
  autoScrollInterval?: number
  pauseOnHover?: boolean
  infinite?: boolean
  onSlideChange?: (currentSlide: number, totalSlides: number) => void
  onScrollBoundsChange?: (canScrollLeft: boolean, canScrollRight: boolean) => void
}

export const Carousel = forwardRef<CarouselRef, CarouselProps>(function Carousel(
  {
    children,
    className,
    trackClassName,
    showButtons = true,
    buttonsClassName,
    autoScroll = false,
    autoScrollInterval = 4500,
    pauseOnHover = true,
    infinite = true,
    onSlideChange,
    onScrollBoundsChange,
  },
  ref
) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isPaused, setIsPaused] = useState(false)
  const isAdjustingRef = useRef(false)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [activeSlide, setActiveSlide] = useState(0)

  const onSlideChangeRef = useRef(onSlideChange)
  onSlideChangeRef.current = onSlideChange

  const onScrollBoundsChangeRef = useRef(onScrollBoundsChange)
  onScrollBoundsChangeRef.current = onScrollBoundsChange

  const childrenArray = React.Children.toArray(children)
  const itemCount = childrenArray.length
  // Only duplicate for 4+ items when infinite is enabled
  const shouldDuplicate = infinite && itemCount > 3

  // Calculate actual pixel width of one set of items using DOM offsetLeft
  const getOneSetWidth = useCallback(() => {
    if (!scrollRef.current) return 0
    const container = scrollRef.current
    const childrenNodes = container.children
    if (childrenNodes && childrenNodes[itemCount]) {
      const set2FirstChild = childrenNodes[itemCount] as HTMLElement
      if (set2FirstChild && set2FirstChild.offsetLeft > 0) {
        return set2FirstChild.offsetLeft
      }
    }
    return 0
  }, [itemCount])

  // Compute whether left or right scrolling is possible with subpixel tolerance
  const updateScrollBounds = useCallback(() => {
    if (!scrollRef.current) return
    const container = scrollRef.current

    if (shouldDuplicate) {
      setCanScrollLeft(true)
      setCanScrollRight(true)
      onScrollBoundsChangeRef.current?.(true, true)
      return
    }

    const { scrollLeft, scrollWidth, clientWidth } = container
    const maxScroll = scrollWidth - clientWidth
    const left = scrollLeft > 3
    const right = maxScroll > 3 && scrollLeft < maxScroll - 3
    setCanScrollLeft(left)
    setCanScrollRight(right)
    onScrollBoundsChangeRef.current?.(left, right)
  }, [shouldDuplicate])

  // Measure which logical slide is currently closest to the viewport's left edge
  const getActiveSlideIndex = useCallback(() => {
    if (!scrollRef.current) return 0
    const container = scrollRef.current
    const childrenNodes = Array.from(container.children) as HTMLElement[]
    if (!childrenNodes.length) return 0

    const currentScroll = container.scrollLeft

    // In finite mode, check all children
    if (!shouldDuplicate) {
      const baseOffset = childrenNodes[0].offsetLeft
      let closestIdx = 0
      let minDistance = Infinity

      for (let i = 0; i < childrenNodes.length; i++) {
        const itemLeft = childrenNodes[i].offsetLeft - baseOffset
        const dist = Math.abs(itemLeft - currentScroll)
        if (dist < minDistance) {
          minDistance = dist
          closestIdx = i
        }
      }
      return closestIdx
    }

    // In infinite loop mode, check middle set
    const middleSet = childrenNodes.slice(itemCount, itemCount * 2)
    if (!middleSet.length) return 0

    let closestIdx = 0
    let minDistance = Infinity

    for (let i = 0; i < middleSet.length; i++) {
      const itemLeft = middleSet[i].offsetLeft
      const dist = Math.abs(itemLeft - currentScroll)
      if (dist < minDistance) {
        minDistance = dist
        closestIdx = i
      }
    }
    return closestIdx
  }, [itemCount, shouldDuplicate])

  // Scroll to a specific logical slide index
  const scrollToSlide = useCallback(
    (index: number) => {
      if (!scrollRef.current) return
      const container = scrollRef.current
      const childrenNodes = Array.from(container.children) as HTMLElement[]
      if (!childrenNodes.length) return

      const targetSet = shouldDuplicate
        ? childrenNodes.slice(itemCount, itemCount * 2)
        : childrenNodes

      const clampedIndex = Math.max(0, Math.min(index, targetSet.length - 1))
      const targetChild = targetSet[clampedIndex]
      if (!targetChild) return

      const baseOffset = shouldDuplicate ? 0 : childrenNodes[0].offsetLeft

      container.scrollTo({
        left: targetChild.offsetLeft - baseOffset,
        behavior: 'smooth',
      })

      setActiveSlide(clampedIndex)
      if (!shouldDuplicate) {
        setTimeout(updateScrollBounds, 150)
        setTimeout(updateScrollBounds, 400)
      }
    },
    [shouldDuplicate, updateScrollBounds]
  )

  // Initialize scroll position at Set 2 immediately after DOM layout
  useLayoutEffect(() => {
    if (!scrollRef.current) return
    const container = scrollRef.current
    
    if (shouldDuplicate) {
      const oneSetWidth = getOneSetWidth()
      if (oneSetWidth > 0 && container.scrollLeft === 0) {
        container.scrollLeft = oneSetWidth
      }
    } else {
      updateScrollBounds()
    }
  }, [shouldDuplicate, getOneSetWidth, updateScrollBounds, childrenArray.length])

  // Listen to size changes / image loads to keep disabled buttons in sync
  useEffect(() => {
    updateScrollBounds()
    const container = scrollRef.current
    if (!container) return

    window.addEventListener('resize', updateScrollBounds)
    const handleScrollEnd = () => updateScrollBounds()
    const handleTouchEnd = () => {
      setTimeout(updateScrollBounds, 100)
      setTimeout(updateScrollBounds, 350)
    }

    container.addEventListener('scrollend', handleScrollEnd)
    container.addEventListener('touchend', handleTouchEnd, { passive: true })

    const resizeObserver = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => updateScrollBounds())
      : null

    if (resizeObserver) {
      resizeObserver.observe(container)
      Array.from(container.children).forEach((child) => resizeObserver.observe(child))
    }

    return () => {
      window.removeEventListener('resize', updateScrollBounds)
      container.removeEventListener('scrollend', handleScrollEnd)
      container.removeEventListener('touchend', handleTouchEnd)
      resizeObserver?.disconnect()
    }
  }, [updateScrollBounds, childrenArray.length])

  // Accurate movement function - scrolls to the exact position of the next/previous slide
  const scroll = useCallback((direction: 'left' | 'right') => {
    if (!scrollRef.current) return
    const container = scrollRef.current
    const children = Array.from(container.children) as HTMLElement[]

    if (!children.length) return

    const baseOffset = children[0].offsetLeft
    const currentScroll = container.scrollLeft

    if (direction === 'right') {
      // Find the first slide whose left edge is past current scroll position
      const nextSlide = children.find(
        (child) => child.offsetLeft - baseOffset > currentScroll + 12
      )
      if (nextSlide) {
        container.scrollTo({
          left: nextSlide.offsetLeft - baseOffset,
          behavior: 'smooth',
        })
        if (!shouldDuplicate) {
          setTimeout(updateScrollBounds, 150)
          setTimeout(updateScrollBounds, 400)
        }
        return
      }
    } else {
      // Find the first slide whose left edge is before current scroll position
      const prevSlide = [...children]
        .reverse()
        .find((child) => child.offsetLeft - baseOffset < currentScroll - 12)
      if (prevSlide) {
        container.scrollTo({
          left: Math.max(0, prevSlide.offsetLeft - baseOffset),
          behavior: 'smooth',
        })
        if (!shouldDuplicate) {
          setTimeout(updateScrollBounds, 150)
          setTimeout(updateScrollBounds, 400)
        }
        return
      }
    }

    // Fallback: If at boundary or single item, scroll by first child's stride (width + gap)
    const firstChild = children[0]
    const secondChild = children[1]
    const stride = secondChild && firstChild
      ? secondChild.offsetLeft - firstChild.offsetLeft
      : firstChild.offsetWidth + 16

    container.scrollBy({
      left: direction === 'right' ? stride : -stride,
      behavior: 'smooth',
    })
    if (!shouldDuplicate) {
      setTimeout(updateScrollBounds, 150)
      setTimeout(updateScrollBounds, 400)
    }
  }, [shouldDuplicate, updateScrollBounds])

  // Pure normalization listener - maintains infinite loop boundary and notifies active slide
  const handleScroll = useCallback(() => {
    if (!scrollRef.current) return
    const container = scrollRef.current

    if (shouldDuplicate) {
      if (isAdjustingRef.current) return
      const oneSetWidth = getOneSetWidth()
      if (oneSetWidth <= 0) return

      const scrollLeft = container.scrollLeft

      // Reposition when reaching Set 3 or falling into Set 1
      if (scrollLeft >= oneSetWidth * 2) {
        isAdjustingRef.current = true
        container.scrollLeft -= oneSetWidth
        requestAnimationFrame(() => {
          isAdjustingRef.current = false
        })
      } else if (scrollLeft <= oneSetWidth * 0.5) {
        isAdjustingRef.current = true
        container.scrollLeft += oneSetWidth
        requestAnimationFrame(() => {
          isAdjustingRef.current = false
        })
      }
    } else {
      updateScrollBounds()
    }

    const currentIdx = getActiveSlideIndex()
    setActiveSlide((prev) => (prev !== currentIdx ? currentIdx : prev))
  }, [shouldDuplicate, getOneSetWidth, updateScrollBounds, getActiveSlideIndex])

  // Notify external listeners cleanly after render commit
  const lastNotifiedSlideRef = useRef<number>(0)
  useEffect(() => {
    if (lastNotifiedSlideRef.current !== activeSlide) {
      lastNotifiedSlideRef.current = activeSlide
      onSlideChangeRef.current?.(activeSlide, itemCount)
    }
  }, [activeSlide, itemCount])

  // Expose imperative handle for external buttons / indicators
  useImperativeHandle(
    ref,
    () => ({
      scrollPrev: () => scroll('left'),
      scrollNext: () => scroll('right'),
      scrollToSlide,
      activeSlide,
      totalSlides: itemCount,
      canScrollLeft,
      canScrollRight,
    }),
    [scroll, scrollToSlide, activeSlide, itemCount, canScrollLeft, canScrollRight]
  )

  // Single auto-scroll interval engine
  useEffect(() => {
    if (!autoScroll || isPaused || !shouldDuplicate) return

    const timer = setInterval(() => {
      scroll('right')
    }, autoScrollInterval)

    return () => clearInterval(timer)
  }, [autoScroll, autoScrollInterval, isPaused, shouldDuplicate, scroll])

  // Strip CSS 'scroll-smooth' class so JS scrollLeft assignments are instant (0ms)
  const cleanedTrackClassName = trackClassName?.replace(/\bscroll-smooth\b/g, '')

  const renderedChildren = shouldDuplicate
    ? [
        ...childrenArray.map((child, idx) =>
          React.isValidElement(child)
            ? React.cloneElement(child, { key: `s1-${child.key || idx}` })
            : child
        ),
        ...childrenArray.map((child, idx) =>
          React.isValidElement(child)
            ? React.cloneElement(child, { key: `s2-${child.key || idx}` })
            : child
        ),
        ...childrenArray.map((child, idx) =>
          React.isValidElement(child)
            ? React.cloneElement(child, { key: `s3-${child.key || idx}` })
            : child
        ),
      ]
    : children

  return (
    <div 
      className={cn("relative w-full group", className)}
      onMouseEnter={() => pauseOnHover && setIsPaused(true)}
      onMouseLeave={() => pauseOnHover && setIsPaused(false)}
    >
      <div 
        ref={scrollRef}
        onScroll={handleScroll}
        className={cn(
          "flex w-full overflow-x-auto overflow-y-hidden hide-scrollbar",
          cleanedTrackClassName
        )}
      >
        {renderedChildren}
      </div>
      
      {showButtons && (
        <div className={cn("flex justify-center gap-4 mt-6", buttonsClassName)}>
          <Button 
            variant="iconCircle" 
            size="iconMd" 
            onClick={() => scroll('left')}
            aria-label="Previous items"
            disabled={!shouldDuplicate && !canScrollLeft}
            className={cn(
              "transition-all duration-200 disabled:opacity-25 disabled:cursor-not-allowed disabled:pointer-events-none",
              !shouldDuplicate && !canScrollLeft && "opacity-25 cursor-not-allowed pointer-events-none"
            )}
          >
            <FiChevronLeft className="h-5 w-5" />
          </Button>
          <Button 
            variant="iconCircle" 
            size="iconMd" 
            onClick={() => scroll('right')}
            aria-label="Next items"
            disabled={!shouldDuplicate && !canScrollRight}
            className={cn(
              "transition-all duration-200 disabled:opacity-25 disabled:cursor-not-allowed disabled:pointer-events-none",
              !shouldDuplicate && !canScrollRight && "opacity-25 cursor-not-allowed pointer-events-none"
            )}
          >
            <FiChevronRight className="h-5 w-5" />
          </Button>
        </div>
      )}
    </div>
  )
})

export function CarouselItem({ 
  children, 
  className 
}: { 
  children: React.ReactNode
  className?: string 
}) {
  return (
    <div className={cn("snap-start shrink-0", className)}>
      {children}
    </div>
  )
}
