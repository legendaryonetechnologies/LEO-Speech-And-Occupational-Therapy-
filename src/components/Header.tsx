import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-surface/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand identity with Legendary One logo placed beside the LEO title */}
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-3 rounded-xl focus-visible:outline-offset-4"
          aria-label={`${siteConfig.businessName} — back to top`}
        >
          <span className="brand-logo-frame flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-lilac-200/70 p-1 sm:h-11 sm:w-11">
            <img
              src={siteConfig.developer.logoSrc}
              alt={siteConfig.developer.logoAlt}
              width={44}
              height={44}
              className="h-full w-full object-contain"
              decoding="async"
            />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-serif text-base font-medium leading-tight text-ink sm:text-lg">
              {siteConfig.businessName}
            </span>
            <span className="block truncate text-[11px] font-medium tracking-wide text-teal-700 sm:text-xs">
              Speech &amp; Occupational Practice • Demo
            </span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md text-sm font-medium text-ink-muted transition-colors hover:text-lilac-700 focus-visible:outline-offset-4"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#enquire"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-lilac-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-lilac-700"
          >
            Request an appointment
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-white text-ink transition-colors hover:bg-lilac-50 lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-line bg-white px-4 pb-6 pt-4 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-12 items-center rounded-xl px-3 text-base font-medium text-ink transition-colors hover:bg-lilac-50 hover:text-lilac-700"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 pt-3 border-t border-line/70">
              <a
                href="#enquire"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-12 w-full items-center justify-center rounded-full bg-lilac-600 px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-lilac-700"
              >
                Request an appointment
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
