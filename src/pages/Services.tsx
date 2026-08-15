import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import CTABanner from '../components/CTABanner';
import { initialServices } from '../data/mockData';
import { Service } from '../types';

export default function Services() {
  const [services, setServices] = useState<Service[]>(initialServices);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/services')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length) {
          setServices(data);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="pt-28">
      {/* Header */}
      <section className="bg-black py-16 md:py-24 border-b border-white/10 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] uppercase tracking-[0.32em] text-white/45 mb-3 font-mono">
            Full-service hauling
          </p>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl tracking-[0.06em] text-white max-w-3xl leading-[0.95]">
            WHAT WE TAKE OFF YOUR HANDS.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-white/65 max-w-2xl leading-relaxed">
            From a single appliance on your curb to a 5,000 sq ft commercial teardown, we have the trucks, tools, and crew to get it done fast.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-[#0c0c0c] py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <article
              key={service.id}
              className="border border-white/10 bg-black flex flex-col justify-between group hover:border-white/40 transition"
            >
              <div>
                <div className="img-zoom h-60 relative">
                  <img
                    src={service.image}
                    alt={service.name}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80';
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-7">
                  <h2 className="font-display text-2xl tracking-[0.1em] text-white">
                    {service.name.toUpperCase()}
                  </h2>
                  <p className="mt-3 text-sm text-white/60 leading-relaxed">
                    {service.short_description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-white/10">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-3">
                      Common Items Hauled:
                    </div>
                    <ul className="space-y-1.5">
                      {service.items_accepted.slice(0, 3).map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-white/75">
                          <Check size={12} className="text-white/60 shrink-0" />
                          <span className="truncate">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-7 pt-0 flex items-center justify-between border-t border-white/10 mt-4">
                <Link
                  to={`/services/${service.slug}`}
                  className="text-[11px] uppercase tracking-[0.22em] text-white/80 group-hover:text-white inline-flex items-center gap-1.5 transition"
                >
                  <span>View Details</span>
                  <ArrowRight size={13} />
                </Link>
                <Link
                  to="/quote"
                  className="text-[11px] uppercase tracking-[0.2em] text-white font-mono hover:underline"
                >
                  Get Quote
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Pricing Transparency */}
      <section className="bg-black py-20 px-4 sm:px-6 border-t border-white/10">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-[11px] uppercase tracking-[0.32em] text-white/45 mb-3">
            How we price
          </p>
          <h2 className="font-display text-3xl sm:text-5xl tracking-[0.06em] text-white">
            VOLUME-BASED. NO SURPRISES.
          </h2>
          <p className="mt-6 text-white/65 leading-relaxed text-base max-w-2xl mx-auto">
            You pay for the space your items occupy in our truck. Before we lift a single box, we give you a firm, guaranteed price. If you agree, we haul it. If not, no hard feelings and zero charge.
          </p>
          <div className="mt-8">
            <Link
              to="/quote"
              className="cta-fill-dark inline-flex items-center justify-center bg-white text-black border border-white px-8 py-4 text-[12px] uppercase tracking-[0.22em] font-medium"
            >
              Request Free Estimate
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
