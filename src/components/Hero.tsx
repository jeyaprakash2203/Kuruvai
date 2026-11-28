import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onConsultationClick: () => void;
}

export function Hero({ onConsultationClick }: HeroProps) {
  return (
    <section id="home" className="border-b border-slate-200 bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1200px] px-6 pt-12 pb-14 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#C2410C]">
                <span>{BUSINESS_INFO.tagline}</span>
                <span aria-hidden="true" className="mx-2 text-slate-300">
                  ·
                </span>
                <span className="text-[#1E40AF]">{BUSINESS_INFO.mainLocation}</span>
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.125rem,3.8vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-[#0F172A] text-balance">
                SEO Company in Guduvanchery – Digital Marketing Services That Grow Your Business
              </h1>

              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-slate-700">
                Kuruvai Technology is a dedicated{' '}
                <strong className="font-semibold text-[#0F172A]">
                  SEO Company in Guduvanchery
                </strong>{' '}
                helping local Tamil Nadu businesses and international brands strengthen Google
                rankings, increase qualified website traffic, generate steady leads, and expand
                online visibility through search optimization, paid advertising, and conversion-ready
                websites.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onConsultationClick}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1E40AF] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E3A8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] cursor-pointer"
                >
                  <span>Get Free SEO Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#15803D] bg-white px-5 py-3 text-sm font-semibold text-[#15803D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F0FDF4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200 pt-5 text-xs text-slate-600">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A] hover:text-[#1E40AF]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C2410C]" aria-hidden="true" />
                <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>{BUSINESS_INFO.shortAddress}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-slate-200 bg-white">
              <ResilientImage
                src="/src/assets/images/hero_kuruvai_studio_1795861225316.jpg"
                alt="Kuruvai Technology – SEO Company in Guduvanchery team collaborating on search optimization and digital marketing strategy"
                className="h-full w-full object-cover lg:h-full"
                fallbackTitle="Kuruvai Technology"
                fallbackSubtitle="SEO & Digital Marketing Company in Guduvanchery"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-white px-6 py-5">
            <p className="font-display text-base font-bold text-[#0F172A]">Local &amp; Global SEO</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Search strategies built for Guduvanchery, Tamil Nadu, and international markets.
            </p>
          </div>
          <div className="bg-white px-6 py-5">
            <p className="font-display text-base font-bold text-[#0F172A]">Google &amp; Meta Ads</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Lead-oriented search, Facebook, and Instagram advertising campaigns.
            </p>
          </div>
          <div className="bg-white px-6 py-5">
            <p className="font-display text-base font-bold text-[#0F172A]">Website &amp; Speed</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Technical on-page SEO, clean HTML structure, and Core Web Vitals tuning.
            </p>
          </div>
          <div className="bg-white px-6 py-5">
            <p className="font-display text-base font-bold text-[#0F172A]">Transparent Reporting</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Clear communication with zero fabricated ranking promises.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
