import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Phone, ArrowRight, CheckCircle2, Clock, ShieldCheck, Recycle, Sparkles, Star } from 'lucide-react';
import QuoteForm from '../components/QuoteForm';
import CTABanner from '../components/CTABanner';
import { initialServices, initialReviews, serviceAreas } from '../data/mockData';
import { Service, Review } from '../types';

const processSteps = [
  { n: '01', title: 'BOOK', copy: 'Call, text, or send a quote. Tell us what needs to disappear.' },
  { n: '02', title: 'PRICE', copy: 'We show up, look at the pile, and give you a firm price. No games.' },
  { n: '03', title: 'HAUL', copy: 'Approve it and we load every last piece. You don’t lift a finger.' },
  { n: '04', title: 'DONE', copy: 'We sweep the area, donate or recycle what we can, and you’re free.' }
];

const featureCards = [
  {
    icon: Clock,
    title: 'Same-Day Service',
    copy: 'Call this morning. Space back this afternoon.'
  },
  {
    icon: ShieldCheck,
    title: 'Licensed & Insured',
    copy: 'Your property is covered from driveway to dump.'
  },
  {
    icon: Recycle,
    title: 'Donate & Recycle',
    copy: 'We divert as much as we can from the landfill.'
  },
  {
    icon: Sparkles,
    title: 'We Do The Heavy Lifting',
    copy: 'Stairs, tight halls, backyard sheds — we handle it.'
  }
];

