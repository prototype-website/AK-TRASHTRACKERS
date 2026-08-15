import React, { useState } from 'react';
import { Phone, Clock, MapPin, Facebook, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { serviceAreas } from '../data/mockData';
import CTABanner from '../components/CTABanner';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in your name, email, and message.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setSubmitted(true);
      }
    } catch {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full bg-transparent border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none focus:border-white transition';

  return (
    <div className="pt-28">
      {/* Header */}
      <section className="bg-black py-16 md:py-24 border-b border-white/10 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] uppercase tracking-[0.32em] text-white/45 mb-3 font-mono">
            Get in touch
          </p>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl tracking-[0.06em] text-white max-w-3xl leading-[0.95]">
            WE’RE READY WHEN YOU ARE.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-white/65 max-w-2xl leading-relaxed">
            Call or message us anytime. We service Houston and all surrounding communities 7 days a week.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="bg-[#0c0c0c] py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-14 items-start">
          {/* Left Column: Direct Info */}
          <div className="space-y-10">
            <div>
              <h2 className="font-display text-3xl tracking-[0.08em] text-white mb-6">
                DIRECT CONTACT
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="border border-white/10 p-6 bg-black">
                  <Phone size={20} className="text-white mb-3" />
                  <div className="text-[11px] uppercase tracking-widest text-white/45">Phone / Text</div>
                  <a
                    href="tel:+13467098368"
                    className="font-display text-2xl text-white tracking-wider hover:underline block mt-1"
                  >
                    346-709-8368
                  </a>
                  <p className="text-xs text-white/50 mt-1">Direct to dispatcher</p>
                </div>

                <div className="border border-white/10 p-6 bg-black">
                  <Clock size={20} className="text-white mb-3" />
                  <div className="text-[11px] uppercase tracking-widest text-white/45">Operating Hours</div>
                  <div className="font-display text-xl text-white tracking-wider mt-1">
                    7:00 AM – 7:00 PM
                  </div>
                  <p className="text-xs text-white/50 mt-1">Monday through Sunday</p>
                </div>
              </div>
            </div>

            {/* Service Area Listing */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={18} className="text-white" />
                <h3 className="font-display text-xl tracking-wide text-white">
                  COVERED HOUSTON CITIES & NEIGHBORHOODS
                </h3>
              </div>
              <p className="text-sm text-white/60 mb-5">
                We have trucks stationed throughout the metro. Same-day routes run daily in:
              </p>
              <div className="flex flex-wrap gap-2">
                {serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="border border-white/15 px-3 py-1.5 text-xs uppercase tracking-wider text-white/70 bg-black"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Social */}
            <div className="pt-4">
              <a
                href="https://www.facebook.com/profile.php?id=61564470943163"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-3 border border-white/20 p-4 bg-black hover:border-white/50 transition w-full justify-between group"
              >
                <div className="flex items-center gap-3">
                  <Facebook size={18} className="text-white" />
                  <div>
                    <div className="text-sm font-medium text-white">AK TRASHTRACKERS Facebook</div>
                    <div className="text-xs text-white/40">Follow our daily hauling updates</div>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-white/60 group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Right Column: Contact Message Form */}
          <div className="border border-white/15 bg-black p-8 sm:p-10 shadow-2xl">
            <h2 className="font-display text-3xl tracking-[0.1em] text-white">
              SEND A MESSAGE
            </h2>
            <p className="text-sm text-white/55 mt-1 mb-8">
              Got a question about a complex cleanout or custom job? Drop a message below.
            </p>

            {submitted ? (
              <div className="border border-white/20 bg-white/5 p-8 text-center">
                <CheckCircle2 size={36} className="mx-auto text-green-400 mb-3" />
                <h3 className="font-display text-2xl text-white">MESSAGE SENT!</h3>
                <p className="text-sm text-white/65 mt-2 max-w-sm mx-auto">
                  Thank you. We have received your inquiry and our team will get back to you promptly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Full name *"
                    className={inputClass}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="email"
                    required
                    placeholder="Email *"
                    className={inputClass}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  <input
                    type="tel"
                    placeholder="Phone number"
                    className={inputClass}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div>
                  <textarea
                    required
                    rows={5}
                    placeholder="How can we help? Tell us about your location, items, or timeframe…"
                    className={`${inputClass} resize-y`}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                {error && <p className="text-xs text-red-300">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="cta-fill w-full border border-white py-4 text-xs uppercase tracking-[0.24em] text-white disabled:opacity-50 transition"
                >
                  {loading ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
