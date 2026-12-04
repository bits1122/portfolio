import { MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/siteData';

export default function WhatsAppFloat() {
  const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Gorkhali Waterproofing! I would like to inquire about waterproofing services.'
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Connect on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-4 py-3.5 rounded-full shadow-xl shadow-emerald-600/30 transition-all hover:scale-105"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="hidden sm:inline text-sm pr-1">WhatsApp Us</span>
    </a>
  );
}
