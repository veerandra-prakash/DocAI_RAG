import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Award, Check } from 'lucide-react';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-charcoal text-cream pt-20 pb-12 border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top Newsletter & Brand Hero Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-[10px] tracking-ultra text-gold uppercase font-semibold">
              The Aurelia Gazette
            </span>
            <h3 className="font-display text-3xl md:text-4xl text-cream font-light">
              Receive Private Invitations & Seasonal Curations
            </h3>
            <p className="text-xs text-cream/60 leading-relaxed max-w-md">
              Subscribe to receive exclusive retreat privileges, masterclass announcements, and seasonal tasting menu previews.
            </p>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full bg-white/5 border border-white/20 focus:border-gold px-4 py-3.5 text-xs text-cream placeholder:text-cream/40 focus:outline-none transition-colors"
                />
              </div>
              <button
                type="submit"
                className="px-8 py-3.5 bg-gold hover:bg-gold-light text-charcoal font-semibold text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap"
              >
                {subscribed ? (
                  <>
                    <Check className="w-4 h-4 text-charcoal" /> Subscribed
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4" /> Subscribe
                  </>
                )}
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-gold mt-2 animate-fade-in">
                Thank you for subscribing to Aurelia Private Curations.
              </p>
            )}
          </div>
        </div>

        {/* Main Footer Sitemap Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-16 border-b border-white/10 text-xs">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="inline-block">
              <span className="font-display text-3xl tracking-widest text-cream">AURELIA</span>
              <span className="block text-[9px] tracking-ultra text-gold uppercase font-medium">
                Luxury Resort & Spa
              </span>
            </Link>
            <p className="text-cream/60 leading-relaxed pr-6 max-w-sm">
              An architectural oceanfront sanctuary dedicated to natural harmony, uncompromised serenity, and bespoke Mediterranean gastronomy.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              {/* Instagram Icon */}
              <a href="#" className="w-9 h-9 border border-white/10 hover:border-gold hover:text-gold flex items-center justify-center transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              {/* Facebook Icon */}
              <a href="#" className="w-9 h-9 border border-white/10 hover:border-gold hover:text-gold flex items-center justify-center transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/>
                </svg>
              </a>
              {/* Twitter/X Icon */}
              <a href="#" className="w-9 h-9 border border-white/10 hover:border-gold hover:text-gold flex items-center justify-center transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Accommodations */}
          <div className="space-y-4">
            <h4 className="font-display text-lg text-gold tracking-wider">Sanctuaries</h4>
            <ul className="space-y-2.5 text-cream/70">
              <li><Link to="/rooms" className="hover:text-gold transition-colors">Oceanfront Villas</Link></li>
              <li><Link to="/rooms" className="hover:text-gold transition-colors">Cliffside Penthouse</Link></li>
              <li><Link to="/rooms" className="hover:text-gold transition-colors">Azure Plunge Pool Suites</Link></li>
              <li><Link to="/rooms" className="hover:text-gold transition-colors">Garden Pavilions</Link></li>
              <li><Link to="/rooms" className="hover:text-gold transition-colors">Presidential Beach Estate</Link></li>
            </ul>
          </div>

          {/* Col 3: Experiences */}
          <div className="space-y-4">
            <h4 className="font-display text-lg text-gold tracking-wider">Explore</h4>
            <ul className="space-y-2.5 text-cream/70">
              <li><Link to="/dining" className="hover:text-gold transition-colors">Solaria Fine Gastronomy</Link></li>
              <li><Link to="/dining" className="hover:text-gold transition-colors">Nautilus Sunset Bar</Link></li>
              <li><Link to="/experiences" className="hover:text-gold transition-colors">Holistic Spa & Sound Baths</Link></li>
              <li><Link to="/experiences" className="hover:text-gold transition-colors">Private Yacht Charters</Link></li>
              <li><Link to="/offers" className="hover:text-gold transition-colors">Exclusive Offers</Link></li>
            </ul>
          </div>

          {/* Col 4: Contact & Location */}
          <div className="space-y-4">
            <h4 className="font-display text-lg text-gold tracking-wider">Concierge</h4>
            <ul className="space-y-3 text-cream/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>Aegean Horizon Bay, Santorini Coast 84700</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>+91 9363286408</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span>concierge@aureliaresort.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Accolades & Copyright Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] text-cream/50">
          <div className="flex flex-wrap items-center gap-6">
            <span className="flex items-center gap-1.5 text-cream/80">
              <Award className="w-3.5 h-3.5 text-gold" /> Forbes 5-Star Resort 2025
            </span>
            <span className="flex items-center gap-1.5 text-cream/80">
              <Award className="w-3.5 h-3.5 text-gold" /> Condé Nast Gold List
            </span>
            <span className="flex items-center gap-1.5 text-cream/80">
              <Award className="w-3.5 h-3.5 text-gold" /> Michelin Guide Selected
            </span>
          </div>

          <div className="flex items-center space-x-6">
            <p>© {new Date().getFullYear()} Aurelia Luxury Resort & Spa. All Rights Reserved.</p>
            <Link to="/contact" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-gold transition-colors">Terms of Stay</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
