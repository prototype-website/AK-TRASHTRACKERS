import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Phone, Menu, X } from 'lucide-react';

const navLinks = [
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/contact', label: 'Contact' }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled || mobileMenuOpen
          ? 'bg-black/90 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-[78px] flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center shrink-0 group">
          <img
            src="/images/logo.jpg"
            alt="AK TRASHTRACKERS logo"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=150&q=80';
            }}
            className="h-14 w-14 rounded-full object-cover ring-1 ring-white/20 group-hover:ring-white/60 transition"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-[12px] uppercase tracking-[0.22em] transition hover:text-white ${
                  isActive ? 'text-white border-b border-white pb-1' : 'text-white/65'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href="tel:+13467098368"
            className="flex items-center gap-2 text-white/80 hover:text-white text-[12px] uppercase tracking-[0.18em] transition"
          >
            <Phone size={14} className="text-white/60" />
            <span>346-709-8368</span>
          </a>

          <Link
            to="/quote"
            className="cta-fill inline-flex items-center justify-center border border-white px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] text-white"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-3 lg:hidden">
          <a
            href="tel:+13467098368"
            aria-label="Call AK Trash Trackers"
            className="p-2 text-white border border-white/20 rounded md:hidden"
          >
            <Phone size={18} />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white border border-white/20 rounded focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-black/95 border-b border-white/10 px-6 py-6 space-y-4 backdrop-blur-xl">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `text-[13px] uppercase tracking-[0.22em] py-2 border-b border-white/10 ${
                    isActive ? 'text-white font-medium' : 'text-white/60'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="pt-4 flex flex-col gap-3">
            <a
              href="tel:+13467098368"
              className="flex items-center justify-center gap-2 border border-white/30 py-3 text-[12px] uppercase tracking-[0.2em] text-white"
            >
              <Phone size={15} /> Call 346-709-8368
            </a>
            <Link
              to="/quote"
              onClick={() => setMobileMenuOpen(false)}
              className="cta-fill-dark bg-white text-black text-center py-3 text-[12px] uppercase tracking-[0.2em] font-medium"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
