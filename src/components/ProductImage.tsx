import { useState } from 'react';
import { Package } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  variant?: 'card' | 'hero';
}

export function ProductImage({
  src,
  alt,
  className = 'w-full h-full object-contain',
  variant = 'card',
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center gap-gutter-sm p-gutter-md text-center ${
          variant === 'hero'
            ? 'bg-brand-navy text-light-on-primary-container'
            : 'bg-light-surface-container-low text-light-on-surface-variant'
        }`}
      >
        <Package className="w-10 h-10 opacity-70" aria-hidden="true" />
        <span className="font-label text-label-sm max-w-[220px] text-balance">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
