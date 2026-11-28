import Image from 'next/image';
import { ImageSkeleton } from './ImageSkeleton';
import type { OptimizedImageProps, ImageSource } from '@/types/optimized-image.types';

function getMediaUrl(src: ImageSource): string {
  if (!src) return '';
  let urlStr = '';
  if (typeof src === 'string') {
    urlStr = src;
  } else if (typeof src === 'object') {
    if ('url' in src && typeof src.url === 'string' && src.url) urlStr = src.url;
    else if ('src' in src && typeof src.src === 'string' && src.src) urlStr = src.src;
  }

  if (urlStr) {
    urlStr = urlStr.trim();
    if (urlStr.startsWith('/') || urlStr.startsWith('http') || urlStr.startsWith('data:image')) {
      return urlStr;
    }
  }
  return '';
}

function getMediaAlt(src: ImageSource, fallback = ''): string {
  if (!src || typeof src === 'string') return fallback;
  if ('alt' in src && typeof src.alt === 'string' && src.alt) return src.alt;
  return fallback;
}

function getMediaDimensions(src: ImageSource) {
  if (!src || typeof src === 'string') return { width: undefined, height: undefined };
  const width = 'width' in src && typeof src.width === 'number' ? src.width : undefined;
  const height = 'height' in src && typeof src.height === 'number' ? src.height : undefined;
  return { width, height };
}

/**
 * Production-grade Server-compatible reusable image component.
 * Integrates Next.js Image with Payload CMS Media objects, StaticImageData, or string URLs,
 * placing a zero-JS CSS shimmer skeleton (#E3E3E3) underneath the image.
 */
export function OptimizedImage({
  src,
  alt = '',
  fill,
  width: customWidth,
  height: customHeight,
  className = '',
  containerClassName = '',
  showSkeleton = true,
  skeletonClassName = '',
  priority = false,
  sizes,
  ...restProps
}: OptimizedImageProps) {
  const url = getMediaUrl(src);
  const resolvedAlt = alt || getMediaAlt(src, 'Image');
  const mediaDimensions = getMediaDimensions(src);

  const width = customWidth || mediaDimensions.width;
  const height = customHeight || mediaDimensions.height;

  // Determine if fill mode should be used
  const isFill = fill ?? (!width && !height);
  const hasBgClass = containerClassName.includes('bg-');
  const bgClass = hasBgClass ? '' : 'bg-secondary-light';

  if (!url) {
    return (
      <div
        aria-hidden="true"
        className={`relative overflow-hidden ${bgClass} ${containerClassName}`}
      />
    );
  }

  if (isFill) {
    const isAbsolute = containerClassName.includes('absolute') || containerClassName.includes('fixed');
    return (
      <div className={`${isAbsolute ? '' : 'relative '}w-full h-full overflow-hidden ${bgClass} ${containerClassName}`.trim()}>
        {showSkeleton && <ImageSkeleton className={skeletonClassName} />}
        <Image
          src={url}
          alt={resolvedAlt}
          fill
          priority={priority}
          sizes={sizes || '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'}
          className={className}
          {...restProps}
        />
      </div>
    );
  }

  return (
    <div className={`relative block overflow-hidden ${bgClass} ${containerClassName}`}>
      {showSkeleton && <ImageSkeleton className={skeletonClassName} />}
      <Image
        src={url}
        alt={resolvedAlt}
        width={width}
        height={height}
        priority={priority}
        sizes={sizes}
        className={className}
        {...restProps}
      />
    </div>
  );
}
