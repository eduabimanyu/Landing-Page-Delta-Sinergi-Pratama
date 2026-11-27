import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onConsultClick: () => void;
}

const NAV_ITEMS = [
  { label: 'Layanan', href: '#layanan' },
  { label: 'Kalkulator', href: '#kalkulator' },
  { label: 'Dokumen', href: '#dokumen' },
  { label: 'Alur Kerja', href: '#alur-kerja' },
  { label: 'Konsultasi', href: '#konsultasi' },
];

export function Header({ onConsultClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavJump = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-md px-1"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <circle cx="16" cy="16" r="15" fill="#EFF6FF" stroke="#1E40AF" strokeWidth="1.5" />
            <path
              d="M16 5.5L25.5 22.5H6.5L16 5.5Z"
              fill="#1E40AF"
            />
            <path
              d="M10.5 20.5C13 18.2 15.5 18.2 18 20C20.2 21.6 22.2 21.5 24 20.2L25.5 22.5H6.5L10.5 20.5Z"
              fill="#38BDF8"
            />
          </svg>
          <span className="font-display">Delta Sinergi Pratama</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-blue-800 hover:underline underline-offset-8 decoration-2 decoration-blue-700 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onConsultClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
          >
            Konsultasi Online
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleNavJump(item.href)}
              className="w-full text-left px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-800 rounded-lg transition-colors"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onConsultClick();
            }}
            className="w-full mt-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-700 rounded-lg transition-colors"
          >
            Konsultasi Online
          </button>
        </div>
      )}
    </header>
  );
}
