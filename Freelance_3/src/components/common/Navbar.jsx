import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Calendar, Phone, MapPin, ChevronRight } from 'lucide-react';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Rooms & Suites', path: '/rooms' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Dining', path: '/dining' },
    { name: 'Experiences', path: '/experiences' },
    { name: 'Amenities', path: '/amenities' },
    { name: 'Offers', path: '/offers' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isHome = location.pathname === '/';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-charcoal/95 backdrop-blur-md py-3.5 shadow-luxury text-cream border-b border-gold/20'
            : isHome
            ? 'bg-gradient-to-b from-charcoal/90 via-charcoal/50 to-transparent py-5 text-cream'
            : 'bg-charcoal py-4.5 text-cream border-b border-white/10'
        }`}
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 flex items-center justify-between gap-3">
          {/* Brand Mark */}
          <Link to="/" className="group flex flex-col items-start focus:outline-none shrink-0 pr-2">
            <span className="font-display text-2xl xl:text-3xl tracking-widest font-light text-cream group-hover:text-gold transition-colors duration-300">
              AURELIA
            </span>
            <span className="text-[8px] xl:text-[9px] tracking-ultra text-gold uppercase font-medium -mt-1">
              Luxury Resort & Spa
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-3 xl:space-x-5 2xl:space-x-7 shrink">
            {navLinks.slice(1).map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-[11px] xl:text-xs uppercase tracking-wider xl:tracking-widest transition-all duration-300 relative py-1.5 whitespace-nowrap ${
                    isActive ? 'text-gold font-semibold' : 'text-cream/80 hover:text-gold'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action CTA (Phone & Reserve Stay) */}
          <div className="hidden lg:flex items-center space-x-3 xl:space-x-4 shrink-0 pl-2">
            <a
              href="tel:9363286408"
              className="text-[11px] xl:text-xs tracking-wider text-cream/90 hover:text-gold transition-colors flex items-center gap-1.5 py-1.5 px-2.5 border border-white/15 hover:border-gold/40 rounded-none whitespace-nowrap bg-white/5"
            >
              <Phone className="w-3 h-3 xl:w-3.5 xl:h-3.5 text-gold shrink-0" />
              <span className="font-sans font-medium text-cream/90 tracking-wider">+91 9363286408</span>
            </a>

            <Link
              to="/booking"
              className="relative inline-flex items-center justify-center px-4 xl:px-5 py-2 xl:py-2.5 text-[11px] xl:text-xs tracking-wider xl:tracking-widest uppercase text-charcoal bg-gold hover:bg-gold-light transition-all duration-300 font-semibold shadow-gold-glow group overflow-hidden whitespace-nowrap shrink-0"
            >
              <span className="relative z-10 flex items-center gap-1.5 xl:gap-2">
                <Calendar className="w-3.5 h-3.5" />
                Reserve Stay
              </span>
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center space-x-3">
            <a
              href="tel:9363286408"
              className="text-[11px] text-cream/80 hover:text-gold flex items-center gap-1"
            >
              <Phone className="w-3 h-3 text-gold" />
              <span className="hidden sm:inline">9363286408</span>
            </a>
            <Link
              to="/booking"
              className="px-3 py-1.5 text-[11px] uppercase tracking-widest bg-gold text-charcoal font-semibold rounded-none"
            >
              Book
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-cream hover:text-gold transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-gold" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-charcoal/98 backdrop-blur-xl lg:hidden flex flex-col justify-between pt-28 pb-10 px-8 overflow-y-auto"
          >
            <div className="space-y-6">
              <p className="text-[10px] tracking-ultra text-gold uppercase font-semibold border-b border-gold/20 pb-3">
                Sanctuary Navigation
              </p>
              <nav className="flex flex-col space-y-4">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.name}
                      to={link.path}
                      className={`text-xl font-display tracking-wider flex items-center justify-between py-1 border-b border-white/5 transition-colors ${
                        isActive ? 'text-gold pl-2 border-gold/40' : 'text-cream hover:text-gold'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronRight className="w-4 h-4 text-gold/60" />
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Mobile Footer Drawer Contacts */}
            <div className="pt-8 border-t border-white/10 space-y-4 text-xs text-cream/70">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-gold" />
                <span>Aegean Horizon Bay, Santorini Coast</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold" />
                <span>+91 9363286408</span>
              </div>
              <Link
                to="/booking"
                className="w-full mt-4 py-3 bg-gold text-charcoal font-semibold uppercase tracking-widest text-xs flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                Reserve Suite Online
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
