import { ArrowRight, CalendarCheck2, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-lilac-50 via-surface to-surface pb-16 pt-8 sm:pb-24 sm:pt-12 lg:pb-28 lg:pt-16"
    >
      {/* Subtle organic background shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-teal-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-lilac-100/80 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Unobtrusive fictional demo notice */}
        <div className="mb-8 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-lilac-200/80 bg-white/90 px-4 py-1.5 text-xs font-medium text-ink-muted shadow-xs">
          <span className="inline-flex h-2 w-2 rounded-full bg-teal-600" aria-hidden="true" />
          <span>{siteConfig.demoNotice}</span>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial copy column */}
          <div className="lg:col-span-6">
            <p className="mb-4 text-sm font-semibold tracking-wide text-teal-700">
              {siteConfig.hero.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="text-balance font-serif text-4xl font-medium leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[3.35rem]"
            >
              {siteConfig.hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {siteConfig.hero.subheadline}
            </p>

            {/* Subtle, accurate Tamil welcome note */}
            <p className="mt-4 flex flex-wrap items-baseline gap-2 text-sm text-ink-subtle">
              <span lang="ta" className="font-medium text-lilac-700">
                {siteConfig.welcomeTamil}
              </span>
              <span aria-hidden="true">·</span>
              <span>{siteConfig.welcomeTamilTranslation}</span>
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#enquire"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-lilac-600 px-7 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-lilac-700"
              >
                {siteConfig.hero.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#services"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-teal-200 bg-white px-6 py-3 text-base font-medium text-teal-700 transition-colors hover:bg-teal-50"
              >
                {siteConfig.hero.secondaryCta}
              </a>
            </div>

            {/* Quiet assurance strip (no invented stats or credentials) */}
            <dl className="mt-9 grid gap-4 border-t border-line/80 pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                  <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-sm font-semibold text-ink">Enquiry, not auto-booking</dt>
                  <dd className="text-sm text-ink-subtle">
                    Review appointment steps before any slot is confirmed.
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lilac-100 text-lilac-700">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-sm font-semibold text-ink">Minimal demo privacy</dt>
                  <dd className="text-sm text-ink-subtle">
                    No health records, diagnoses, or ID documents collected.
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Editorial photography column */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-tr from-lilac-100 via-white to-teal-100"
              />
              <figure className="overflow-hidden rounded-[1.75rem] border border-line/80 bg-white shadow-md">
                <img
                  src={siteConfig.hero.image.src}
                  alt={siteConfig.hero.image.alt}
                  width={1200}
                  height={900}
                  fetchPriority="high"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-line/70 bg-white px-5 py-3.5 text-xs text-ink-subtle sm:text-sm">
                  <span className="font-medium text-ink">{siteConfig.hero.captionLabel}</span>
                  <span>{siteConfig.hero.captionNote}</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
