import { Moon, Sun } from 'lucide-react';
import { LOGO_IMAGE, SCHOOL_INFO } from '../data/siteData';
import { SmartImage } from './SmartImage';

interface HeaderProps {
  isScrolled: boolean;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#program', label: 'Program' },
  { href: '#cara-daftar', label: 'Cara daftar' },
  { href: '#tentang', label: 'Tentang' },
  { href: '#kontak', label: 'Kontak' },
];

export function Header({ isScrolled, theme, onToggleTheme }: HeaderProps) {
  const isDark = theme === 'dark';

  return (
    <header
      className={`site-header fixed top-0 inset-x-0 z-50 h-[72px] transition-colors duration-200 ${
        isScrolled ? 'is-scrolled' : ''
      }`}
    >
      <div className="max-w-[1120px] mx-auto h-full px-page-margin flex items-center justify-between gap-gutter-lg">
        <a
          href="#beranda"
          className="group flex items-center gap-gutter-md min-w-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-brand-yellow focus-visible:outline-offset-2 rounded"
        >
          <div className="w-11 h-11 rounded bg-light-surface-container p-1 flex items-center justify-center shrink-0 border border-light-outline-variant transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
            <SmartImage
              src={LOGO_IMAGE.src}
              alt={LOGO_IMAGE.alt}
              loading="eager"
              compactFallback
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-label text-label-lg text-brand-yellow leading-tight transition-opacity duration-200 group-hover:opacity-90 truncate">
              {SCHOOL_INFO.name}
            </span>
            <span className="font-label text-label-md text-on-brand-navy leading-tight truncate">
              {SCHOOL_INFO.shortLocation}
            </span>
          </div>
        </a>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-gutter-xl shrink-0">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link-underline font-label text-label-lg text-on-brand-navy hover:text-brand-yellow transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-brand-yellow focus-visible:outline-offset-4 rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Ganti ke mode cerah' : 'Ganti ke mode gelap'}
            aria-pressed={isDark}
            title={isDark ? 'Mode cerah' : 'Mode gelap'}
            className="interactive-btn inline-flex items-center justify-center w-10 h-10 rounded border border-on-brand-navy/25 bg-on-brand-navy/10 hover:bg-on-brand-navy/20 text-on-brand-navy cursor-pointer shrink-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-brand-yellow focus-visible:outline-offset-2"
          >
            {isDark ? (
              <Sun className="w-[18px] h-[18px] text-brand-yellow" aria-hidden="true" />
            ) : (
              <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>

          <a
            href="#cara-daftar"
            className="interactive-btn hidden md:inline-flex items-center justify-center min-h-[40px] px-gutter-xl rounded bg-brand-yellow hover:bg-brand-yellow-hover text-on-brand-yellow whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-brand-yellow focus-visible:outline-offset-2"
          >
            <span className="font-label text-label-lg">Daftar</span>
          </a>
        </div>
      </div>
    </header>
  );
}
