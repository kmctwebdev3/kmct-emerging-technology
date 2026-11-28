'use client';

import { useCallback, useId, useMemo, useState } from 'react';

import { ImageLightbox } from '../components/ui/imagelightbox';
import type { LightboxImage } from '../types/LightboxImage.type';

/**
 * Owns the open/closed state and current index for one gallery's worth of
 * images, and hands back a ready-to-render `<Lightbox />` element so the
 * caller never wires index/onClose/onNavigate by hand.
 *
 * `layoutId(index)` ties a thumbnail to its fullscreen counterpart so the
 * image morphs from its small on-page size into the lightbox instead of
 * fading in from nothing. Spread it onto a `motion.*` element that wraps the
 * thumbnail:
 *
 * const { open, layoutId, Lightbox } = useImageLightbox(images);
 * <motion.button layoutId={layoutId(i)} onClick={() => open(i)}>...</motion.button>
 * <Lightbox />
 *
 * The generator is scoped with `useId()`, so two galleries open on the same
 * page at once never share a layoutId by accident.
 */
export function useImageLightbox(images: readonly LightboxImage[]) {
  const [index, setIndex] = useState<number | null>(null);
  const instanceId = useId();

  const open = useCallback((startIndex: number) => setIndex(startIndex), []);
  const close = useCallback(() => setIndex(null), []);
  const layoutId = useCallback((i: number) => `lightbox-${instanceId}-${i}`, [instanceId]);

  const Lightbox = useMemo(
    () => function BoundLightbox() {
      return (
        <ImageLightbox
          images={images}
          index={index}
          onClose={close}
          onNavigate={setIndex}
          getLayoutId={layoutId}
        />
      );
    },
    [close, images, index, layoutId],
  );

  return { open, close, isOpen: index !== null, activeIndex: index, layoutId, Lightbox };
}