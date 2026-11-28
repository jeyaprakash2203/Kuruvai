import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/agencyData';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#home" aria-label="Kuruvai Technology – Home" className="inline-block">
              <img
                src={BUSINESS_INFO.logoUrl}
                alt="Kuruvai Technology – SEO & Digital Marketing Company in Guduvanchery"
                className="h-11 w-auto object-contain"
              />
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              {BUSINESS_INFO.tagline} SEO &amp; Digital Marketing Company in Guduvanchery, Tamil
              Nadu, India.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-[#0F172A]">Quick Links</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <a href="#home" className="hover:text-[#1E40AF]">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#1E40AF]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#1E40AF]">
                  Services
                </a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-[#1E40AF]">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#1E40AF]">
                  Our Process
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#1E40AF]">
                  Location &amp; FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#1E40AF]">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-[#0F172A]">Contact &amp; Office</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {BUSINESS_INFO.address}
            </p>
            <div className="mt-3 space-y-1.5 text-sm">
              <p>
                <span className="text-slate-500">Phone: </span>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-mono font-semibold text-[#0F172A] hover:text-[#1E40AF] tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="text-slate-500">WhatsApp: </span>
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-semibold text-[#15803D] hover:underline tabular-nums"
                >
                  {BUSINESS_INFO.whatsappDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Kuruvai Technology. All rights reserved.</p>
          <p>SEO Company in Guduvanchery · Tamil Nadu, India</p>
        </div>
      </div>

      <a
        href={BUSINESS_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Kuruvai Technology"
        className="fixed right-5 bottom-5 z-30 inline-flex h-11 items-center gap-2 rounded-lg bg-[#15803D] px-4 text-xs font-semibold text-white shadow-md transition-transform duration-150 hover:scale-[1.02] hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </footer>
  );
}
