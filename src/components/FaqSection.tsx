import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function FaqSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [allExpanded, setAllExpanded] = useState(false);

  const syncExpandedState = () => {
    const items = containerRef.current?.querySelectorAll('details');
    if (!items || items.length === 0) return;
    setAllExpanded(Array.from(items).every((item) => item.open));
  };

  const handleToggleAll = () => {
    const items = containerRef.current?.querySelectorAll('details');
    if (!items) return;
    const nextOpen = !allExpanded;
    items.forEach((item) => {
      item.open = nextOpen;
    });
    setAllExpanded(nextOpen);
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-t border-line/70 bg-teal-50/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-teal-700">
              {siteConfig.faq.eyebrow}
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
            >
              {siteConfig.faq.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {siteConfig.faq.intro}
            </p>
          </div>

          <button
            type="button"
            aria-expanded={allExpanded}
            onClick={handleToggleAll}
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-teal-200 bg-white px-4 py-2 text-sm font-medium text-teal-700 transition-colors hover:bg-teal-100/60"
          >
            {allExpanded ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        {/* Native accessible <details> accordion */}
        <div ref={containerRef} className="mt-10 space-y-3">
          {siteConfig.faq.items.map((item, idx) => (
            <details
              key={item.id}
              open={idx === 0}
              onToggle={syncExpandedState}
              className="faq-item overflow-hidden rounded-2xl border border-line bg-white shadow-xs transition-colors open:border-lilac-200"
            >
              <summary className="flex min-h-14 cursor-pointer items-center gap-3 px-5 py-4 text-left text-base font-semibold text-ink transition-colors hover:bg-lilac-50/50 sm:px-6">
                <ChevronDown
                  className="faq-chevron h-5 w-5 shrink-0 text-lilac-600"
                  aria-hidden="true"
                />
                <span>{item.question}</span>
              </summary>
              <div className="border-t border-line/60 px-5 pb-5 pt-4 text-base leading-relaxed text-ink-muted sm:px-6 sm:pl-14">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
