'use client';

import { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';

import type { LightboxImage } from '../../types/LightboxImage.type';

const edgeControlClass = [
  'inline-flex h-11 w-11 items-center justify-center rounded-full',
  'bg-black/30 text-primary-light backdrop-blur-sm',
  'transition-colors duration-200',
  'hover:bg-black/50',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-light',
  'disabled:pointer-events-none disabled:opacity-30',
].join(' ');

export interface ImageLightboxProps {
  images: readonly LightboxImage[];
  /** Index into `images` that is currently open. `null` means closed. */
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
  /**
   * Given a slide index, returns the `layoutId` its on-page thumbnail uses.
   * When provided, the image morphs from the thumbnail's rect (position,
   * size, border-radius) into the lightbox instead of fading in from center.
   */
  getLayoutId?: (index: number) => string;
}

const MORPH_TRANSITION = { type: 'spring', stiffness: 280, damping: 32, mass: 0.9 } as const;

/**
 * Cinematic standard slide transition:
 * Dynamic directional push with scale depth and smooth easing.
 */
const SLIDE_TRANSITION = {
  x: { type: 'spring', stiffness: 300, damping: 32, mass: 0.8 },
  opacity: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  scale: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
} as const;

const CAPTION_TRANSITION = { duration: 0.35, ease: [0.22, 1, 0.36, 1] } as const;

/**
 * `custom` is direction (+1 next, -1 previous).
 * Entering image slides from the edge with subtle scaling for depth.
 * Exiting image recedes away smoothly.
 */
const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? '60%' : '-60%',
    opacity: 0,
    scale: 0.92,
  }),
  center: {
    x: '0%',
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? '-30%' : '30%',
    opacity: 0,
    scale: 0.92,
  }),
};

/**
 * Fullscreen image viewer. Controlled: the caller owns which index (if any) is
 * open, this component only renders it. Portalled to `document.body` so it
 * never inherits a clipped or `position: relative` ancestor.
 */
export function ImageLightbox({ images, index, onClose, onNavigate, getLayoutId }: ImageLightboxProps) {
  const isOpen = index !== null && index >= 0 && index < images.length;
  const image = isOpen ? images[index] : null;
  const hasMultiple = images.length > 1;

  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const openedIndexRef = useRef<number | null>(null);
  useEffect(() => {
    openedIndexRef.current = isOpen ? (openedIndexRef.current ?? index) : null;
  }, [isOpen, index]);

  const directionRef = useRef(0);

  const setIndexWithDirection = useCallback(
    (nextIndex: number, direction: number) => {
      directionRef.current = direction;
      onNavigate(nextIndex);
    },
    [onNavigate],
  );

  const goPrevious = useCallback(() => {
    if (index === null) return;
    setIndexWithDirection((index - 1 + images.length) % images.length, -1);
  }, [images.length, index, setIndexWithDirection]);

  const goNext = useCallback(() => {
    if (index === null) return;
    setIndexWithDirection((index + 1) % images.length, 1);
  }, [images.length, index, setIndexWithDirection]);

  // Scroll lock + focus management, scoped to the open/close transition only.
  useEffect(() => {
    if (!isOpen) return;

    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = overflow;
      previouslyFocusedRef.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft' && hasMultiple) {
        event.preventDefault();
        goPrevious();
      } else if (event.key === 'ArrowRight' && hasMultiple) {
        event.preventDefault();
        goNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrevious, hasMultiple, isOpen, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && image && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={image.title ?? image.alt}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8 select-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
        >
          {/* Backdrop — click closes modal */}
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-black/85 backdrop-blur-md"
          />

          <motion.figure
            className="relative flex max-h-[90vh] w-full max-w-5xl items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
            onClick={(event) => event.stopPropagation()}
          >
            <motion.div
              layoutId={getLayoutId?.(openedIndexRef.current ?? (index as number))}
              transition={prefersReducedMotion ? { duration: 0 } : MORPH_TRANSITION}
              className="relative h-[70vh] w-[92vw] max-w-5xl overflow-hidden rounded-2xl bg-black/90 shadow-2xl sm:h-[78vh] sm:w-full"
            >
              <AnimatePresence initial={false} custom={directionRef.current} mode="popLayout">
                {image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <motion.img
                    key={index}
                    src={image.src}
                    alt={image.alt}
                    custom={directionRef.current}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={prefersReducedMotion ? { duration: 0 } : SLIDE_TRANSITION}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.4}
                    onDragEnd={(_e, { offset, velocity }) => {
                      const swipe = Math.abs(offset.x) * velocity.x;
                      if (swipe < -800 || offset.x < -80) {
                        goNext();
                      } else if (swipe > 800 || offset.x > 80) {
                        goPrevious();
                      }
                    }}
                    className="absolute inset-0 h-full w-full object-contain cursor-grab active:cursor-grabbing"
                  />
                )}
              </AnimatePresence>

              {/* Top scrim for close button contrast */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/60 to-transparent"
              />

              {/* Bottom scrim + caption with animated transition */}
              {(image.title || image.subtitle) && (
                <div className="absolute inset-x-0 bottom-0 pointer-events-none overflow-hidden bg-gradient-to-t from-black/85 via-black/40 to-transparent px-5 pb-5 pt-16 sm:px-8 sm:pb-8">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -10 }}
                      transition={prefersReducedMotion ? { duration: 0 } : CAPTION_TRANSITION}
                    >
                      {image.title && (
                        <h2 className="text-lg font-semibold text-white sm:text-2xl tracking-tight">
                          {image.title}
                        </h2>
                      )}
                      {image.subtitle && (
                        <p className="mt-1 text-sm text-gray-300 sm:text-base">
                          {image.subtitle}
                        </p>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}
            </motion.div>

            <motion.button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              className={`${edgeControlClass} absolute right-3 top-3 sm:right-4 sm:top-4 z-10`}
            >
              <FiX aria-hidden className="h-5 w-5" />
            </motion.button>

            {hasMultiple && (
              <>
                <motion.button
                  type="button"
                  onClick={goPrevious}
                  aria-label="Previous image"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.92 }}
                  className={`${edgeControlClass} absolute left-3 top-1/2 -translate-y-1/2 sm:left-4 z-10`}
                >
                  <FiChevronLeft aria-hidden className="h-5 w-5" />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.92 }}
                  className={`${edgeControlClass} absolute right-3 top-1/2 -translate-y-1/2 sm:right-4 z-10`}
                >
                  <FiChevronRight aria-hidden className="h-5 w-5" />
                </motion.button>
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/40 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-md border border-white/10 sm:bottom-4 z-10">
                  {index !== null ? index + 1 : 0} / {images.length}
                </span>
              </>
            )}
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}