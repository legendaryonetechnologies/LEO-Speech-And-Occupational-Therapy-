import { useState } from 'react';
import { ArrowRight, CheckCircle2, MessageSquareText, Hand, Users, ClipboardList, RotateCcw } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import type { ServiceCategory, ServiceOffering } from '../types/site';

interface ServicesSectionProps {
  selectedServiceId: string;
  onSelectForEnquiry: (serviceId: string) => void;
}

function getServiceIcon(id: string) {
  switch (id) {
    case 'speech-consultation':
      return MessageSquareText;
    case 'occupational-consultation':
      return Hand;
    case 'caregiver-consultation':
      return Users;
    default:
      return ClipboardList;
  }
}

export function ServicesSection({
  selectedServiceId,
  onSelectForEnquiry,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const filteredServices: ServiceOffering[] =
    activeCategory === 'all'
      ? siteConfig.services
      : siteConfig.services.filter((service) => service.category === activeCategory);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 border-t border-line/70 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-teal-700">
              Support services
            </p>
            <h2
              id="services-heading"
              className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
            >
              Appointment information tailored to what you are looking for.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Browse the four core consultation areas represented in this demo practice. Select any
              offering to pre-fill the local enquiry preview below—no clinical intake is required.
            </p>
          </div>

          {/* Interactive category filter */}
          <div
            role="group"
            aria-label="Filter support services by category"
            className="flex flex-wrap items-center gap-2"
          >
            {siteConfig.serviceCategories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-11 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isSelected
                      ? 'bg-lilac-600 text-white shadow-xs'
                      : 'border border-line bg-lilac-50/60 text-ink-muted hover:border-lilac-200 hover:bg-lilac-100/70 hover:text-ink'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service cards grid */}
        {filteredServices.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-lilac-200 bg-lilac-50/60 p-10 text-center">
            <p className="text-base font-medium text-ink">
              No services match the selected filter.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-lilac-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-lilac-700"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Show all services
            </button>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {filteredServices.map((service) => {
              const Icon = getServiceIcon(service.id);
              const isLilac = service.accent === 'lilac';
              const isChosen = selectedServiceId === service.id;

              return (
                <article
                  key={service.id}
                  className={`group flex flex-col justify-between rounded-[1.75rem] border p-6 transition-colors sm:p-8 ${
                    isChosen
                      ? isLilac
                        ? 'border-lilac-600 bg-lilac-50/75 shadow-sm'
                        : 'border-teal-600 bg-teal-50/75 shadow-sm'
                      : isLilac
                        ? 'border-lilac-200/80 bg-lilac-50/45 hover:border-lilac-200 hover:bg-lilac-50'
                        : 'border-teal-200/80 bg-teal-50/45 hover:border-teal-200 hover:bg-teal-50'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
                          isLilac
                            ? 'bg-white text-lilac-700 border border-lilac-200/80'
                            : 'bg-white text-teal-700 border border-teal-200/80'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          isLilac
                            ? 'bg-white text-lilac-700 border border-lilac-200/70'
                            : 'bg-white text-teal-700 border border-teal-200/70'
                        }`}
                      >
                        {service.audience}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-2xl font-medium leading-snug text-ink">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-ink-muted">
                      {service.description}
                    </p>

                    <div className="mt-6">
                      <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                        Typical enquiry note covers
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {service.enquiryIncludes.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-ink-muted">
                            <CheckCircle2
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isLilac ? 'text-lilac-600' : 'text-teal-600'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line/80 pt-5">
                    <span className="text-xs font-medium text-ink-subtle">
                      {service.roleLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectForEnquiry(service.id)}
                      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                        isChosen
                          ? 'bg-ink text-white'
                          : isLilac
                            ? 'bg-lilac-600 text-white hover:bg-lilac-700'
                            : 'bg-teal-600 text-white hover:bg-teal-700'
                      }`}
                    >
                      {isChosen ? 'Selected for enquiry' : 'Select for enquiry'}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="mt-8 rounded-2xl border border-line bg-surface px-5 py-3.5 text-sm text-ink-subtle">
          <strong className="font-semibold text-ink">Demo note:</strong> Team role labels above are
          fictional placeholders. No clinician credentials, clinical claims, diagnostic services, or
          verified fee schedules are presented on this website.
        </p>
      </div>
    </section>
  );
}
