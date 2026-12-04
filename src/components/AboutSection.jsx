import { CheckCircle2, Droplets, Shield, Wrench, Sparkles } from 'lucide-react';
import { BRAND_INFO, WHY_CHOOSE_US, SERVICES } from '../data/siteData';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Overview */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-brand-navy via-brand-blue to-brand-sky opacity-15 blur-xl" />
              <div className="relative bg-brand-cream rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200/80 text-center">
                <img
                  src="/images/gorkhali-logo.jpg"
                  alt="Gorkhali Waterproofing Emblem"
                  className="w-56 h-56 mx-auto rounded-full object-cover shadow-md ring-4 ring-brand-sky/30"
                />
                <div className="mt-6">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-navy tracking-wider">
                    {BRAND_INFO.shortName}
                  </h3>
                  <p className="text-sm font-semibold text-brand-blue tracking-widest uppercase mt-1.5">
                    {BRAND_INFO.subTagline}
                  </p>
                  <p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                    {BRAND_INFO.tagline}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-brand-blue bg-sky-100 px-3 py-1 rounded-full">
                <Droplets className="w-3.5 h-3.5" />
                About Us
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                Trusted Waterproofing Specialists in{' '}
                <span className="text-brand-blue">{BRAND_INFO.location}</span>
              </h2>
            </div>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Led by <strong className="text-brand-navy">{BRAND_INFO.owner}</strong>,{' '}
              <strong className="text-brand-navy">{BRAND_INFO.name}</strong> delivers reliable,
              long-term protection against water seepage, dampness, and structural leaks. Whether
              it&apos;s your rooftop, bathroom, basement, swimming pool, or water tank, we combine
              proven waterproofing chemicals, epoxy grouting, and skilled application so your home
              stays dry year after year.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-brand-sky/50 transition-all"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-bold text-brand-navy text-base">{item.title}</h3>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Services Subsection */}
        <div id="services" className="mt-24 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-brand-blue bg-sky-100 px-3 py-1 rounded-full">
              <Wrench className="w-3.5 h-3.5" />
              Services We Provide
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-brand-navy">
              Complete Leakproof Solutions
            </h2>
            <p className="mt-3 text-slate-600">
              From hairline crack sealing to full commercial roof membranes and epoxy grouting, we
              handle every stage of waterproofing.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, index) => (
              <div
                key={service.id}
                className="group bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-navy via-brand-blue to-brand-sky opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-11 h-11 rounded-xl bg-sky-50 text-brand-blue flex items-center justify-center mb-4 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                  {index % 2 === 0 ? (
                    <Shield className="w-5 h-5" />
                  ) : (
                    <Sparkles className="w-5 h-5" />
                  )}
                </div>
                <h3 className="text-lg font-bold text-brand-navy">{service.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
