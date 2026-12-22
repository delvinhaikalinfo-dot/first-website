/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Clock,
  GraduationCap,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  ABOUT_PHOTO,
  ALL_LIGHTBOX_PHOTOS,
  ENROLLMENT_STEPS,
  FOOTER_SOCIAL_ORDER,
  GROUP_PHOTO,
  HERO_BUILDING_IMAGE,
  LOGO_IMAGE,
  PROGRAMS,
  SCHOOL_INFO,
  SOCIAL_LINKS,
  getProgramWhatsAppUrl,
  getWhatsAppUrl,
  type PhotoItem,
} from './data/siteData';
import { GallerySlider } from './components/GallerySlider';
import { Header } from './components/Header';
import { LightboxModal } from './components/LightboxModal';
import { Reveal } from './components/Reveal';
import { SmartImage } from './components/SmartImage';
import { SocialIcon, getSocialBadgeClass } from './components/SocialIcons';

const ABOUT_HIGHLIGHTS = [
  { icon: Clock, text: 'Belajar lebih fleksibel' },
  { icon: GraduationCap, text: 'Dibimbing tutor profesional' },
  { icon: Users, text: 'Lingkungan ramah dan nyaman' },
  { icon: TrendingUp, text: 'Kesempatan meraih masa depan lebih baik' },
];

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
      return 'dark';
    }
    return 'light';
  });
  const [isScrolled, setIsScrolled] = useState(false);
  const [heroOpacity, setHeroOpacity] = useState(1);
  const [heroVisible, setHeroVisible] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = (ev: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem('pkbm-theme')) {
          setTheme(ev.matches ? 'dark' : 'light');
        }
      } catch {
        setTheme(ev.matches ? 'dark' : 'light');
      }
    };
    media.addEventListener('change', onSystemChange);
    return () => media.removeEventListener('change', onSystemChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('pkbm-theme', next);
      } catch {
        // ignore storage errors in restricted contexts
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handleScroll = () => {
      const y = window.scrollY || 0;
      setIsScrolled(y > 8);
      if (!reduceMotion) {
        const fadeEnd = window.innerWidth >= 768 ? 420 : 320;
        const opacity = Math.max(0, Math.min(1, 1 - y / fadeEnd));
        setHeroOpacity(opacity);
      }
      setHeroVisible(y <= 600);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openPhotoLightbox = useCallback(
    (photo: PhotoItem, trigger: HTMLButtonElement | null) => {
      const idx = ALL_LIGHTBOX_PHOTOS.findIndex((item) => item.id === photo.id);
      if (idx === -1) return;
      lastTriggerRef.current = trigger;
      setLightboxIndex(idx);
    },
    []
  );

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    const trigger = lastTriggerRef.current;
    if (trigger && typeof trigger.focus === 'function') {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const footerSocials = FOOTER_SOCIAL_ORDER.map((id) =>
    SOCIAL_LINKS.find((item) => item.id === id)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="min-h-screen flex flex-col pb-[76px] md:pb-0 bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      {/* 1. Header */}
      <Header isScrolled={isScrolled} theme={theme} onToggleTheme={toggleTheme} />

      <main className="flex-1">
        {/* 2. Foto gedung di atas tetap diam saat di-scroll (parallax fade) */}
        <div
          id="hero-parallax"
          style={{ visibility: heroVisible ? 'visible' : 'hidden' }}
          className="fixed top-[72px] inset-x-0 h-[340px] md:h-[460px] overflow-hidden bg-sky-blue dark:bg-dark-surface-tint z-0 pointer-events-none"
        >
          <SmartImage
            src={HERO_BUILDING_IMAGE.src}
            alt={HERO_BUILDING_IMAGE.alt}
            loading="eager"
            style={{ opacity: heroOpacity }}
            className="w-full h-full object-cover object-[50%_25%] will-change-[opacity]"
          />
          <div className="building-hero-fade absolute inset-0" aria-hidden="true" />
        </div>

        {/* Hero Section */}
        <section id="beranda" className="relative z-10">
          <div className="h-[360px] md:h-[480px] relative pointer-events-none">
            <div
              className="building-hero-fade absolute inset-x-0 bottom-0 h-[160px]"
              aria-hidden="true"
            />
          </div>

          <div className="bg-light-surface-tint dark:bg-dark-surface-tint pt-gutter-xl md:pt-group-sm pb-section-mobile md:pb-section">
            <div className="max-w-[1120px] mx-auto w-full px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-group-sm lg:gap-group-md items-end">
              <div className="lg:col-span-7 flex flex-col gap-gutter-xl hero-enter">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
                    {SCHOOL_INFO.period}
                  </span>

                  <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                    Ayo sekolah lagi, masa depan menunggu Anda
                  </h1>
                </div>

                <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-[560px] text-pretty">
                  Pendidikan kesetaraan resmi Paket A, Paket B, dan Paket C di Kec. Pamijahan, Kab. Bogor dengan jadwal belajar fleksibel serta bimbingan tutor yang ramah.
                </p>

                <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                  <a
                    href="#cara-daftar"
                    className="interactive-btn inline-flex items-center justify-center min-h-[48px] px-gutter-xl rounded bg-brand-yellow hover:bg-brand-yellow-hover text-on-brand-yellow whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-light-primary focus-visible:outline-offset-2"
                  >
                    <span className="font-label text-label-lg">Lihat cara daftar</span>
                  </a>

                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-btn group inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary text-light-on-surface dark:text-dark-on-surface whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-light-primary focus-visible:outline-offset-2"
                  >
                    <span
                      className="w-5 h-5 rounded-full bg-social-whatsapp text-on-social flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    >
                      <SocialIcon id="whatsapp" className="w-3.5 h-3.5 fill-current" />
                    </span>
                    <span className="font-label text-label-lg">Chat WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 hero-enter-delay">
                <a
                  href="#kontak"
                  className="interactive-card bg-light-surface-container dark:bg-dark-surface-container rounded-lg p-gutter-xl border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary shadow-[0_2px_12px_rgba(11,31,63,0.08)] flex flex-col gap-gutter-xs focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-light-primary focus-visible:outline-offset-2"
                >
                  <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
                    Lokasi sekolah
                  </span>
                  <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {SCHOOL_INFO.name}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {SCHOOL_INFO.fullAddress}
                  </p>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Foto bersama siswa dan tutor */}
        <section
          aria-label="Foto bersama siswa dan tutor"
          className="relative z-10 bg-light-surface dark:bg-dark-surface pt-section-mobile md:pt-section"
        >
          <div className="max-w-[1120px] mx-auto px-page-margin">
            <Reveal className="bg-sky-blue dark:bg-[#143054] border border-transparent dark:border-dark-outline-variant rounded-xl p-gutter-md md:p-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
              <div className="lg:col-span-7 relative">
                <button
                  type="button"
                  onClick={(ev) => openPhotoLightbox(GROUP_PHOTO, ev.currentTarget)}
                  aria-label="Perbesar foto bersama siswa dan tutor"
                  className="interactive-photo group block w-full rounded-sm cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-brand-navy dark:focus-visible:outline-brand-yellow focus-visible:outline-offset-2"
                >
                  <SmartImage
                    src={GROUP_PHOTO.src}
                    alt={GROUP_PHOTO.alt}
                    className="w-full aspect-[4/3] object-cover object-center rounded-sm"
                  />
                </button>
                <div className="absolute bottom-gutter-md left-gutter-md w-14 h-14 rounded bg-light-surface-container p-1.5 shadow-[0_2px_8px_rgba(11,31,63,0.18)] flex items-center justify-center pointer-events-none">
                  <SmartImage
                    src={LOGO_IMAGE.src}
                    alt="Logo resmi PKBM Hidayatunissa Al-Anwariyah"
                    compactFallback
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-gutter-md px-gutter-sm">
                <span className="font-label text-label-md text-on-sky-blue dark:text-dark-primary">
                  Pendidikan untuk semua
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-sky-blue dark:text-dark-on-surface text-balance">
                  Belajar bersama dalam suasana ramah
                </h2>
                <p className="font-body text-body-md text-on-sky-blue dark:text-dark-on-surface-variant text-pretty">
                  Didampingi tutor berpengalaman di Kp. Babakan, Kec. Pamijahan untuk membantu setiap warga belajar menyelesaikan pendidikan kesetaraan dengan percaya diri.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4. Program belajar */}
        <section
          id="program"
          className="relative z-10 bg-light-surface dark:bg-dark-surface py-section-mobile md:py-section"
        >
          <div className="max-w-[1120px] mx-auto px-page-margin flex flex-col gap-group-sm">
            <Reveal className="flex flex-col gap-gutter-sm max-w-[600px]">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                Program belajar kesetaraan
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Pilih jenjang pendidikan yang sesuai dengan kebutuhan Anda atau putra-putri Anda. Semua program memiliki ijazah resmi yang diakui negara.
              </p>
            </Reveal>

            <Reveal className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant border-y border-light-outline-variant dark:border-dark-outline-variant">
              {PROGRAMS.map((program) => (
                <div
                  key={program.id}
                  className="group py-gutter-xl px-gutter-md -mx-gutter-md rounded-md transition-colors duration-200 hover:bg-light-surface-tint/60 dark:hover:bg-dark-surface-tint/60 active:bg-light-surface-tint dark:active:bg-dark-surface-tint grid grid-cols-1 md:grid-cols-[160px_1fr_auto] gap-gutter-md md:gap-gutter-xl md:items-center"
                >
                  <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface transition-colors duration-200 group-hover:text-light-primary dark:group-hover:text-dark-primary">
                    {program.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {program.description}
                  </p>
                  <a
                    href={getProgramWhatsAppUrl(program.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline inline-flex items-center gap-gutter-xs shrink-0 whitespace-nowrap active:scale-95 transition-transform duration-150 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-light-primary focus-visible:outline-offset-2 rounded"
                  >
                    <span>Tanya program</span>
                    <ArrowRight
                      className="w-[18px] h-[18px] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* 5. Cara daftar */}
        <section
          id="cara-daftar"
          className="relative z-10 bg-sky-blue dark:bg-[#143054] py-section-mobile md:py-section"
        >
          <div className="max-w-[1120px] mx-auto px-page-margin flex flex-col gap-group-sm">
            <Reveal className="flex flex-col gap-gutter-sm max-w-[600px]">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-sky-blue dark:text-dark-on-surface text-balance">
                Cara mendaftar SPMB 2027–2028
              </h2>
              <p className="font-body text-body-md text-on-sky-blue dark:text-dark-on-surface-variant text-pretty">
                Empat langkah mudah untuk mulai belajar di PKBM Hidayatunissa Al-Anwariyah tanpa proses yang rumit.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              {ENROLLMENT_STEPS.map((step) => (
                <Reveal
                  key={step.number}
                  as="article"
                  className="interactive-card group bg-light-surface-container dark:bg-dark-surface-container border border-transparent dark:border-dark-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md h-full"
                >
                  <header className="flex flex-col gap-gutter-xs">
                    <span className="font-headline text-headline-sm-mobile md:text-headline-sm text-light-primary dark:text-dark-primary tabular-nums transition-transform duration-200 group-hover:translate-x-0.5">
                      {step.number}
                    </span>
                    <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {step.title}
                    </h3>
                  </header>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {step.description}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal className="interactive-card bg-light-surface-container dark:bg-dark-surface-container border border-transparent dark:border-dark-outline-variant rounded-lg p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  Ringkasan berkas pendaftaran
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Mengisi formulir • FC ijazah terakhir • FC Kartu Keluarga • FC akta kelahiran • Pas foto berwarna latar merah
                </p>
              </div>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-btn inline-flex items-center justify-center min-h-[48px] px-gutter-xl rounded bg-brand-navy hover:bg-brand-navy-hover text-on-brand-navy dark:bg-brand-yellow dark:hover:bg-brand-yellow-hover dark:text-on-brand-yellow shrink-0 whitespace-nowrap focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-light-primary focus-visible:outline-offset-2"
              >
                <span className="font-label text-label-lg">Tanya lewat WhatsApp</span>
              </a>
            </Reveal>
          </div>
        </section>

        {/* 6. Suasana belajar (Interactive Photo Slider) */}
        <GallerySlider
          onOpenPhoto={openPhotoLightbox}
          isLightboxOpen={lightboxIndex !== null}
        />

        {/* 7. Tentang sekolah */}
        <section
          id="tentang"
          className="relative z-10 py-section-mobile md:py-section bg-light-surface-tint dark:bg-dark-surface-tint"
        >
          <div className="max-w-[1120px] mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-group-sm lg:gap-group-md items-start">
            <Reveal className="lg:col-span-7 flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  Tentang PKBM Hidayatunissa Al-Anwariyah
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  Pusat Kegiatan Belajar Masyarakat (PKBM) Hidayatunissa Al-Anwariyah hadir di Kecamatan Pamijahan untuk memberi kesempatan pendidikan kesetaraan yang resmi, terjangkau, dan ramah bagi seluruh lapisan masyarakat.
                </p>
              </div>

              <ul className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant border-y border-light-outline-variant dark:border-dark-outline-variant">
                {ABOUT_HIGHLIGHTS.map(({ icon: Icon, text }) => (
                  <li
                    key={text}
                    className="group py-gutter-lg px-gutter-sm -mx-gutter-sm rounded transition-colors duration-200 hover:bg-light-surface-container/60 dark:hover:bg-dark-surface-container/60 flex items-center gap-gutter-md"
                  >
                    <Icon
                      className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0 transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-outline dark:text-dark-outline">
                  Data legalitas resmi
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  NPSN: {SCHOOL_INFO.npsn} • Izin Operasional Nomor {SCHOOL_INFO.licenseNumber}
                </p>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5 flex flex-col gap-gutter-md">
              <button
                type="button"
                onClick={(ev) => openPhotoLightbox(ABOUT_PHOTO, ev.currentTarget)}
                aria-label="Perbesar foto ruang belajar PKBM Hidayatunissa Al-Anwariyah"
                className="interactive-photo block w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-light-primary focus-visible:outline-offset-2"
              >
                <SmartImage
                  src={ABOUT_PHOTO.src}
                  alt={ABOUT_PHOTO.alt}
                  className="w-full aspect-[4/3] object-cover"
                />
              </button>
              <p className="font-body text-body-sm text-light-outline dark:text-dark-outline">
                Ruang belajar PKBM Hidayatunissa Al-Anwariyah di {SCHOOL_INFO.fullAddress}.
              </p>
            </Reveal>
          </div>
        </section>

        {/* 8. Kontak */}
        <section
          id="kontak"
          className="relative z-10 bg-light-surface dark:bg-dark-surface py-section-mobile md:py-section"
        >
          <div className="max-w-[1120px] mx-auto px-page-margin">
            <Reveal className="bg-light-surface-container dark:bg-dark-surface-container rounded-xl p-gutter-xl md:p-group-sm border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-group-sm">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                    Hubungi sekolah
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Silakan hubungi kami langsung lewat WhatsApp atau datang ke sekretariat PKBM.
                  </p>
                </div>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-btn hidden md:inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl rounded bg-brand-yellow hover:bg-brand-yellow-hover text-on-brand-yellow shrink-0 whitespace-nowrap focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-light-primary focus-visible:outline-offset-2"
                >
                  <span className="font-label text-label-lg">Chat WhatsApp</span>
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl pt-gutter-lg border-t border-light-outline-variant dark:border-dark-outline-variant">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-outline dark:text-dark-outline">
                    WhatsApp resmi
                  </span>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-title text-title-md text-light-primary dark:text-dark-primary hover:underline tabular-nums w-fit active:scale-95 transition-transform duration-150 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-light-primary focus-visible:outline-offset-2 rounded"
                  >
                    {SCHOOL_INFO.whatsappDisplay}
                  </a>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-outline dark:text-dark-outline">
                    Alamat sekretariat
                  </span>
                  <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                    {SCHOOL_INFO.fullAddress}
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-outline dark:text-dark-outline">
                    Jam layanan
                  </span>
                  <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {SCHOOL_INFO.serviceHours}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md pt-gutter-md">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-card group flex items-center gap-gutter-md bg-light-surface dark:bg-dark-surface rounded-md p-gutter-md border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-light-primary focus-visible:outline-offset-2"
                  >
                    <div
                      className={`w-10 h-10 rounded-sm flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 ${getSocialBadgeClass(
                        social.id
                      )}`}
                    >
                      <SocialIcon id={social.id} className="w-5 h-5 fill-current" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span
                        className={`font-label text-label-lg text-light-on-surface dark:text-dark-on-surface truncate ${
                          social.id === 'whatsapp' ? 'tabular-nums' : ''
                        }`}
                      >
                        {social.handle}
                      </span>
                      <span className="font-label text-label-md text-light-outline dark:text-dark-outline">
                        {social.label}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* 9. Footer */}
      <footer className="relative z-10 bg-light-surface dark:bg-dark-surface border-t border-light-outline-variant dark:border-dark-outline-variant py-group-sm">
        <div className="max-w-[1120px] mx-auto px-page-margin flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              {SCHOOL_INFO.name}
            </span>
            <span className="font-body text-body-sm text-light-outline dark:text-dark-outline tabular-nums">
              {SCHOOL_INFO.shortLocation} • NPSN {SCHOOL_INFO.npsn}
            </span>
          </div>

          <div className="flex items-center gap-gutter-sm">
            {footerSocials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.ariaLabel}
                className={`interactive-social w-9 h-9 rounded-sm flex items-center justify-center focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-light-primary focus-visible:outline-offset-2 ${getSocialBadgeClass(
                  social.id
                )}`}
              >
                <SocialIcon id={social.id} className="w-4 h-4 fill-current" />
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-light-surface-container dark:bg-dark-surface-container border-t border-light-outline-variant dark:border-dark-outline-variant px-gutter-lg py-gutter-md grid grid-cols-2 gap-gutter-md">
        <a
          href="#cara-daftar"
          className="interactive-btn inline-flex items-center justify-center min-h-[44px] px-gutter-lg rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface whitespace-nowrap"
        >
          <span className="font-label text-label-lg">Cara daftar</span>
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="interactive-btn inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-lg rounded bg-brand-yellow text-on-brand-yellow whitespace-nowrap"
        >
          <SocialIcon id="whatsapp" className="w-4 h-4 fill-current shrink-0" />
          <span className="font-label text-label-lg">WhatsApp</span>
        </a>
      </div>

      {/* Lightbox Modal untuk Foto */}
      <LightboxModal
        photos={ALL_LIGHTBOX_PHOTOS}
        currentIndex={lightboxIndex}
        onClose={closeLightbox}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
