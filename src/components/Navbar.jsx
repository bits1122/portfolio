import { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'My Works', href: '#works' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Milan ji, I would like to inquire about waterproofing services from Gorkhali Waterproofing.'
  )}`;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200/80 py-2.5'
          : 'bg-brand-navy/90 backdrop-blur-md border-b border-white/10 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-3 group">
          <img
            src="/images/gorkhali-logo.jpg"
            alt="Gorkhali Waterproofing Logo"
            className="w-11 h-11 rounded-full object-cover ring-2 ring-brand-sky/70 shadow-sm group-hover:scale-105 transition-transform"
          />
          <div>
            <span
              className={`block font-serif text-lg sm:text-xl font-bold tracking-wider leading-none ${
                scrolled ? 'text-brand-navy' : 'text-white'
              }`}
            >
              {BRAND_INFO.shortName}
            </span>
            <span
              className={`block text-[11px] font-semibold tracking-widest uppercase mt-0.5 ${
                scrolled ? 'text-brand-blue' : 'text-sky-300'
              }`}
            >
              Waterproofing Service
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition-colors ${
                scrolled
                  ? 'text-slate-700 hover:text-brand-blue'
                  : 'text-slate-100 hover:text-sky-300'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={`tel:${BRAND_INFO.phones[0]}`}
            className={`inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-2 rounded-lg transition-colors ${
              scrolled
                ? 'text-brand-navy hover:bg-slate-100'
                : 'text-white hover:bg-white/10'
            }`}
          >
            <Phone className="w-4 h-4 text-brand-sky" />
            {BRAND_INFO.phones[0]}
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm hover:shadow transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className={`md:hidden p-2 rounded-lg ${
            scrolled ? 'text-brand-navy hover:bg-slate-100' : 'text-white hover:bg-white/10'
          }`}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 shadow-lg px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-slate-800 font-semibold hover:bg-sky-50 hover:text-brand-blue transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <a
              href={`tel:${BRAND_INFO.phones[0]}`}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 text-brand-navy font-semibold"
            >
              <Phone className="w-4 h-4 text-brand-blue" />
              Call {BRAND_INFO.phones[0]}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500 text-white font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              Connect on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
