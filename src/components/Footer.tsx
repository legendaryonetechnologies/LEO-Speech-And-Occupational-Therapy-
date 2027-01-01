import { siteConfig } from '../config/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="brand-logo-frame flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-lilac-200/70 p-1">
                <img
                  src={siteConfig.developer.logoSrc}
                  alt={siteConfig.developer.logoAlt}
                  width={40}
                  height={40}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="font-serif text-lg font-medium leading-tight text-ink">
                  {siteConfig.businessName}
                </p>
                <p className="text-xs text-teal-700">{siteConfig.vertical}</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              A calm, welcoming website demo presenting speech-language and occupational therapy
              appointment information for families and adults.
            </p>
          </div>

          {/* Section navigation */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-ink">Explore</h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-ink-muted transition-colors hover:text-lilac-700"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#enquire"
                  className="font-medium text-teal-700 transition-colors hover:text-teal-900"
                >
                  Request an appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Demo privacy notice */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-ink">Local-only demo &amp; privacy</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {siteConfig.demoNotice} Forms on this page run exclusively in your browser to generate
              a local preview—no enquiries are transmitted, stored, or booked. Do not enter health
              records or personal ID details.
            </p>
          </div>
        </div>

        {/* Bottom attribution strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line/80 pt-6 text-sm text-ink-subtle sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.businessName} (Fictional Demo)
          </p>

          <a
            href={siteConfig.developer.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-lilac-200 hover:bg-lilac-50 hover:text-ink sm:text-sm"
          >
            <span className="brand-logo-frame flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full p-0.5">
              <img
                src={siteConfig.developer.logoSrc}
                alt=""
                aria-hidden="true"
                width={24}
                height={24}
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </span>
            <span>
              Designed by <strong className="font-semibold text-ink">{siteConfig.developer.name}</strong>{' '}
              — {siteConfig.developer.tagline}
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
