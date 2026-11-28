import { PROCESS_STEPS } from '../data/agencyData';

export function ProcessSection() {
  return (
    <section id="process" className="border-b border-slate-200 bg-[#F8FAFC] py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#C2410C]">
            Our Process · Structured Search &amp; Marketing Workflow
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl text-balance">
            Four-Step SEO &amp; Digital Marketing Process
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Every engagement follows a clear, repeatable workflow from initial technical discovery
            to ongoing conversion measurement.
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <li
              key={item.step}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
            >
              <div>
                <p className="font-mono text-2xl font-semibold text-[#1E40AF] tabular-nums">
                  {item.step}
                </p>
                <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-[#0F172A]">
                  {item.step} – {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
              <div className="mt-5 h-0.5 w-10 bg-[#EA580C]" aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
