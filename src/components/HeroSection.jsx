import { ArrowRight, MessageCircle, ShieldCheck, MapPin, PhoneCall } from 'lucide-react';
import { BRAND_INFO } from '../data/siteData';

export default function HeroSection() {
  const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Gorkhali Waterproofing! I need help with waterproofing for my property.'
  )}`;

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden bg-brand-navy"
    >
      <div className="absolute inset-0">
        <img
          src="/images/hero-banner.png"
          alt="Gorkhali Waterproofing Service Banner"
          className="w-full h-full object-cover object-right opacity-35 sm:opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/92 to-brand-blue/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-brand-navy/50" />
      </div>

      <div className="absolute -bottom-1 inset-x-0 pointer-events-none">
        <svg
          viewBox="0 0 1440 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-12 sm:h-20 text-slate-50"
          preserveAspectRatio="none"
        >
          <path
            d="M0 40C240 90 480 0 720 35C960 70 1200 80 1440 20V90H0V40Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-sky-400/30 backdrop-blur-sm text-sky-200 text-xs sm:text-sm font-semibold tracking-wide">
              <ShieldCheck className="w-4 h-4 text-brand-sky shrink-0" />
              <span>{BRAND_INFO.tagline}</span>
              <span className="text-white/40">•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-brand-sky" />
                {BRAND_INFO.location}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              PROTECT YOUR HOME FROM{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-cyan-200">
                WATER DAMAGE
              </span>
            </h1>

            <div className="flex items-center gap-3">
              <span className="h-0.5 w-10 bg-brand-sky rounded-full" />
              <p className="font-serif text-lg sm:text-xl text-sky-100 tracking-wider font-semibold">
                {BRAND_INFO.name.toUpperCase()}
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              {BRAND_INFO.heroDescription}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-brand-sky hover:bg-sky-400 text-brand-navy font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-sky-500/25 transition-all hover:-translate-y-0.5"
              >
                Get Free Inspection
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-emerald-500/25 transition-all hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                Connect on WhatsApp
              </a>

              <a
                href="#works"
                className="inline-flex items-center gap-2 border border-white/25 hover:border-white/50 bg-white/5 hover:bg-white/10 text-white font-semibold px-5 py-3.5 rounded-xl transition-all"
              >
                View My Works
              </a>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300">
              <a
                href={`tel:${BRAND_INFO.phones[0]}`}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-brand-sky" />
                <span className="font-semibold text-white">{BRAND_INFO.phones[0]}</span>
              </a>
              <span className="text-white/30">|</span>
              <a
                href={`tel:${BRAND_INFO.phones[1]}`}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-brand-sky" />
                <span className="font-semibold text-white">{BRAND_INFO.phones[1]}</span>
              </a>
              <span className="text-white/30 hidden sm:inline">|</span>
              <span className="text-sky-200 font-medium">{BRAND_INFO.serviceArea}</span>
            </div>
          </div>

          <div className="lg:col-span-5 hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/20 bg-brand-navy/60 backdrop-blur-sm">
              <img
                src="/images/hero-banner.png"
                alt="Gorkhali Waterproofing Paint Roller Banner"
                className="w-full h-auto object-cover"
              />
              <div className="p-4 bg-gradient-to-r from-brand-navy to-brand-blue flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/gorkhali-logo.jpg"
                    alt="Gorkhali Emblem"
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-brand-sky"
                  />
                  <div>
                    <p className="text-white font-bold text-sm">{BRAND_INFO.owner}</p>
                    <p className="text-sky-200 text-xs">{BRAND_INFO.subTagline}</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-brand-sky/20 border border-brand-sky/40 text-sky-200 text-xs font-semibold">
                  Kathmandu
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
