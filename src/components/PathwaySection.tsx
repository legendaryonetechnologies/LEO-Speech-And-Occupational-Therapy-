import { siteConfig } from '../config/siteConfig';

export function PathwaySection() {
  return (
    <section
      id="pathway"
      aria-labelledby="pathway-heading"
      className="scroll-mt-20 border-t border-line/70 bg-lilac-50/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left sticky editorial intro + consultation photo */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-sm font-semibold tracking-wide text-teal-700">
              {siteConfig.pathway.eyebrow}
            </p>
            <h2
              id="pathway-heading"
              className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
            >
              {siteConfig.pathway.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              {siteConfig.pathway.intro}
            </p>

            <figure className="mt-8 overflow-hidden rounded-[1.75rem] border border-lilac-200/80 bg-white shadow-sm">
              <img
                src={siteConfig.pathway.image.src}
                alt={siteConfig.pathway.image.alt}
                width={1000}
                height={750}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="border-t border-line/70 px-5 py-3 text-xs text-ink-subtle">
                Illustrative consultation corner — calm seating designed for families and adults.
              </figcaption>
            </figure>
          </div>

          {/* Right editorial numbered sequence */}
          <div className="lg:col-span-7">
            <ol className="space-y-5">
              {siteConfig.pathway.steps.map((step, index) => {
                const isTeal = index % 2 === 1;
                return (
                  <li
                    key={step.number}
                    className="flex gap-5 rounded-[1.5rem] border border-line bg-white p-6 shadow-xs sm:gap-6 sm:p-7"
                  >
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-serif text-lg font-semibold ${
                        isTeal
                          ? 'bg-teal-100 text-teal-700'
                          : 'bg-lilac-100 text-lilac-700'
                      }`}
                    >
                      {step.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-serif text-xl font-medium text-ink sm:text-2xl">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-teal-700">
                        {step.summary}
                      </p>
                      <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[1.5rem] border border-teal-200 bg-teal-50 p-6 sm:flex-row sm:items-center">
              <p className="text-sm leading-relaxed text-teal-900">
                Ready to see what a minimal appointment request looks like? Try the local preview
                form—nothing is sent externally.
              </p>
              <a
                href="#enquire"
                className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
              >
                Open enquiry preview
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
