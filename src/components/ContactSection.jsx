import { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle,
  Copy,
  Facebook,
} from 'lucide-react';
import { BRAND_INFO, SERVICES } from '../data/siteData';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  service: SERVICES[0].title,
  location: '',
  message: '',
};

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const buildEmailContent = () => {
    const subject = `Waterproofing Inquiry: ${form.service} - ${form.name}`;
    const body = [
      `Hello ${BRAND_INFO.owner} (${BRAND_INFO.name}),`,
      '',
      'I would like to request a waterproofing consultation / quote:',
      `• Name: ${form.name}`,
      `• Phone: ${form.phone}`,
      `• Email: ${form.email || 'Not provided'}`,
      `• Service Needed: ${form.service}`,
      `• Property Location: ${form.location || 'Kathmandu'}`,
      '',
      'Message / Problem Details:',
      form.message,
    ].join('\n');
    return { subject, body };
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    const { subject, body } = buildEmailContent();
    const mailtoUrl = `mailto:${BRAND_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    setStatus('sent');
  };

  const handleCopyDetails = async () => {
    const { subject, body } = buildEmailContent();
    try {
      await navigator.clipboard.writeText(`To: ${BRAND_INFO.email}\nSubject: ${subject}\n\n${body}`);
      setStatus('copied');
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('sent');
    }
  };

  const whatsappDirectUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    form.name
      ? `Hello ${BRAND_INFO.owner}, my name is ${form.name}. I need help with ${form.service}${
          form.location ? ` at ${form.location}` : ''
        }. ${form.message}`
      : `Hello ${BRAND_INFO.owner}, I would like to inquire about waterproofing services.`
  )}`;

  return (
    <section id="contact" className="py-20 bg-slate-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-brand-blue bg-sky-100 px-3 py-1 rounded-full">
            Contact Us
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
            Say Goodbye to Leakage Problems
          </h2>
          <p className="mt-3 text-slate-600">
            Reach out via email form, call directly, or connect instantly on WhatsApp for a free
            site inspection in Kathmandu.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Contact & WhatsApp Connect */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-gradient-to-br from-brand-navy via-brand-navy to-brand-blue text-white rounded-3xl p-7 shadow-xl relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-brand-sky/15 blur-2xl pointer-events-none" />
              <div className="flex items-center gap-3.5 pb-6 border-b border-white/15">
                <img
                  src="/images/gorkhali-logo.jpg"
                  alt="Gorkhali Logo"
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-brand-sky"
                />
                <div>
                  <h3 className="text-xl font-bold">{BRAND_INFO.owner}</h3>
                  <p className="text-sky-200 text-sm font-medium">{BRAND_INFO.name}</p>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-brand-sky" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-sky-200 font-semibold">
                      Phone / Mobile (Main &amp; WhatsApp)
                    </p>
                    <div className="mt-0.5 flex flex-wrap gap-x-3 gap-y-1 font-semibold">
                      {BRAND_INFO.phones.map((phone, index) => (
                        <a
                          key={phone}
                          href={`tel:${phone}`}
                          className="hover:text-brand-sky transition-colors"
                        >
                          {phone}
                          {index === 0 ? ' (Main)' : ''}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-brand-sky" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-sky-200 font-semibold">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${BRAND_INFO.email}`}
                      className="mt-0.5 block font-semibold hover:text-brand-sky transition-colors break-all"
                    >
                      {BRAND_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-brand-sky" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-sky-200 font-semibold">
                      Location
                    </p>
                    <p className="mt-0.5 font-semibold">{BRAND_INFO.location}</p>
                    <p className="text-xs text-slate-300">{BRAND_INFO.serviceArea}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Facebook className="w-5 h-5 text-brand-sky" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-sky-200 font-semibold">
                      Facebook Page
                    </p>
                    <a
                      href={BRAND_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block font-semibold text-sky-200 hover:text-white underline underline-offset-4"
                    >
                      Visit Gorkhali Waterproofing on Facebook
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 px-5 rounded-xl shadow-lg shadow-emerald-950/30 transition-all hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp ({BRAND_INFO.phones[0]})
                </a>
                <p className="text-center text-xs text-slate-300 mt-2.5">
                  Redirects directly to WhatsApp for fast photo sharing &amp; estimates
                </p>
              </div>
            </div>
          </div>

          {/* Right: Frontend Email Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-lg">
            <h3 className="text-2xl font-bold text-brand-navy">Send an Email Inquiry</h3>
            <p className="text-sm text-slate-600 mt-1">
              Fill out your details below. Submitting opens your email app pre-addressed to{' '}
              <span className="font-semibold text-brand-blue">{BRAND_INFO.email}</span>.
            </p>

            <form onSubmit={handleEmailSubmit} className="mt-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Ram Shrestha"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-brand-blue focus:ring-2 focus:ring-brand-sky/30 outline-none transition-all text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="e.g. 9761679929"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-brand-blue focus:ring-2 focus:ring-brand-sky/30 outline-none transition-all text-sm"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1">
                    Your Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-brand-blue focus:ring-2 focus:ring-brand-sky/30 outline-none transition-all text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="location"
                    className="block text-sm font-semibold text-slate-700 mb-1"
                  >
                    Property Location
                  </label>
                  <input
                    id="location"
                    name="location"
                    type="text"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="e.g. Kirtipur, Lalitpur, Baneshwor"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-brand-blue focus:ring-2 focus:ring-brand-sky/30 outline-none transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-slate-700 mb-1">
                  Service Needed
                </label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-brand-blue focus:ring-2 focus:ring-brand-sky/30 outline-none transition-all text-sm bg-white"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Other Waterproofing Work">Other Waterproofing Work</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-1">
                  Leakage Details / Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Describe the leakage area (rooftop, bathroom, water tank, etc.) and approximate area..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-brand-blue focus:ring-2 focus:ring-brand-sky/30 outline-none transition-all text-sm resize-y"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-brand-blue hover:bg-brand-navy text-white font-bold px-6 py-3 rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send via Email
                </button>

                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-5 py-3 rounded-xl shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send via WhatsApp
                </a>

                <button
                  type="button"
                  onClick={handleCopyDetails}
                  className="inline-flex items-center justify-center gap-1.5 border border-slate-300 hover:bg-slate-100 text-slate-700 font-semibold px-4 py-3 rounded-xl text-sm transition-colors cursor-pointer"
                >
                  <Copy className="w-4 h-4" />
                  Copy Text
                </button>
              </div>

              {status === 'sent' && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-brand-navy text-sm">
                  <CheckCircle className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                  <div>
                    Your email client should open with your inquiry ready to send to{' '}
                    <strong>{BRAND_INFO.email}</strong>. If it didn&apos;t open, click{' '}
                    <strong>Send via WhatsApp</strong> or <strong>Copy Text</strong>.
                  </div>
                </div>
              )}

              {status === 'copied' && (
                <div className="flex items-center gap-2 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  Inquiry copied to clipboard! You can paste it into any email or chat.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
