import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Phone } from 'lucide-react';

export default function CTABanner() {
  return (
    <section className="relative overflow-hidden">
      <img
        src="/images/cta-bg.jpg"
        alt="AK Trash Trackers Work"
        referrerPolicy="no-referrer"
        onError={(e) => {
          e.currentTarget.src = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80';
        }}
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/70" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-20 md:py-24 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[11px] uppercase tracking-[0.32em] text-white/50 mb-3 font-mono">
            Ready when you are
          </p>
          <h2 className="font-display text-4xl md:text-6xl tracking-[0.06em] text-white leading-[0.95]">
            GOT JUNK? WE’LL TRACK IT DOWN
            <br className="hidden md:block" /> AND HAUL IT OUT.
          </h2>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <a
            href="tel:+13467098368"
            className="cta-fill inline-flex items-center justify-center gap-2 border border-white px-6 py-4 text-[12px] uppercase tracking-[0.22em] text-white"
          >
            <Phone size={16} />
            <span>Call 346-709-8368</span>
          </a>
          <Link
            to="/quote"
            className="cta-fill-dark inline-flex items-center justify-center bg-white text-black border border-white px-6 py-4 text-[12px] uppercase tracking-[0.22em] font-medium"
          >
            Book a Pickup
          </Link>
        </div>
      </div>
    </section>
  );
}
