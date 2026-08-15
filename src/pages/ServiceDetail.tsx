import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, HelpCircle, Phone } from 'lucide-react';
import QuoteForm from '../components/QuoteForm';
import CTABanner from '../components/CTABanner';
import { initialServices } from '../data/mockData';
import { Service } from '../types';

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Find matching service from initialServices immediately
    const found = initialServices.find((s) => s.slug === slug);
    if (found) setService(found);

    fetch(`/api/services/${slug}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && !data.error) setService(data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [slug]);

  if (!service && !loading) {
    return (
      <div className="pt-36 pb-20 text-center px-4">
        <h1 className="font-display text-4xl text-white">SERVICE NOT FOUND</h1>
        <p className="mt-4 text-white/60">We could not find the service you were looking for.</p>
        <Link
          to="/services"
          className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-white border-b border-white pb-1"
        >
          <ArrowLeft size={14} /> Back to all services
        </Link>
      </div>
    );
  }

  if (!service) return null;

  return (
    <div className="pt-28">
      {/* Top Breadcrumb */}
      <div className="bg-black py-4 border-b border-white/10 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/60 hover:text-white transition"
          >
            <ArrowLeft size={14} />
            <span>Back to all services</span>
          </Link>
        </div>
      </div>

      {/* Main Content & Quote Form */}
      <section className="bg-[#0b0b0b] py-16 md:py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-3 gap-12 items-start">
          {/* Left 2 Cols: Details */}
          <div className="lg:col-span-2 space-y-12">
            <div className="border border-white/10 overflow-hidden bg-black">
              <img
                src={service.image}
                alt={service.name}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80';
                }}
                className="w-full h-[360px] sm:h-[440px] object-cover"
              />
              <div className="p-8 sm:p-10">
                <p className="text-[11px] uppercase tracking-[0.32em] text-white/45 mb-2 font-mono">
                  Houston Junk Removal Service
                </p>
                <h1 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-[0.06em] text-white">
                  {service.name.toUpperCase()}
                </h1>
                <p className="mt-6 text-base sm:text-lg text-white/75 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>

            {/* Items accepted */}
            <div className="border border-white/10 p-8 sm:p-10 bg-black">
              <h2 className="font-display text-2xl tracking-[0.1em] text-white mb-6">
                COMMON ITEMS WE HAUL
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {service.items_accepted.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-white/80">
                    <CheckCircle size={16} className="text-white mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            {service.faqs && service.faqs.length > 0 && (
              <div className="border border-white/10 p-8 sm:p-10 bg-black">
                <div className="flex items-center gap-2 mb-6 text-white">
                  <HelpCircle size={20} />
                  <h2 className="font-display text-2xl tracking-[0.1em]">
                    FREQUENTLY ASKED QUESTIONS
                  </h2>
                </div>
                <div className="space-y-6 divide-y divide-white/10">
                  {service.faqs.map((faq, idx) => (
                    <div key={idx} className={idx === 0 ? '' : 'pt-6'}>
                      <h3 className="font-display text-lg tracking-wide text-white">
                        {faq.q}
                      </h3>
                      <p className="mt-2 text-sm text-white/60 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Col: Quote Sidebar */}
          <div className="sticky top-28 space-y-6">
            <div className="border border-white/15 bg-[#121212] p-6 sm:p-8 shadow-2xl">
              <h3 className="font-display text-2xl tracking-[0.1em] text-white">
                BOOK THIS SERVICE
              </h3>
              <p className="text-xs text-white/55 mt-1 mb-6">
                Tell us about your {service.name.toLowerCase()} project. We’ll confirm your slot fast.
              </p>
              <QuoteForm presetService={service.name} compact={true} />
            </div>

            <div className="border border-white/10 p-6 bg-black text-center">
              <p className="text-xs uppercase tracking-widest text-white/50 mb-2">
                Need immediate same-day hauling?
              </p>
              <a
                href="tel:+13467098368"
                className="cta-fill inline-flex items-center justify-center gap-2 border border-white px-5 py-3 text-xs uppercase tracking-[0.2em] text-white w-full"
              >
                <Phone size={14} /> Call 346-709-8368
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
