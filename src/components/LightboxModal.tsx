import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PhotoItem } from '../data/siteData';
import { SmartImage } from './SmartImage';

interface LightboxModalProps {
  photos: PhotoItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  photos,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const isOpen = currentIndex !== null && photos.length > 0;
  const activePhoto = isOpen ? photos[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        onClose();
      } else if (ev.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + photos.length) % photos.length);
      } else if (ev.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % photos.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, photos.length, onClose, onNavigate]);

  if (!isOpen || !activePhoto) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-caption"
      onClick={(ev) => {
        if (ev.target === ev.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-brand-navy/85 backdrop-blur-sm flex items-center justify-center p-gutter-lg"
    >
      <div className="relative max-w-[880px] w-full bg-light-surface-container dark:bg-dark-surface-container rounded-xl overflow-hidden shadow-2xl border border-light-outline-variant dark:border-dark-outline-variant">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Tutup pratinjau foto"
          className="interactive-btn absolute top-gutter-md right-gutter-md z-10 w-10 h-10 rounded-full bg-brand-navy/90 text-on-brand-navy flex items-center justify-center cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-brand-yellow focus-visible:outline-offset-2"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="relative bg-brand-navy flex items-center justify-center min-h-[260px]">
          <button
            type="button"
            onClick={() => onNavigate((currentIndex - 1 + photos.length) % photos.length)}
            aria-label="Foto sebelumnya"
            className="interactive-btn absolute left-gutter-md top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-brand-navy/85 text-on-brand-navy flex items-center justify-center cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-brand-yellow focus-visible:outline-offset-2"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <SmartImage
            src={activePhoto.src}
            alt={activePhoto.alt}
            loading="eager"
            className="w-full max-h-[75vh] object-contain bg-brand-navy"
          />

          <button
            type="button"
            onClick={() => onNavigate((currentIndex + 1) % photos.length)}
            aria-label="Foto berikutnya"
            className="interactive-btn absolute right-gutter-md top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-brand-navy/85 text-on-brand-navy flex items-center justify-center cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-brand-yellow focus-visible:outline-offset-2"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-gutter-lg flex items-center justify-between gap-gutter-md">
          <p
            id="lightbox-caption"
            className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
          >
            {activePhoto.alt}
          </p>
          <span className="font-label text-label-md text-light-outline dark:text-dark-outline shrink-0 tabular-nums">
            {currentIndex + 1} / {photos.length}
          </span>
        </div>
      </div>
    </div>
  );
}
