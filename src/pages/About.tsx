import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Sparkles, HeartHandshake, Zap, CheckCircle2 } from 'lucide-react';
import CTABanner from '../components/CTABanner';

const values = [
  {
    icon: Shield,
    title: 'Upfront Pricing Guarantee',
    desc: 'You approve the final price on site before we touch a single item. No surprise labor add-ons or hidden disposal fees.'
  },
  {
    icon: HeartHandshake,
    title: 'Donation & Recycling First',
    desc: 'We actively partner with Houston charities and recycling centers to divert salvageable goods and materials from Texas landfills.'
  },
  {
    icon: Sparkles,
    title: 'Property Protection',
    desc: 'We navigate tight stairwells, hallways, and doorways carefully. We protect your walls and broom-sweep every work area before leaving.'
  },
  {
    icon: Zap,
    title: 'Rapid Response Crew',
    desc: 'Got a deadline or sudden move-out? We maintain flexible truck routes to offer same-day and next-day pickups 7 days a week.'
  }
];

export default function About() {
  return (
    <div className="pt-28">
      {/* Hero Header */}
      <section className="bg-black py-16 md:py-24 border-b border-white/10 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] uppercase tracking-[0.32em] text-white/45 mb-3 font-mono">
            Our company
          </p>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl tracking-[0.06em] text-white max-w-3xl leading-[0.95]">
            BUILT FOR THE JOBS NOBODY ELSE WANTS TO TOUCH.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-white/65 max-w-2xl leading-relaxed">
            AK TRASHTRACKERS is Houston’s dedicated junk removal and property cleanout specialist. Fast, honest, and hardworking.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="bg-[#0b0b0b] py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
          <div className="img-zoom border border-white/10">
            <img
              src="/images/about.jpg"
              alt="AK TRASHTRACKERS team and truck"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';
              }}
              className="w-full h-[450px] object-cover"
            />
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-white/45 mb-3 font-mono">
              Local Houston Operation
            </p>
            <h2 className="font-display text-3xl sm:text-5xl tracking-[0.06em] text-white leading-tight">
              HARD WORK. CLEAN SLATE. ZERO NONSENSE.
            </h2>
            <p className="mt-6 text-white/70 leading-relaxed">
              We started AK TRASHTRACKERS with a straightforward philosophy: show up on time, quote honestly, lift hard, and leave every space cleaner than we found it.
            </p>
            <p className="mt-4 text-white/70 leading-relaxed">
              Whether helping a family clear an inherited estate, clearing years of garage overflow, or hauling drywall for general contractors on tight timelines, our crew operates with unmatched work ethic and attention to detail.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2.5 text-sm text-white/80">
                <CheckCircle2 size={16} className="text-white" />
                <span>Locally Owned & Operated</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white/80">
                <CheckCircle2 size={16} className="text-white" />
                <span>Fully Licensed & Insured</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white/80">
                <CheckCircle2 size={16} className="text-white" />
                <span>Open 7 Days a Week</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white/80">
                <CheckCircle2 size={16} className="text-white" />
                <span>Eco-Friendly Donation First</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-black py-16 border-y border-white/10 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="font-display text-4xl sm:text-5xl text-white">4.8★</div>
            <div className="text-xs uppercase tracking-widest text-white/50 mt-2">
              Customer Rating
            </div>
          </div>
          <div>
            <div className="font-display text-4xl sm:text-5xl text-white">100%</div>
            <div className="text-xs uppercase tracking-widest text-white/50 mt-2">
              Houston Local
            </div>
          </div>
          <div>
            <div className="font-display text-4xl sm:text-5xl text-white">7 DAYS</div>
            <div className="text-xs uppercase tracking-widest text-white/50 mt-2">
              Pickup Availability
            </div>
          </div>
          <div>
            <div className="font-display text-4xl sm:text-5xl text-white">0</div>
            <div className="text-xs uppercase tracking-widest text-white/50 mt-2">
              Hidden Fees
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="bg-[#0e0e0e] py-20 md:py-28 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-[11px] uppercase tracking-[0.32em] text-white/45 mb-3">
              Standards we live by
            </p>
            <h2 className="font-display text-3xl sm:text-5xl tracking-[0.06em] text-white">
              HOW WE OPERATE EVERY SINGLE DAY
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="border border-white/10 p-8 sm:p-10 bg-black/60 hover:border-white/40 transition"
                >
                  <Icon size={24} className="text-white" />
                  <h3 className="font-display text-2xl tracking-[0.08em] mt-5 text-white">
                    {v.title.toUpperCase()}
                  </h3>
                  <p className="mt-3 text-sm text-white/60 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
