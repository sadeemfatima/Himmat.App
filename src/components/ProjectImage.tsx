import { useState } from 'react';
import { CATEGORY_IMAGES, PROJECT_IMAGES, resolveBundledImage } from '../data/projectImages';

interface ProjectImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  coverColor?: string;
  category?: string;
}

export function ProjectImage({
  src,
  alt,
  className = '',
  category,
}: ProjectImageProps) {
  const [hasError, setHasError] = useState(false);

  const fallbackSrc = (category && CATEGORY_IMAGES[category]) || PROJECT_IMAGES.heroWorkshop;
  const resolvedSrc = hasError ? fallbackSrc : resolveBundledImage(src, category);

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => {
        if (!hasError) setHasError(true);
      }}
      className={`block w-full aspect-[16/10] object-cover bg-[#F7F8FA] ${className}`}
    />
  );
}
