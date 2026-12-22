import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { GALLERY_PHOTOS, type GalleryCategory, type PhotoItem } from '../data/siteData';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

interface GallerySliderProps {
  onOpenPhoto: (photo: PhotoItem, trigger: HTMLButtonElement | null) => void;
  isLightboxOpen: boolean;
}

const FILTER_OPTIONS: { key: GalleryCategory; label: string; count: number }[] = [
  { key: 'all', label: 'Semua', count: GALLERY_PHOTOS.length },
  {
    key: 'kelas',
    label: 'Di kelas',
    count: GALLERY_PHOTOS.filter((p) => p.category === 'kelas').length,
  },
  {
    key: 'kegiatan',
    label: 'Kegiatan & tutor',
    count: GALLERY_PHOTOS.filter((p) => p.category === 'kegiatan').length,
  },
];

export function GallerySlider({ onOpenPhoto, isLightboxOpen }: GallerySliderProps) {
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isPausedByInteraction, setIsPausedByInteraction] = useState(false);

  const touchStartXRef = useRef(0);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeSlides = useMemo(() => {
    if (filter === 'all') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === filter);
  }, [filter]);

  const safeIndex = activeSlides.length > 0 ? slideIndex % activeSlides.length : 0;
  const currentSlide = activeSlides[safeIndex];

  const handleFilterChange = (nextFilter: GalleryCategory) => {
    setFilter(nextFilter);
    setSlideIndex(0);
  };

  const goToSlide = (nextIdx: number) => {
    if (!activeSlides.length) return;
    setSlideIndex((nextIdx + activeSlides.length) % activeSlides.length);
  };

  // Scroll active thumbnail into horizontal view cleanly
  useEffect(() => {
    const activeThumb = thumbRefs.current[safeIndex];
    if (activeThumb && activeThumb.scrollIntoView) {
      const reduceMotion =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      activeThumb.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [safeIndex, filter]);

  // Autoplay interval
  useEffect(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isPlaying || isPausedByInteraction || isLightboxOpen || reduceMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % activeSlides.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPlaying, isPausedByInteraction, isLightboxOpen, activeSlides.length]);

  return (
    <section
      id="galeri"
      className="relative z-10 bg-light-surface dark:bg-dark-surface py-section-mobile md:py-section"
    >
      <div className="max-w-[1120px] mx-auto px-page-margin flex flex-col gap-group-sm">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-[600px]">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              Suasana belajar
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Dokumentasi kegiatan belajar, diskusi kelompok, dan kebersamaan bersama tutor di PKBM Hidayatunissa Al-Anwariyah.
            </p>
          </div>

          {/* Filter Kategori Slide */}
          <div
            role="tablist"
            aria-label="Kategori foto suasana belajar"
            className="flex flex-wrap items-center gap-gutter-xs"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = filter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterChange(opt.key)}
                  className={`interactive-btn px-gutter-md py-gutter-sm rounded-full font-label text-label-md border cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-light-primary focus-visible:outline-offset-2 ${
                    isSelected
                      ? 'bg-brand-navy text-on-brand-navy border-brand-navy dark:bg-brand-yellow dark:text-on-brand-yellow dark:border-brand-yellow'
                      : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary'
                  }`}
                >
                  {opt.label} ({opt.count})
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Slider Stage */}
        <Reveal className="flex flex-col gap-gutter-md">
          <div
            tabIndex={0}
            aria-roledescription="carousel"
            aria-label="Galeri foto suasana belajar"
            onMouseEnter={() => setIsPausedByInteraction(true)}
            onMouseLeave={() => setIsPausedByInteraction(false)}
            onFocus={() => setIsPausedByInteraction(true)}
            onBlur={() => setIsPausedByInteraction(false)}
            onKeyDown={(ev) => {
              if (ev.key === 'ArrowLeft') {
                ev.preventDefault();
                goToSlide(safeIndex - 1);
              } else if (ev.key === 'ArrowRight') {
                ev.preventDefault();
                goToSlide(safeIndex + 1);
              }
            }}
            className="relative rounded-xl overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-brand-navy shadow-[0_6px_24px_rgba(11,31,63,0.12)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-light-primary focus-visible:outline-offset-2"
          >
            <div
              className="flex transition-transform duration-500 ease-out will-change-transform"
              style={{ transform: `translateX(-${safeIndex * 100}%)` }}
              onTouchStart={(ev) => {
                if (ev.touches && ev.touches[0]) {
                  touchStartXRef.current = ev.touches[0].clientX;
                }
              }}
              onTouchEnd={(ev) => {
                if (!ev.changedTouches || !ev.changedTouches[0]) return;
                const dx = ev.changedTouches[0].clientX - touchStartXRef.current;
                if (Math.abs(dx) > 40) {
                  goToSlide(dx < 0 ? safeIndex + 1 : safeIndex - 1);
                }
              }}
            >
              {activeSlides.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={(ev) => onOpenPhoto(photo, ev.currentTarget)}
                  aria-label={`Perbesar foto: ${photo.alt}`}
                  className="group relative w-full shrink-0 aspect-[16/10] md:aspect-[16/9] cursor-pointer focus-visible:outline-none bg-brand-navy"
                >
                  <SmartImage
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
              ))}
            </div>

            {/* Prev / Next Buttons */}
            <button
              type="button"
              onClick={() => goToSlide(safeIndex - 1)}
              aria-label="Slide foto sebelumnya"
              className="interactive-btn absolute left-gutter-md top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-brand-navy/85 hover:bg-brand-navy text-on-brand-navy border border-on-brand-navy/20 flex items-center justify-center cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-brand-yellow focus-visible:outline-offset-2"
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(safeIndex + 1)}
              aria-label="Slide foto berikutnya"
              className="interactive-btn absolute right-gutter-md top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-brand-navy/85 hover:bg-brand-navy text-on-brand-navy border border-on-brand-navy/20 flex items-center justify-center cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-brand-yellow focus-visible:outline-offset-2"
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>

            {/* Caption & Controls Overlay */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy/95 via-brand-navy/65 to-transparent px-gutter-lg pt-group-sm pb-gutter-md flex items-end justify-between gap-gutter-md pointer-events-none">
              <p className="font-body text-body-sm md:text-body-md text-on-brand-navy line-clamp-2">
                {currentSlide?.alt}
              </p>
              <div className="flex items-center gap-gutter-sm shrink-0 pointer-events-auto">
                <span className="font-label text-label-md text-on-brand-navy bg-brand-navy/80 px-gutter-md py-1 rounded-full tabular-nums whitespace-nowrap">
                  {safeIndex + 1} / {activeSlides.length}
                </span>
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? 'Jeda putar otomatis slide' : 'Putar otomatis slide'}
                  aria-pressed={isPlaying}
                  className="interactive-btn w-9 h-9 rounded-full bg-brand-navy/85 hover:bg-brand-navy text-brand-yellow border border-on-brand-navy/20 flex items-center justify-center cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-brand-yellow focus-visible:outline-offset-2"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
                  ) : (
                    <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Thumbnail Strip */}
          <div
            className="thumbs-scroll flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs"
            aria-label="Pilih foto dari daftar mini"
          >
            {activeSlides.map((photo, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={photo.id}
                  ref={(el) => {
                    thumbRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Pilih slide ${idx + 1}: ${photo.alt}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`interactive-photo shrink-0 w-20 h-14 md:w-24 md:h-16 rounded-sm overflow-hidden border-2 cursor-pointer transition-all duration-200 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-light-primary focus-visible:outline-offset-2 ${
                    isActive
                      ? 'border-brand-yellow ring-2 ring-brand-navy dark:ring-brand-yellow opacity-100 scale-105'
                      : 'border-transparent opacity-65 hover:opacity-90'
                  }`}
                >
                  <SmartImage
                    src={photo.src}
                    alt=""
                    compactFallback
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
