import { useState } from 'react';
import {
  ArrowRight,
  Check,
  FileText,
  Gauge,
  Globe,
  MapPin,
  Megaphone,
  SearchCheck,
  Share2,
  Store,
  Target,
  TrendingUp,
} from 'lucide-react';
import { SERVICES, type ServiceCategory, type ServiceItem } from '../data/agencyData';

interface ServicesBentoProps {
  onContactService: (serviceTitle: string) => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All 10 Services' },
  { id: 'seo', label: 'SEO & GBP' },
  { id: 'ads', label: 'Google & Meta Ads' },
  { id: 'social-content', label: 'Social & Content' },
  { id: 'web-leads', label: 'Speed & Leads' },
];

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const iconClass = 'h-5 w-5 text-[#1E40AF]';
  switch (name) {
    case 'MapPin':
      return <MapPin className={iconClass} aria-hidden="true" />;
    case 'Globe':
      return <Globe className={iconClass} aria-hidden="true" />;
    case 'Store':
      return <Store className={iconClass} aria-hidden="true" />;
    case 'Target':
      return <Target className={iconClass} aria-hidden="true" />;
    case 'Megaphone':
      return <Megaphone className={iconClass} aria-hidden="true" />;
    case 'Share2':
      return <Share2 className={iconClass} aria-hidden="true" />;
    case 'SearchCheck':
      return <SearchCheck className={iconClass} aria-hidden="true" />;
    case 'FileText':
      return <FileText className={iconClass} aria-hidden="true" />;
    case 'Gauge':
      return <Gauge className={iconClass} aria-hidden="true" />;
    case 'TrendingUp':
      return <TrendingUp className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesBento({ onContactService }: ServicesBentoProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');

  const visibleServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeFilter);

  return (
    <section id="services" className="border-b border-slate-200 bg-[#F8FAFC] py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#C2410C]">
              Digital Marketing Services in Guduvanchery · Full-Funnel Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl text-balance">
              SEO Services in Guduvanchery &amp; Performance Marketing Solutions
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Explore our ten specialized services engineered to strengthen search rankings, speed
              up websites, and turn regional and global visitors into qualified leads.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter services by discipline"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
                    isActive
                      ? 'bg-[#1E40AF] text-white'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7 transition-colors duration-150 hover:border-[#1E40AF]/40"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC]">
                      <ServiceIcon name={service.iconName} />
                    </div>
                    <div>
                      <p className="font-mono text-xs font-medium text-[#C2410C] tabular-nums">
                        Service {service.number}
                      </p>
                      <h3 className="mt-0.5 font-display text-xl font-bold tracking-tight text-[#0F172A]">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-xs font-semibold text-[#0F172A]">Key Benefits</p>
                  <ul className="mt-2.5 space-y-2">
                    {service.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]"
                          aria-hidden="true"
                        />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs text-slate-500">Tailored scope &amp; transparent reporting</span>
                <button
                  type="button"
                  onClick={() => onContactService(service.title)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E3A8A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
