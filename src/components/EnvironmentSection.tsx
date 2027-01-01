import { useEffect, useRef, useState } from 'react';
import { Accessibility, Expand, EyeOff, Armchair, Sun, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import type { GalleryPhoto } from '../types/site';

function getFeatureIcon(id: string) {
  switch (id) {
    case 'step-free':
      return Accessibility;
    case 'sensory-calm':
      return Sun;
    case 'all-ages':
      return Armchair;
    default:
      return EyeOff;
  }
}

export function EnvironmentSection() {
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activePhoto) return;

    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePhoto(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [activePhoto]);

  const [widePhoto, ...secondaryPhotos] = siteConfig.environment.photos;

  return (
    <section
      id="environment"
      aria-labelledby="environment-heading"
      className="scroll-mt-20 border-t border-line/70 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-teal-700">
            {siteConfig.environment.eyebrow}
          </p>
          <h2
            id="environment-heading"
            className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
          >
            {siteConfig.environment.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            {siteConfig.environment.intro}
          </p>
        </div>

        {/* Asymmetric editorial photo gallery */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Primary wide photograph */}
          <figure className="overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-xs lg:col-span-12">
            <button
              type="button"
              onClick={(event) => {
                lastTriggerRef.current = event.currentTarget;
                setActivePhoto(widePhoto);
              }}
              aria-label={`Enlarge image: ${widePhoto.title}`}
              className="group relative block w-full overflow-hidden text-left"
            >
              <img
                src={widePhoto.src}
                alt={widePhoto.alt}
                width={1440}
                height={810}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3.5 py-2 text-xs font-semibold text-ink shadow-sm backdrop-blur-xs">
                <Expand className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                View larger
              </span>
            </button>
            <figcaption className="flex flex-col justify-between gap-2 border-t border-line/70 px-6 py-4 sm:flex-row sm:items-center">
              <div>
                <p className="font-serif text-lg font-medium text-ink">{widePhoto.title}</p>
                <p className="mt-0.5 text-sm text-ink-muted">{widePhoto.caption}</p>
              </div>
              <span className="shrink-0 text-xs font-medium text-ink-subtle">
                Illustrative concept photo
              </span>
            </figcaption>
          </figure>

          {/* Secondary 4:3 photographs */}
          {secondaryPhotos.map((photo) => (
            <figure
              key={photo.id}
              className="overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-xs lg:col-span-6"
            >
              <button
                type="button"
                onClick={(event) => {
                  lastTriggerRef.current = event.currentTarget;
                  setActivePhoto(photo);
                }}
                aria-label={`Enlarge image: ${photo.title}`}
                className="group relative block w-full overflow-hidden text-left"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={1000}
                  height={750}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3.5 py-2 text-xs font-semibold text-ink shadow-sm backdrop-blur-xs">
                  <Expand className="h-3.5 w-3.5 text-lilac-700" aria-hidden="true" />
                  View larger
                </span>
              </button>
              <figcaption className="border-t border-line/70 px-6 py-4">
                <p className="font-serif text-lg font-medium text-ink">{photo.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{photo.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Calm comfort highlights */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.environment.features.map((feature, index) => {
            const Icon = getFeatureIcon(feature.id);
            const isTeal = index % 2 === 0;
            return (
              <div
                key={feature.id}
                className={`rounded-2xl border p-5 ${
                  isTeal
                    ? 'border-teal-200/80 bg-teal-50/50'
                    : 'border-lilac-200/80 bg-lilac-50/50'
                }`}
              >
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white ${
                    isTeal ? 'text-teal-700' : 'text-lilac-700'
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-serif text-lg font-medium text-ink">{feature.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-xs sm:p-6"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-auto rounded-[1.75rem] bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
              <div>
                <h3 id="lightbox-title" className="font-serif text-xl font-medium text-ink">
                  {activePhoto.title}
                </h3>
                <p className="text-xs text-ink-subtle">Illustrative concept photography (demo)</p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setActivePhoto(null)}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-lilac-50"
                aria-label="Close enlarged image"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[68vh] w-full object-contain bg-lilac-50/40"
            />
            <p className="border-t border-line px-5 py-4 text-sm leading-relaxed text-ink-muted sm:px-6">
              {activePhoto.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
