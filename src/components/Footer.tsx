import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Phone, MapPin, Clock, Facebook, ArrowUpRight } from 'lucide-react';

const serviceLinks = [
  { to: '/services/furniture-removal', label: 'Furniture Removal' },
  { to: '/services/appliance-removal', label: 'Appliance Removal' },
  { to: '/services/construction-debris', label: 'Construction Debris' },
  { to: '/services/garage-attic-cleanouts', label: 'Garage Cleanouts' },
  { to: '/services/estate-cleanouts', label: 'Estate Cleanouts' },
  { to: '/services/commercial-junk-removal', label: 'Commercial Removal' }
];

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About Us' },
  { to: '/gallery', label: 'Recent Work' },
  { to: '/reviews', label: 'Customer Reviews' },
  { to: '/contact', label: 'Contact & Areas' },
  { to: '/quote', label: 'Request a Quote' }
];

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Col */}
        <div>
          <div className="flex items-center">
            <img
              src="/images/logo.jpg"
              alt="AK TRASHTRACKERS"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=150&q=80';
              }}
              className="h-16 w-16 rounded-full object-cover"
            />
          </div>
          <p className="mt-5 text-sm text-white/55 leading-relaxed">
            Fast, clean, no-nonsense junk removal across Greater Houston. We haul it. You get your space back.
          </p>
          <div className="mt-5 flex items-center gap-2 text-white">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className="fill-white text-white"
                />
              ))}
            </div>
            <span className="text-xs text-white/60 font-mono tracking-wider">
              4.8 / 5.0 (29 reviews)
            </span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <div className="font-display text-[13px] uppercase tracking-[0.2em] text-white mb-5">
            Quick Links
          </div>
          <ul className="space-y-2.5">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-white/55 hover:text-white transition flex items-center gap-1 group"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    {link.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services Links */}
        <div>
          <div className="font-display text-[13px] uppercase tracking-[0.2em] text-white mb-5">
            Services
          </div>
          <ul className="space-y-2.5">
            {serviceLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-white/55 hover:text-white transition flex items-center gap-1 group"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    {link.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <div className="font-display text-[13px] uppercase tracking-[0.2em] text-white mb-5">
            Contact & Hours
          </div>
          <div className="space-y-3.5 text-sm text-white/60">
            <div className="flex items-start gap-3">
              <Phone size={16} className="text-white mt-0.5 shrink-0" />
              <a
                href="tel:+13467098368"
                className="hover:text-white transition font-mono"
              >
                346-709-8368
              </a>
            </div>
            <div className="flex items-start gap-3">
              <MapPin size={16} className="text-white mt-0.5 shrink-0" />
              <span>Greater Houston Metro & Suburbs</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock size={16} className="text-white mt-0.5 shrink-0" />
              <div>
                <p>Monday–Sunday</p>
                <p className="text-xs text-white/40">7:00 AM – 7:00 PM</p>
              </div>
            </div>
            <div className="pt-2">
              <a
                href="https://www.facebook.com/profile.php?id=61564470943163"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-white/70 hover:text-white border border-white/20 px-3 py-1.5 transition hover:border-white/50"
              >
                <Facebook size={13} />
                <span>Facebook Page</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal / Copyright */}
      <div className="border-t border-white/10 py-6 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <div>
            © {new Date().getFullYear()} AK TRASHTRACKERS. All rights reserved. Houston, Texas.
          </div>
          <div className="flex gap-6 uppercase tracking-wider text-[10px]">
            <span>Licensed & Insured</span>
            <span>Same-Day Hauling</span>
            <span>Eco-Friendly Disposal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
