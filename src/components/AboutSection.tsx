import { BUSINESS_INFO } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-slate-200 bg-white py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              <ResilientImage
                src="/src/assets/images/seo_strategy_workspace_1795861226513.jpg"
                alt="Website SEO analytics and keyword planning workspace at Kuruvai Technology in Guduvanchery"
                className="aspect-[4/3] w-full object-cover"
                fallbackTitle="Kuruvai Technology"
                fallbackSubtitle="Digital Marketing Company in Guduvanchery"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#C2410C]">
              About Us · {BUSINESS_INFO.tagline}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl text-balance">
              About Kuruvai Technology – Digital Marketing Company in Guduvanchery
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                Kuruvai Technology is a results-oriented{' '}
                <strong className="font-semibold text-[#0F172A]">
                  SEO Company in Guduvanchery
                </strong>{' '}
                focused on helping businesses turn online search and social discovery into
                consistent customer inquiries. Based in Nandivaram-Guduvancheri, Tamil Nadu, we
                work closely with local shops, clinics, educational institutions, real estate firms,
                startups, and established enterprises seeking practical digital growth.
              </p>

              <p>
                Our approach combines technical website discipline with clear audience messaging.
                Instead of chasing empty vanity impressions, we align Local SEO, International SEO,
                Google Business Profile Optimization, Google Ads, Meta Ads, and Website Performance
                Optimization around how real customers evaluate services and make purchasing
                decisions.
              </p>

              <p>
                Whether your goal is attracting walk-in customers and phone calls across Guduvanchery
                and South Chennai or reaching B2B and e-commerce buyers overseas, we provide structured
                execution, clean reporting, and accessible support via{' '}
                <a
                  href="#services"
                  className="font-semibold text-[#1E40AF] underline decoration-[#1E40AF]/40 underline-offset-4 hover:decoration-[#1E40AF]"
                >
                  our digital marketing services
                </a>{' '}
                and{' '}
                <a
                  href="#contact"
                  className="font-semibold text-[#1E40AF] underline decoration-[#1E40AF]/40 underline-offset-4 hover:decoration-[#1E40AF]"
                >
                  free SEO consultations
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
