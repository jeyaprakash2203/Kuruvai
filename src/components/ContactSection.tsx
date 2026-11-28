import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/agencyData';

interface ContactSectionProps {
  selectedServiceTitle: string;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  businessName: string;
  message: string;
}

interface SubmissionReceipt {
  inquiryId: string;
  submittedAt: string;
  summary: {
    name: string;
    businessName: string;
    phone: string;
    email: string;
    service: string;
  };
}

export function ContactSection({ selectedServiceTitle }: ContactSectionProps) {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  const [form, setForm] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    businessName: '',
    message: '',
  });

  useEffect(() => {
    if (selectedServiceTitle) {
      setForm((prev) => {
        const isDefaultOrEmpty =
          !prev.message || prev.message.startsWith('Interested in ');
        return {
          ...prev,
          message: isDefaultOrEmpty
            ? `Interested in ${selectedServiceTitle} for my business.`
            : prev.message,
        };
      });
    }
  }, [selectedServiceTitle]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2500);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          businessName: form.businessName,
          service: selectedServiceTitle || 'Free SEO & Digital Marketing Consultation',
          message: form.message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data?.errors && typeof data.errors === 'object') {
          setFieldErrors(data.errors as Record<string, string>);
        }
        setServerError(
          typeof data?.error === 'string'
            ? data.error
            : 'Please check the form fields and try again.'
        );
        return;
      }

      setReceipt({
        inquiryId: data.inquiryId,
        submittedAt: data.submittedAt,
        summary: data.summary,
      });
    } catch {
      setServerError(
        'Could not reach the server right now. Please call or WhatsApp +91 8428180070 directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setReceipt(null);
    setServerError(null);
    setFieldErrors({});
    setForm({
      name: '',
      phone: '',
      email: '',
      businessName: '',
      message: '',
    });
  };

  const whatsappPrefillUrl = receipt
    ? `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(
        `Hello Kuruvai Technology, I submitted consultation inquiry ${receipt.inquiryId} for ${receipt.summary.businessName} (${receipt.summary.service}).`
      )}`
    : BUSINESS_INFO.whatsappUrl;

  return (
    <section id="contact" className="bg-[#F8FAFC] py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#C2410C]">
            Contact Kuruvai Technology · Guduvanchery, Tamil Nadu
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl text-balance">
            Contact Kuruvai Technology – Get Your Free SEO Consultation
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Call, message on WhatsApp, visit our Guduvancheri office, or send your project details
            below.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#1E40AF]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-500">Phone</p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-0.5 block font-mono text-base font-semibold text-[#0F172A] hover:text-[#1E40AF] tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                <MessageCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-slate-500">WhatsApp</p>
                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block font-mono text-base font-semibold text-[#0F172A] hover:text-[#15803D] tabular-nums"
                  >
                    {BUSINESS_INFO.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-500">Address</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#0F172A]">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1E40AF] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E3A8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>

                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#15803D] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-300 hover:text-[#0F172A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
                <span className="text-xs font-semibold text-[#0F172A]">
                  Google Maps · Guduvancheri, Tamil Nadu
                </span>
                <a
                  href={BUSINESS_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] hover:underline"
                >
                  <span>Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <iframe
                title="Kuruvai Technology location on Google Maps in Guduvancheri, Tamil Nadu"
                src={BUSINESS_INFO.mapsEmbedUrl}
                className="h-60 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              {receipt ? (
                <div className="py-4">
                  <p className="font-mono text-xs font-medium text-[#15803D] tabular-nums">
                    Recorded on Server · Reference {receipt.inquiryId}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                    Thank You — Your Consultation Inquiry Is Saved
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Your details have been submitted for{' '}
                    <strong className="font-semibold text-[#0F172A]">
                      {receipt.summary.businessName}
                    </strong>
                    . For immediate discussion, you can also open WhatsApp or call{' '}
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="font-semibold text-[#1E40AF] underline"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    .
                  </p>

                  <dl className="mt-6 grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Name</dt>
                      <dd className="mt-1 font-semibold text-[#0F172A]">{receipt.summary.name}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Phone</dt>
                      <dd className="mt-1 font-mono font-semibold text-[#0F172A] tabular-nums">
                        {receipt.summary.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Email</dt>
                      <dd className="mt-1 font-semibold text-[#0F172A]">{receipt.summary.email}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Selected Topic</dt>
                      <dd className="mt-1 font-semibold text-[#0F172A]">
                        {receipt.summary.service}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappPrefillUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#166534]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50 cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="border-b border-slate-200 pb-5">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                      Request Your Free SEO &amp; Digital Marketing Consultation
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {selectedServiceTitle
                        ? `Selected focus: ${selectedServiceTitle}.`
                        : 'Fill in your business details below to start your consultation.'}
                    </p>
                  </div>

                  {serverError ? (
                    <div
                      role="alert"
                      className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                    >
                      {serverError}
                    </div>
                  ) : null}

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none"
                      />
                      {fieldErrors.name ? (
                        <p className="mt-1 text-xs text-red-700">{fieldErrors.name}</p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700">
                        Phone *
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 84281 80070"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none"
                      />
                      {fieldErrors.phone ? (
                        <p className="mt-1 text-xs text-red-700">{fieldErrors.phone}</p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700">
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@yourbusiness.com"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none"
                      />
                      {fieldErrors.email ? (
                        <p className="mt-1 text-xs text-red-700">{fieldErrors.email}</p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-business"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Business Name *
                      </label>
                      <input
                        id="contact-business"
                        name="businessName"
                        type="text"
                        required
                        value={form.businessName}
                        onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                        placeholder="Your company or brand name"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none"
                      />
                      {fieldErrors.businessName ? (
                        <p className="mt-1 text-xs text-red-700">{fieldErrors.businessName}</p>
                      ) : null}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Share your website URL, target locations (e.g., Guduvanchery, Chennai, or international), and the services you are looking for."
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none"
                      />
                      {fieldErrors.message ? (
                        <p className="mt-1 text-xs text-red-700">{fieldErrors.message}</p>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
                    <p className="text-xs text-slate-500">
                      Direct support: {BUSINESS_INFO.phoneDisplay}
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#C2410C] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#9A3412] disabled:opacity-60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
                    >
                      {submitting ? 'Submitting Request...' : 'Submit Consultation Request'}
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