export default function Home() {
  const [services, setServices] = useState<Service[]>(initialServices);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    Promise.all([fetch('/api/services'), fetch('/api/reviews')])
      .then(async ([resS, resR]) => {
        if (resS.ok) {
          const sData = await resS.json();
          if (Array.isArray(sData) && sData.length) setServices(sData);
        }
        if (resR.ok) {
          const rData = await resR.json();
          if (Array.isArray(rData) && rData.length) setReviews(rData);
        }
      })
      .catch(() => {
        // graceful fallback to initial local data
      });
  }, []);

  const featuredServices = services.filter((s) => s.featured).slice(0, 6);
  const displayServices = featuredServices.length ? featuredServices : services.slice(0, 6);
  const displayReviews = reviews.slice(0, 3);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[100svh] flex items-end overflow-hidden pb-16 pt-32 px-4 sm:px-6">
        <img
          src="/images/hero.jpg"
          alt="Crew loading junk onto a truck"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=80';
          }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/30" />

        <div className="relative mx-auto max-w-7xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 border border-white/20 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.26em] text-white/80 backdrop-blur-sm mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-yellow-400 animate-pulse" />
              <span>HOUSTON, TX · FULL SERVICE JUNK REMOVAL</span>
            </div>

            <h1 className="font-display text-5xl sm:text-7xl md:text-8xl tracking-[0.05em] leading-[0.9] text-white">
              WE HAUL IT.
              <br />
              YOU FORGET IT.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl font-light">
              Furniture, appliances, construction debris, full garage and estate cleanouts across Greater Houston. Upfront pricing, same-day service, clean truck every time.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
              <Link
                to="/quote"
                className="cta-fill-dark inline-flex items-center justify-center bg-white text-black border border-white px-7 py-4 text-[12px] uppercase tracking-[0.22em] font-medium transition"
              >
                Book a Pickup
              </Link>
              <a
                href="tel:+13467098368"
                className="cta-fill inline-flex items-center justify-center gap-2 border border-white px-7 py-4 text-[12px] uppercase tracking-[0.22em] text-white transition"
              >
                <Phone size={16} />
                <span>Call 346-709-8368</span>
              </a>
            </div>

            {/* Trust bar */}
            <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs text-white/60">
              <div>
                <div className="font-display text-lg text-white tracking-wider flex items-center gap-1">
                  <span>4.8</span>
                  <Star size={14} className="fill-white text-white" />
                </div>
                <div className="text-[11px] uppercase tracking-wider text-white/45 mt-0.5">
                  29 Verified Reviews
                </div>
              </div>

              <div>
                <div className="font-display text-lg text-white tracking-wider">
                  SAME-DAY
                </div>
                <div className="text-[11px] uppercase tracking-wider text-white/45 mt-0.5">
                  When you call by noon
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <div className="font-display text-lg text-white tracking-wider">
                  ZERO STRESS
                </div>
                <div className="text-[11px] uppercase tracking-wider text-white/45 mt-0.5">
                  Donation & recycle first
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. SERVICES SECTION */}
      <section className="bg-[#0e0e0e] py-20 md:py-28 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-white/45 mb-3">
                What we take
              </p>
              <h2 className="font-display text-4xl md:text-6xl tracking-[0.06em] max-w-2xl leading-[0.95]">
                EVERYTHING FROM A SINGLE COUCH TO A FULL PROPERTY CLEANOUT.
              </h2>
            </div>
            <Link
              to="/services"
              className="text-[12px] uppercase tracking-[0.22em] text-white/70 hover:text-white inline-flex items-center gap-2 transition"
            >
              <span>View all services</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayServices.map((service) => (
              <article
                key={service.id}
                className="border border-white/10 bg-black group hover:border-white/40 transition flex flex-col justify-between"
              >
                <div>
                  <div className="img-zoom h-56 relative">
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
                  <div className="p-6">
                    <h3 className="font-display text-2xl tracking-[0.1em] text-white">
                      {service.name.toUpperCase()}
                    </h3>
                    <p className="mt-3 text-sm text-white/60 leading-relaxed">
                      {service.short_description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center justify-between border-t border-white/10 mt-4">
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-[11px] uppercase tracking-[0.2em] text-white/70 group-hover:text-white inline-flex items-center gap-1.5 transition"
                  >
                    <span>Learn more</span>
                    <ArrowRight size={12} />
                  </Link>
                  <Link
                    to="/quote"
                    className="text-[11px] uppercase tracking-[0.2em] text-white font-mono hover:underline"
                  >
                    Book
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROCESS SECTION */}
      <section className="bg-[#141414] py-20 md:py-28 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-xl mb-14">
            <p className="text-[11px] uppercase tracking-[0.32em] text-white/45 mb-3">
              How it works
            </p>
            <h2 className="font-display text-4xl md:text-5xl tracking-[0.06em]">
              FOUR STEPS. ZERO HASSLE.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step) => (
              <div key={step.n} className="border-t border-white/20 pt-6">
                <div className="font-display text-4xl text-white/25">
                  {step.n}
                </div>
                <h3 className="font-display text-2xl tracking-[0.1em] mt-3 text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm text-white/60 leading-relaxed">
                  {step.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT / STORY HOOK */}
      <section className="bg-black py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="img-zoom">
              <img
                src="/images/about.jpg"
                alt="AK TRASHTRACKERS truck on a job"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';
                }}
                className="w-full h-[460px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-2 sm:right-6 bg-white text-black px-6 py-5 max-w-[240px] shadow-2xl">
              <div className="font-display text-3xl tracking-wider">SAME DAY</div>
              <div className="text-[11px] uppercase tracking-[0.2em] mt-1 text-black/70">
                When you need it gone now
              </div>
            </div>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-white/45 mb-3">
              Why Houston calls us
            </p>
            <h2 className="font-display text-4xl md:text-6xl tracking-[0.06em] leading-[0.95]">
              THE CREW THAT SHOWS UP AND CLEARS OUT.
            </h2>
            <p className="mt-6 text-white/65 leading-relaxed">
              AK TRASHTRACKERS is a local junk removal team built around one promise: we take the ugly jobs and leave a clean slate. No hidden fees. No “we’ll get to it next week.” We track it, load it, and it’s gone.
            </p>

            <ul className="mt-8 space-y-3">
              {[
                'Upfront, volume-based pricing — you approve before we start',
                'Residential, commercial, and construction jobs',
                'Donation and recycling first, landfill last',
                'Courteous crews who treat your home like theirs'
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm text-white/80">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-white" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.22em] border-b border-white/30 pb-1 hover:border-white transition"
            >
              <span>Our story</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. BENEFITS GRID */}
      <section className="bg-[#0a0a0a] py-20 md:py-24 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featureCards.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="border border-white/10 p-7 hover:border-white/40 transition-colors bg-[#111]"
              >
                <Icon size={22} className="text-white" />
                <h3 className="font-display text-xl tracking-[0.1em] mt-5 text-white">
                  {feat.title.toUpperCase()}
                </h3>
                <p className="mt-2 text-sm text-white/55 leading-relaxed">
                  {feat.copy}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. REVIEWS HOOK */}
      <section className="bg-[#111] py-20 md:py-28 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-white/45 mb-3">
                The word on the street
              </p>
              <h2 className="font-display text-4xl md:text-6xl tracking-[0.06em]">
                4.8 STARS. 29 REVIEWS.
              </h2>
            </div>
            <Link
              to="/reviews"
              className="text-[12px] uppercase tracking-[0.22em] text-white/70 hover:text-white inline-flex items-center gap-2 transition"
            >
              <span>Read them all</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {displayReviews.map((review) => (
              <article
                key={review.id}
                className="border border-white/10 p-7 bg-black/40 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        size={14}
                        className={
                          j < review.rating ? 'fill-white text-white' : 'fill-transparent opacity-30'
                        }
                      />
                    ))}
                  </div>
                  <p className="text-white/75 text-sm leading-relaxed">
                    “{review.comment}”
                  </p>
                </div>

                <div className="mt-6">
                  <div className="text-[12px] uppercase tracking-[0.18em] text-white font-medium">
                    {review.customer_name}
                  </div>
                  <div className="text-[11px] text-white/40 mt-1">
                    {review.location} {review.service ? `· ${review.service}` : ''}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SERVICE AREAS & FAST QUOTE */}
      <section className="bg-black py-20 md:py-28 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-white/45 mb-3">
              Service area
            </p>
            <h2 className="font-display text-4xl md:text-6xl tracking-[0.06em]">
              GREATER HOUSTON, COVERED.
            </h2>
            <p className="mt-5 text-white/60 max-w-md leading-relaxed">
              From inside the Loop to the far suburbs, we roll trucks seven days a week. If you’re in the 346 or 713, we’re already close.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className="border border-white/15 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-white/70 bg-white/5"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="border border-white/15 p-6 md:p-8 bg-[#0d0d0d]">
            <h3 className="font-display text-3xl tracking-[0.1em] mb-2 text-white">
              GET A QUOTE
            </h3>
            <p className="text-sm text-white/50 mb-6">
              Tell us what you’ve got. We’ll call you back fast.
            </p>
            <QuoteForm compact={true} />
          </div>
        </div>
      </section>

      {/* 8. CTA BANNER */}
      <CTABanner />

      {/* Mobile Sticky CTA */}
      <a
        href="tel:+13467098368"
        className="fixed bottom-5 right-5 z-40 md:hidden cta-fill-dark bg-white text-black px-4 py-3 text-[11px] uppercase tracking-[0.18em] shadow-2xl inline-flex items-center gap-2 font-medium"
      >
        <Phone size={14} />
        <span>Call Now</span>
      </a>
    </div>
  );
}
