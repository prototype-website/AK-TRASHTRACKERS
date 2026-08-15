import React from 'react';
import { Phone, CheckCircle2, ShieldCheck, Clock, Recycle } from 'lucide-react';
import QuoteForm from '../components/QuoteForm';

const guarantees = [
  {
    icon: ShieldCheck,
    title: 'Upfront, Guaranteed Price',
    desc: 'You approve the exact price on-site before we lift anything. Never hidden fees.'
  },
  {
    icon: Clock,
    title: 'Same-Day Availability',
    desc: 'Call in the morning, and get your room or garage cleared by afternoon.'
  },
  {
    icon: Recycle,
    title: 'Eco-Friendly Routing',
    desc: 'Donation partners and recyclers receive usable items before anything goes to landfill.'
  }
];

export default function Quote() {
  return (
    <div className="pt-28">
      {/* Header */}
      <section className="bg-black py-16 md:py-20 border-b border-white/10 px-4 sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-[11px] uppercase tracking-[0.32em] text-white/45 mb-3 font-mono">
            Free, no-obligation estimate
          </p>
          <h1 className="font-display text-4xl sm:text-6xl tracking-[0.06em] text-white leading-[0.95]">
            REQUEST YOUR HOUSTON JUNK REMOVAL QUOTE.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-white/65 max-w-2xl mx-auto leading-relaxed">
            Fill out the details below. We’ll call or text with a quick quote or set an on-site appointment.
          </p>
        </div>
      </section>

      {/* Main Quote Area */}
      <section className="bg-[#0b0b0b] py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-5xl grid lg:grid-cols-5 gap-12 items-start">
          {/* Left Form (3 cols) */}
          <div className="lg:col-span-3 border border-white/15 bg-black p-8 sm:p-10 shadow-2xl">
            <QuoteForm />
          </div>

          {/* Right Info (2 cols) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="border border-white/15 bg-[#141414] p-6 sm:p-8">
              <h3 className="font-display text-2xl tracking-[0.08em] text-white mb-4">
                NEED IT GONE RIGHT NOW?
              </h3>
              <p className="text-sm text-white/65 leading-relaxed mb-6">
                Skip the form and call our dispatcher directly. We can often give you an estimate in under 2 minutes.
              </p>
              <a
                href="tel:+13467098368"
                className="cta-fill inline-flex items-center justify-center gap-2 border border-white px-6 py-4 text-xs uppercase tracking-[0.22em] text-white w-full"
              >
                <Phone size={16} />
                <span>Call 346-709-8368</span>
              </a>
            </div>

            <div className="border border-white/10 p-6 sm:p-8 bg-black space-y-6">
              <h4 className="font-display text-lg uppercase tracking-wider text-white">
                THE AK PROMISE
              </h4>
              {guarantees.map((g) => {
                const Icon = g.icon;
                return (
                  <div key={g.title} className="flex items-start gap-3">
                    <Icon size={18} className="text-white mt-1 shrink-0" />
                    <div>
                      <div className="text-sm font-medium text-white">{g.title}</div>
                      <div className="text-xs text-white/50 mt-1 leading-relaxed">{g.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
