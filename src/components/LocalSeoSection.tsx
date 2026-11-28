import { useState } from 'react';
import { ChevronDown, MapPin } from 'lucide-react';
import { FAQ_ITEMS, TARGET_LOCATIONS } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

export function LocalSeoSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="location" className="border-b border-slate-200 bg-white py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#C2410C]">
              Local SEO Focus · Chengalpattu District &amp; South Chennai Corridor
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl text-balance">
              Your Trusted SEO Company in Guduvanchery, Tamil Nadu
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                Rapid commercial and residential growth along GST Road (NH32) has made local search
                visibility essential for businesses serving customers in{' '}
                <strong className="font-semibold text-[#0F172A]">Guduvanchery</strong>,{' '}
                <strong className="font-semibold text-[#0F172A]">Nandivaram</strong>, and neighboring
                towns. When prospects search on Google or Google Maps for clinics, coaching centers,
                builders, showrooms, or B2B suppliers, accurate{' '}
                <a
                  href="#services"
                  className="font-semibold text-[#1E40AF] underline decoration-[#1E40AF]/40 underline-offset-4 hover:decoration-[#1E40AF]"
                >
                  Local SEO in Guduvanchery
                </a>{' '}
                helps your business appear clearly with verified directions and click-to-call details.
              </p>

              <p>
                Kuruvai Technology builds location-specific search strategies tailored to communities
                from <strong className="font-semibold text-[#0F172A]">Urapakkam</strong>,{' '}
                <strong className="font-semibold text-[#0F172A]">Potheri</strong>, and{' '}
                <strong className="font-semibold text-[#0F172A]">Vandalur</strong> down through{' '}
                <strong className="font-semibold text-[#0F172A]">Maraimalai Nagar</strong>,{' '}
                <strong className="font-semibold text-[#0F172A]">Singaperumal Koil</strong>, and{' '}
                <strong className="font-semibold text-[#0F172A]">Chengalpattu</strong>, as well as{' '}
                <strong className="font-semibold text-[#0F172A]">Tambaram</strong> and{' '}
                <strong className="font-semibold text-[#0F172A]">Chennai South</strong>. Pair local
                search optimization with{' '}
                <a
                  href="#contact"
                  className="font-semibold text-[#1E40AF] underline decoration-[#1E40AF]/40 underline-offset-4 hover:decoration-[#1E40AF]"
                >
                  our Guduvanchery consultation team
                </a>{' '}
                to expand both neighborhood footfall and global digital reach.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              <ResilientImage
                src="/src/assets/images/paid_media_creative_1795861226593.jpg"
                alt="Digital marketing and Local SEO campaign planning for Guduvanchery, Tambaram, Maraimalai Nagar, and Chennai South businesses"
                className="aspect-[4/3] w-full object-cover"
                fallbackTitle="Local SEO in Guduvanchery"
                fallbackSubtitle="Guduvanchery · Tambaram · Chengalpattu · Chennai South"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {TARGET_LOCATIONS.map((loc) => (
            <div
              key={loc.name}
              className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-colors duration-150 hover:border-[#1E40AF]/40"
            >
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#EA580C]" aria-hidden="true" />
                <h3 className="font-display text-sm font-bold text-[#0F172A]">{loc.name}</h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{loc.note}</p>
            </div>
          ))}
        </div>

        <div id="faq" className="mt-16 border-t border-slate-200 pt-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#C2410C]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl text-balance">
              Questions About SEO Services in Guduvanchery
            </h2>
          </div>

          <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left font-display text-base font-bold text-[#0F172A] hover:text-[#1E40AF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#1E40AF]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen ? (
                    <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
