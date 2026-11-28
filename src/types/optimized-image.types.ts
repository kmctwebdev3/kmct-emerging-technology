import type { ImageProps as NextImageProps, StaticImageData } from 'next/image';
import type { Media } from '@/types/payload-types';

export type ImageSource = Media | StaticImageData | string | null | undefined;

export interface OptimizedImageProps
  extends Omit<Partial<NextImageProps>, 'src' | 'alt'> {
  /**
   * Image source: Payload `Media` object, StaticImageData, string URL, or null/undefined.
   */
  src: ImageSource;
  /**
   * Alt text for accessibility. Automatically falls back to Payload Media `alt` or descriptive text.
   */
  alt?: string;
  /**
   * Wrapper container CSS class name.
   */
  containerClassName?: string;
  /**
   * Image element CSS class name.
   */
  className?: string;
  /**
   * Whether to display the shimmer skeleton underneath the image. Default: true.
   */
  showSkeleton?: boolean;
  /**
   * Custom CSS class for the skeleton element.
   */
  skeletonClassName?: string;
}
