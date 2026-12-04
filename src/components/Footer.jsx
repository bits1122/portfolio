import { BRAND_INFO } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/images/gorkhali-logo.jpg"
                alt="Gorkhali Logo"
                className="w-11 h-11 rounded-full object-cover ring-2 ring-brand-sky/60"
              />
              <div>
                <h3 className="font-serif text-lg font-bold text-white tracking-wider">
                  {BRAND_INFO.shortName}
                </h3>
                <p className="text-xs text-sky-300 tracking-widest uppercase font-semibold">
                  Waterproofing Service
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed">
              {BRAND_INFO.tagline} — Professional waterproofing solutions in {BRAND_INFO.location}.
              Protecting homes and commercial buildings from water seepage with quality materials
              and expert craftsmanship.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-brand-sky transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-brand-sky transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-brand-sky transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#works" className="hover:text-brand-sky transition-colors">
                  My Works
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-brand-sky transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-3">
              Contact
            </h4>
            <ul className="space-y-2 text-sm">
              <li>{BRAND_INFO.owner}</li>
              <li>
                <a href={`tel:${BRAND_INFO.phones[0]}`} className="hover:text-brand-sky">
                  {BRAND_INFO.phones[0]}
                </a>{' '}
                /{' '}
                <a href={`tel:${BRAND_INFO.phones[1]}`} className="hover:text-brand-sky">
                  {BRAND_INFO.phones[1]}
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND_INFO.email}`} className="hover:text-brand-sky break-all">
                  {BRAND_INFO.email}
                </a>
              </li>
              <li>{BRAND_INFO.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {BRAND_INFO.name}. All rights reserved.
          </p>
          <p className="tracking-wider uppercase text-sky-300/80 font-semibold">
            {BRAND_INFO.subTagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
