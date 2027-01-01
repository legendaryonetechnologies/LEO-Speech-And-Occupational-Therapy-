import { type FormEvent, useEffect, useId, useRef, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Info,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import type { ContactMethod, EnquiryErrors, EnquiryFormState, PreferredDay } from '../types/site';

interface EnquirySectionProps {
  selectedServiceId: string;
  onServiceChange: (serviceId: string) => void;
}

const INITIAL_FORM = (serviceId: string): EnquiryFormState => ({
  contactAlias: '',
  contactMethod: 'email',
  contactDetail: '',
  serviceId,
  audienceType: 'Family / Caregiver enquiry',
  preferredDay: 'Weekday morning',
  note: '',
});

function validateField(
  field: keyof EnquiryErrors,
  state: EnquiryFormState,
): string | undefined {
  if (field === 'contactAlias') {
    const val = state.contactAlias.trim();
    if (!val) return 'Please enter a name or contact alias (e.g., "Parent of A." or "K. Nair").';
    if (val.length < 2) return 'Please enter at least 2 characters for the alias.';
    return undefined;
  }

  if (field === 'serviceId') {
    if (!state.serviceId) return 'Please choose a service interest.';
    return undefined;
  }

  if (field === 'contactDetail') {
    const val = state.contactDetail.trim();
    if (state.contactMethod === 'in-person') return undefined;
    if (!val) {
      return state.contactMethod === 'email'
        ? 'Please enter an example email format (or switch to "In-person enquiry note").'
        : 'Please enter a placeholder phone format (or switch to "In-person enquiry note").';
    }
    if (state.contactMethod === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      return 'Please enter a valid email address format (e.g., name@example.com).';
    }
    if (state.contactMethod === 'phone' && val.replace(/\D/g, '').length < 8) {
      return 'Please enter at least 8 digits for a demo callback placeholder.';
    }
    return undefined;
  }

  if (field === 'note') {
    if (state.note.length > 260) {
      return 'Please keep the scheduling note within 260 characters.';
    }
    return undefined;
  }

  return undefined;
}

function validateAll(state: EnquiryFormState): EnquiryErrors {
  return {
    contactAlias: validateField('contactAlias', state),
    serviceId: validateField('serviceId', state),
    contactDetail: validateField('contactDetail', state),
    note: validateField('note', state),
  };
}

export function EnquirySection({ selectedServiceId, onServiceChange }: EnquirySectionProps) {
  const formHeadingId = useId();
  const aliasId = useId();
  const aliasErrId = useId();
  const methodLegendId = useId();
  const contactDetailId = useId();
  const contactDetailErrId = useId();
  const serviceLegendId = useId();
  const audienceId = useId();
  const dayId = useId();
  const noteId = useId();
  const noteHelpId = useId();
  const noteErrId = useId();

  const [form, setForm] = useState<EnquiryFormState>(() => INITIAL_FORM(selectedServiceId));
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof EnquiryErrors, boolean>>>({});
  const [preview, setPreview] = useState<EnquiryFormState | null>(null);
  const [copied, setCopied] = useState(false);

  const aliasRef = useRef<HTMLInputElement | null>(null);
  const contactDetailRef = useRef<HTMLInputElement | null>(null);
  const noteRef = useRef<HTMLTextAreaElement | null>(null);
  const previewHeadingRef = useRef<HTMLHeadingElement | null>(null);

  // Sync external service card selections into the form
  useEffect(() => {
    setForm((prev) => ({ ...prev, serviceId: selectedServiceId }));
    setErrors((prev) => ({ ...prev, serviceId: undefined }));
  }, [selectedServiceId]);

  // Focus preview heading after generating a local preview
  useEffect(() => {
    if (preview) {
      previewHeadingRef.current?.focus();
    }
  }, [preview]);

  const updateField = <K extends keyof EnquiryFormState>(field: K, value: EnquiryFormState[K]) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'contactAlias' || field === 'contactDetail' || field === 'serviceId' || field === 'note') {
        const errKey = field as keyof EnquiryErrors;
        if (errors[errKey]) {
          setErrors((prevErr) => ({ ...prevErr, [errKey]: undefined }));
        }
      }
      if (field === 'contactMethod') {
        setErrors((prevErr) => ({ ...prevErr, contactDetail: undefined }));
      }
      return next;
    });
    if (field === 'serviceId') {
      onServiceChange(value as string);
    }
  };

  const handleBlur = (field: keyof EnquiryErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldError = validateField(field, form);
    setErrors((prev) => ({ ...prev, [field]: fieldError }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateAll(form);
    setErrors(nextErrors);
    setTouched({
      contactAlias: true,
      contactDetail: true,
      serviceId: true,
      note: true,
    });

    if (nextErrors.contactAlias) {
      aliasRef.current?.focus();
      return;
    }
    if (nextErrors.contactDetail) {
      contactDetailRef.current?.focus();
      return;
    }
    if (nextErrors.note) {
      noteRef.current?.focus();
      return;
    }

    setCopied(false);
    setPreview({ ...form });
  };

  const selectedService = siteConfig.services.find((s) => s.id === (preview?.serviceId ?? form.serviceId));

  const buildSummaryText = (data: EnquiryFormState) => {
    const svc = siteConfig.services.find((s) => s.id === data.serviceId)?.title ?? data.serviceId;
    const contactLine =
      data.contactMethod === 'in-person'
        ? 'In-person enquiry note (no digital contact supplied)'
        : `${data.contactMethod === 'email' ? 'Email' : 'Phone'}: ${data.contactDetail.trim()}`;

    return [
      `${siteConfig.businessName} — Local Enquiry Preview`,
      'Status: Demo only — no enquiry has been sent.',
      `Contact alias: ${data.contactAlias.trim()}`,
      `Enquiry type: ${data.audienceType}`,
      `Service interest: ${svc}`,
      `Preferred window: ${data.preferredDay}`,
      contactLine,
      data.note.trim() ? `Scheduling note: ${data.note.trim()}` : 'Scheduling note: (none)',
    ].join('\n');
  };

  const handleCopy = async () => {
    if (!preview) return;
    const text = buildSummaryText(preview);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM(selectedServiceId));
    setErrors({});
    setTouched({});
    setPreview(null);
    setCopied(false);
  };

  return (
    <section
      id="enquire"
      aria-labelledby="enquire-heading"
      className="scroll-mt-20 border-t border-line/70 bg-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: context, privacy notice, and unconfigured contact placeholders */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-wide text-teal-700">
              {siteConfig.enquiry.eyebrow}
            </p>
            <h2
              id="enquire-heading"
              className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
            >
              {siteConfig.enquiry.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              {siteConfig.enquiry.subtext}
            </p>

            {/* Clear privacy warning */}
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-lilac-200 bg-lilac-50 p-4">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-lilac-700" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-lilac-900">
                <strong className="font-semibold">Privacy reminder:</strong>{' '}
                {siteConfig.enquiry.privacyNote}
              </p>
            </div>

            {/* Explicit placeholder contact details (no fake phone/email/WhatsApp links) */}
            <div className="mt-8 rounded-[1.5rem] border border-line bg-white p-6 shadow-xs">
              <h3 className="font-serif text-xl font-medium text-ink">
                Clinic contact details (placeholders)
              </h3>
              <p className="mt-1.5 text-sm text-ink-subtle">
                Click-to-call, email, and WhatsApp actions stay disabled until verified practice
                details are configured by the owner.
              </p>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink">Location</dt>
                    <dd className="text-ink-subtle">{siteConfig.contactPlaceholders.location}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink">Hours</dt>
                    <dd className="text-ink-subtle">{siteConfig.contactPlaceholders.hours}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-lilac-700" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink">Phone / WhatsApp</dt>
                    <dd className="text-ink-subtle">{siteConfig.contactPlaceholders.phone}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-lilac-700" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink">Email</dt>
                    <dd className="text-ink-subtle">{siteConfig.contactPlaceholders.email}</dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>

          {/* Right column: local enquiry form OR local preview card */}
          <div className="lg:col-span-7">
            <div className="rounded-[1.75rem] border border-line bg-white p-6 shadow-sm sm:p-8">
              {preview ? (
                <div role="status" aria-live="polite" className="space-y-6">
                  <div className="flex items-start gap-3 rounded-2xl border border-teal-200 bg-teal-50 p-4">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-teal-900">
                        {siteConfig.enquiry.demoDisclaimer}
                      </p>
                      <p className="mt-1 text-sm text-teal-900/85">
                        Below is a local browser preview of the preferences you selected. No
                        booking has been created and no external message was sent.
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3
                      ref={previewHeadingRef}
                      tabIndex={-1}
                      className="font-serif text-2xl font-medium text-ink focus:outline-none"
                    >
                      Enquiry preview summary
                    </h3>
                    <dl className="mt-5 divide-y divide-line rounded-2xl border border-line bg-surface px-5">
                      <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                        <dt className="text-sm font-medium text-ink-subtle">Contact alias</dt>
                        <dd className="text-sm font-semibold text-ink">{preview.contactAlias}</dd>
                      </div>
                      <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                        <dt className="text-sm font-medium text-ink-subtle">Enquiry type</dt>
                        <dd className="text-sm font-semibold text-ink">{preview.audienceType}</dd>
                      </div>
                      <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                        <dt className="text-sm font-medium text-ink-subtle">Service interest</dt>
                        <dd className="text-sm font-semibold text-ink">
                          {selectedService?.title ?? preview.serviceId}
                        </dd>
                      </div>
                      <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                        <dt className="text-sm font-medium text-ink-subtle">Preferred window</dt>
                        <dd className="text-sm font-semibold text-ink">{preview.preferredDay}</dd>
                      </div>
                      <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:justify-between">
                        <dt className="text-sm font-medium text-ink-subtle">Contact preference</dt>
                        <dd className="text-sm font-semibold text-ink">
                          {preview.contactMethod === 'in-person'
                            ? 'In-person enquiry note'
                            : `${preview.contactMethod === 'email' ? 'Email' : 'Phone'}: ${preview.contactDetail}`}
                        </dd>
                      </div>
                      {preview.note.trim() && (
                        <div className="flex flex-col gap-1 py-3.5">
                          <dt className="text-sm font-medium text-ink-subtle">Scheduling note</dt>
                          <dd className="text-sm text-ink">{preview.note.trim()}</dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-lilac-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-lilac-700"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          Summary copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy summary
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreview(null)}
                      className="inline-flex min-h-12 items-center justify-center rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-lilac-50"
                    >
                      Edit preferences
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-ink-subtle transition-colors hover:text-ink"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      Reset form
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-labelledby={formHeadingId}
                  className="space-y-6"
                >
                  <div>
                    <h3 id={formHeadingId} className="font-serif text-2xl font-medium text-ink">
                      Local appointment enquiry form
                    </h3>
                    <p className="mt-1 text-sm text-ink-subtle">
                      Required fields are marked with <span className="font-semibold text-lilac-700">*</span>.
                    </p>
                  </div>

                  {/* Service interest selector */}
                  <fieldset aria-labelledby={serviceLegendId}>
                    <legend id={serviceLegendId} className="text-sm font-semibold text-ink">
                      Service interest <span className="text-lilac-700" aria-hidden="true">*</span>
                    </legend>
                    <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                      {siteConfig.services.map((service) => {
                        const checked = form.serviceId === service.id;
                        return (
                          <label
                            key={service.id}
                            className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                              checked
                                ? 'border-lilac-600 bg-lilac-50 text-ink font-medium'
                                : 'border-line bg-surface text-ink-muted hover:border-lilac-200 hover:bg-lilac-50/40'
                            }`}
                          >
                            <input
                              type="radio"
                              name="serviceId"
                              value={service.id}
                              checked={checked}
                              onChange={() => updateField('serviceId', service.id)}
                              className="h-4 w-4 shrink-0 accent-[#6B5B95]"
                            />
                            <span className="leading-snug">{service.shortLabel}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Contact alias */}
                  <div>
                    <label htmlFor={aliasId} className="block text-sm font-semibold text-ink">
                      Name or contact alias <span className="text-lilac-700" aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={aliasRef}
                      id={aliasId}
                      name="contactAlias"
                      type="text"
                      required
                      maxLength={80}
                      placeholder="e.g., Meera K. or Parent of R."
                      autoComplete="name"
                      enterKeyHint="next"
                      value={form.contactAlias}
                      aria-invalid={touched.contactAlias && Boolean(errors.contactAlias)}
                      aria-describedby={touched.contactAlias && errors.contactAlias ? aliasErrId : undefined}
                      onChange={(e) => updateField('contactAlias', e.target.value)}
                      onBlur={() => handleBlur('contactAlias')}
                      className={`mt-1.5 block min-h-12 w-full rounded-xl border bg-surface px-4 py-2.5 text-base text-ink placeholder:text-ink-subtle/70 transition-colors ${
                        touched.contactAlias && errors.contactAlias
                          ? 'border-red-600 bg-red-50/30'
                          : 'border-[#8f85a1]/70 hover:border-lilac-600'
                      }`}
                    />
                    {touched.contactAlias && errors.contactAlias && (
                      <p id={aliasErrId} role="alert" className="mt-1.5 text-sm font-medium text-red-700">
                        {errors.contactAlias}
                      </p>
                    )}
                  </div>

                  {/* Preferred contact method */}
                  <fieldset aria-labelledby={methodLegendId}>
                    <legend id={methodLegendId} className="text-sm font-semibold text-ink">
                      Preferred contact method
                    </legend>
                    <div className="mt-2.5 flex flex-wrap gap-2.5">
                      {(
                        [
                          { id: 'email', label: 'Email placeholder' },
                          { id: 'phone', label: 'Phone callback placeholder' },
                          { id: 'in-person', label: 'In-person enquiry note' },
                        ] as { id: ContactMethod; label: string }[]
                      ).map((method) => {
                        const checked = form.contactMethod === method.id;
                        return (
                          <label
                            key={method.id}
                            className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
                              checked
                                ? 'border-teal-600 bg-teal-50 font-medium text-teal-900'
                                : 'border-line bg-surface text-ink-muted hover:border-teal-200'
                            }`}
                          >
                            <input
                              type="radio"
                              name="contactMethod"
                              value={method.id}
                              checked={checked}
                              onChange={() => updateField('contactMethod', method.id)}
                              className="h-4 w-4 accent-[#2D7A78]"
                            />
                            <span>{method.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Placeholder contact input (hidden if in-person) */}
                  {form.contactMethod !== 'in-person' && (
                    <div>
                      <label htmlFor={contactDetailId} className="block text-sm font-semibold text-ink">
                        {form.contactMethod === 'email'
                          ? 'Placeholder email address'
                          : 'Placeholder callback number'}{' '}
                        <span className="text-lilac-700" aria-hidden="true">*</span>
                      </label>
                      <input
                        ref={contactDetailRef}
                        id={contactDetailId}
                        name="contactDetail"
                        type={form.contactMethod === 'email' ? 'email' : 'tel'}
                        inputMode={form.contactMethod === 'email' ? 'email' : 'tel'}
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        required
                        placeholder={
                          form.contactMethod === 'email'
                            ? 'demo.visitor@example.com'
                            : '+91 00000 00000'
                        }
                        enterKeyHint="next"
                        value={form.contactDetail}
                        aria-invalid={touched.contactDetail && Boolean(errors.contactDetail)}
                        aria-describedby={
                          touched.contactDetail && errors.contactDetail ? contactDetailErrId : undefined
                        }
                        onChange={(e) => updateField('contactDetail', e.target.value)}
                        onBlur={() => handleBlur('contactDetail')}
                        className={`mt-1.5 block min-h-12 w-full rounded-xl border bg-surface px-4 py-2.5 text-base text-ink placeholder:text-ink-subtle/70 transition-colors ${
                          touched.contactDetail && errors.contactDetail
                            ? 'border-red-600 bg-red-50/30'
                            : 'border-[#8f85a1]/70 hover:border-lilac-600'
                        }`}
                      />
                      {touched.contactDetail && errors.contactDetail && (
                        <p
                          id={contactDetailErrId}
                          role="alert"
                          className="mt-1.5 text-sm font-medium text-red-700"
                        >
                          {errors.contactDetail}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Audience & Preferred Day */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor={audienceId} className="block text-sm font-semibold text-ink">
                        Who is this enquiry for?
                      </label>
                      <select
                        id={audienceId}
                        name="audienceType"
                        value={form.audienceType}
                        onChange={(e) =>
                          updateField(
                            'audienceType',
                            e.target.value as EnquiryFormState['audienceType'],
                          )
                        }
                        className="mt-1.5 block min-h-12 w-full rounded-xl border border-[#8f85a1]/70 bg-surface px-3.5 py-2.5 text-base text-ink hover:border-lilac-600"
                      >
                        {siteConfig.enquiry.audienceOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor={dayId} className="block text-sm font-semibold text-ink">
                        Preferred day / time band
                      </label>
                      <select
                        id={dayId}
                        name="preferredDay"
                        value={form.preferredDay}
                        onChange={(e) =>
                          updateField('preferredDay', e.target.value as PreferredDay)
                        }
                        className="mt-1.5 block min-h-12 w-full rounded-xl border border-[#8f85a1]/70 bg-surface px-3.5 py-2.5 text-base text-ink hover:border-lilac-600"
                      >
                        {siteConfig.enquiry.preferredDays.map((day) => (
                          <option key={day} value={day}>
                            {day}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Optional non-clinical scheduling note */}
                  <div>
                    <label htmlFor={noteId} className="block text-sm font-semibold text-ink">
                      Optional scheduling preference
                    </label>
                    <p id={noteHelpId} className="mt-1 text-xs text-ink-subtle">
                      e.g., quiet waiting area or preferred language for a callback. Do not include
                      medical details or ID numbers.
                    </p>
                    <textarea
                      ref={noteRef}
                      id={noteId}
                      name="note"
                      rows={3}
                      maxLength={260}
                      aria-describedby={touched.note && errors.note ? `${noteHelpId} ${noteErrId}` : noteHelpId}
                      aria-invalid={touched.note && Boolean(errors.note)}
                      placeholder="Optional non-clinical preference..."
                      value={form.note}
                      onChange={(e) => updateField('note', e.target.value)}
                      onBlur={() => handleBlur('note')}
                      className="mt-1.5 block w-full resize-y rounded-xl border border-[#8f85a1]/70 bg-surface px-4 py-3 text-base text-ink placeholder:text-ink-subtle/70 hover:border-lilac-600"
                    />
                    <div className="mt-1 flex justify-between gap-2 text-xs text-ink-subtle">
                      <span>{form.note.length} / 260 characters</span>
                      {touched.note && errors.note && (
                        <span id={noteErrId} role="alert" className="font-medium text-red-700">
                          {errors.note}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex min-h-12 items-center justify-center rounded-full bg-lilac-600 px-7 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-lilac-700"
                    >
                      Preview appointment enquiry
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-ink-subtle transition-colors hover:text-ink"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      Clear
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
