import { useState, useEffect, type CSSProperties } from 'react';
import { GraduationCap } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  id?: string;
  loading?: 'eager' | 'lazy';
  compactFallback?: boolean;
}

export function SmartImage({
  src,
  alt,
  className = '',
  style,
  id,
  loading = 'lazy',
  compactFallback = false,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        id={id}
        style={style}
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-sky-blue/25 via-light-surface-tint to-brand-navy/15 dark:from-dark-surface-container dark:via-dark-surface-tint dark:to-brand-navy text-light-on-surface-variant dark:text-dark-on-surface-variant ${className}`}
      >
        <GraduationCap className={compactFallback ? 'w-5 h-5 opacity-70' : 'w-10 h-10 opacity-70'} aria-hidden="true" />
        {!compactFallback && alt && (
          <span className="text-body-sm font-body text-center px-6 max-w-md line-clamp-2 opacity-80">
            {alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      id={id}
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      style={style}
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
