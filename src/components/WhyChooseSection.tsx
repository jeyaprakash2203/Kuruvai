import { WHY_CHOOSE_ITEMS } from '../data/agencyData';

export function WhyChooseSection() {
  return (
    <section id="why-choose-us" className="border-b border-slate-200 bg-white py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#C2410C]">
            Why Choose Us · Ethical, Lead-Focused Execution
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl text-balance">
            Why Choose Kuruvai Technology – SEO Experts in Guduvanchery
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Search engines reward real technical quality, relevant content, and consistent local
            authority—not shortcuts or unrealistic ranking guarantees. Here is how our team works
            with businesses across Guduvanchery and global markets.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <article
              key={item.id}
              className={`rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 ${
                idx === 6 ? 'md:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <p className="font-mono text-xs font-medium text-[#1E40AF] tabular-nums">
                {item.number}
              </p>
              <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#0F172A]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
