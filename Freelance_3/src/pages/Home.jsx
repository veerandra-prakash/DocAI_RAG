import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SectionHeading } from '../components/common/SectionHeading';
import { BookingSearchWidget } from '../components/common/BookingSearchWidget';
import { RoomCard } from '../components/rooms/RoomCard';
import { roomsData } from '../data/roomsData';
import { diningData } from '../data/diningData';
import { experiencesData } from '../data/experiencesData';
import { galleryData } from '../data/galleryData';
import { testimonialsData } from '../data/testimonialsData';
import { useBooking } from '../context/BookingContext';
import {
  ArrowRight,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Star,
  Quote,
  ShieldCheck,
  Compass,
  Utensils,
  Sun,
  Waves,
} from 'lucide-react';

export const Home = () => {
  const navigate = useNavigate();
  const { setSelectedRoomId, setCurrentStep } = useBooking();
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const featuredRooms = roomsData.filter((r) => r.featured).slice(0, 3);
  const featuredGallery = galleryData.slice(0, 6);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonialsData.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial(
      (prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length
    );
  };

  return (
    <div className="bg-cream min-h-screen text-charcoal">
      {/* HERO SECTION */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-charcoal">
        {/* Cinematic Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2000&auto=format&fit=crop"
            alt="Aurelia Oceanfront Sanctuary"
            className="w-full h-full object-cover object-center filter brightness-[0.7] scale-105 transition-transform duration-[10000ms] hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-charcoal/60" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center text-cream space-y-6 pt-20">
          <motion.span
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-block text-[10px] md:text-xs uppercase tracking-ultra font-semibold text-gold border border-gold/40 px-4 py-1.5 bg-charcoal/40 backdrop-blur-md"
          >
            Aegean Coast • Private Sanctuary
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-wide leading-tight text-cream"
          >
            AURELIA
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-xs sm:text-sm md:text-base text-cream/90 max-w-2xl mx-auto font-light leading-relaxed tracking-wider"
          >
            Where cliffside architecture meets the Aegean tide. An intimate realm of luxury oceanfront villas, Michelin gastronomy, and holistic wellness.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="pt-4"
          >
            <Link
              to="/rooms"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gold hover:bg-gold-light text-charcoal font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-gold-glow group"
            >
              <span>Explore Accommodations</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        {/* Floating Booking Search Bar at Bottom */}
        <div className="absolute bottom-6 md:bottom-10 left-4 right-4 max-w-5xl mx-auto z-20">
          <BookingSearchWidget />
        </div>
      </section>

      {/* INTRODUCTION EDITORIAL SPREAD */}
      <section className="py-24 md:py-32 bg-cream relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Text Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[10px] tracking-ultra text-gold uppercase font-semibold">
              The Philosophy
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-charcoal font-light leading-tight">
              A Sanctuary Born of Sea & Stone
            </h2>
            <div className="w-16 h-[1px] bg-gold" />
            <p className="text-xs md:text-sm text-charcoal/70 leading-relaxed font-light">
              Crafted in harmony with the natural cliff topography, Aurelia was envisioned as a timeless retreat where modern minimalist lines coexist with Aegean wilderness. Every villa is oriented toward the sunset, offering private plunge pools and seamless indoor-outdoor living.
            </p>
            <p className="text-xs md:text-sm text-charcoal/70 leading-relaxed font-light">
              Here, luxury is experienced through peace and stillness — from quiet mornings listening to lapping waves to unhurried evenings beneath starlit skies.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-sand/30">
              <div>
                <p className="font-display text-3xl text-gold font-light">28</p>
                <p className="text-[10px] uppercase tracking-widest text-charcoal/60 mt-1">Private Villas</p>
              </div>
              <div>
                <p className="font-display text-3xl text-gold font-light">100%</p>
                <p className="text-[10px] uppercase tracking-widest text-charcoal/60 mt-1">Ocean Views</p>
              </div>
              <div>
                <p className="font-display text-3xl text-gold font-light">3</p>
                <p className="text-[10px] uppercase tracking-widest text-charcoal/60 mt-1">Michelin Stars</p>
              </div>
            </div>
          </div>

          {/* Right Image Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-portrait overflow-hidden shadow-luxury border border-sand/30">
              <img
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop"
                alt="Aurelia Villa Terrace"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Overlapping Floating Inset Image */}
            <div className="hidden sm:block absolute -bottom-10 -left-10 w-3/5 aspect-square border-4 border-cream shadow-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000&auto=format&fit=crop"
                alt="Spa Hydrotherapy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED ROOMS & SUITES SECTION */}
      <section className="py-24 bg-cream-dark/50 border-y border-sand/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            badge="Private Sanctuaries"
            title="Signature Suites & Villas"
            subtitle="Each accommodation is an architectural masterpiece designed for absolute privacy, framed by infinite ocean horizons."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRooms.map((room, idx) => (
              <RoomCard key={room.id} room={room} index={idx} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              to="/rooms"
              className="inline-flex items-center gap-2 px-8 py-4 border border-charcoal/30 hover:border-gold hover:text-gold text-charcoal text-xs uppercase tracking-widest transition-all duration-300 font-semibold"
            >
              <span>View All 6 Accommodations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* RESORT EXPERIENCES & WELLNESS */}
      <section className="py-24 bg-charcoal text-cream relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            dark
            badge="Holistic Living"
            title="Curated Resort Experiences"
            subtitle="Embark on transformational spa rituals, private yacht charters along hidden sea coves, and stargazing wine degustations."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {experiencesData.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white/5 border border-white/10 hover:border-gold/50 p-6 space-y-4 group transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="aspect-wide overflow-hidden relative">
                    <img
                      src={exp.image}
                      alt={exp.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-2 left-2 text-[9px] uppercase tracking-ultra bg-charcoal/90 px-2 py-0.5 text-gold border border-gold/30">
                      {exp.category}
                    </span>
                  </div>
                  <h3 className="font-display text-xl text-cream font-light group-hover:text-gold transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-xs text-cream/70 line-clamp-3 font-light leading-relaxed">
                    {exp.description}
                  </p>
                </div>

                <Link
                  to="/experiences"
                  className="inline-flex items-center gap-1.5 text-xs text-gold uppercase tracking-widest hover:underline pt-4 border-t border-white/10"
                >
                  <span>Explore Experience</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DINING PREVIEW BANNER */}
      <section className="py-24 bg-cream relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative aspect-wide lg:aspect-portrait overflow-hidden shadow-2xl border border-sand/30">
            <img
              src={diningData[0].image}
              alt="Solaria Fine Gastronomy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-cream">
              <span className="text-[10px] uppercase tracking-ultra text-gold font-semibold">
                Solaria Fine Gastronomy
              </span>
              <h4 className="font-display text-3xl font-light">{diningData[0].subtitle}</h4>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-[10px] tracking-ultra text-gold uppercase font-semibold">
              Gastronomic Excellence
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal font-light leading-tight">
              Culinary Artistry by the Aegean Sea
            </h2>
            <div className="w-16 h-[1px] bg-gold" />
            <p className="text-xs md:text-sm text-charcoal/70 leading-relaxed font-light">
              From Michelin-starred tasting menus at Solaria to sunset raw bars carved into the cliff edge, Aurelia celebrates hyper-local seafood, organic estate harvest, and rare vintage wine pairings.
            </p>

            <div className="space-y-3 pt-2">
              {diningData.map((d) => (
                <div key={d.id} className="flex items-center justify-between p-3 bg-cream-light border border-sand/20">
                  <div>
                    <h5 className="font-display text-lg text-charcoal">{d.name}</h5>
                    <p className="text-[11px] text-sand-dark">{d.subtitle}</p>
                  </div>
                  <span className="text-xs font-mono text-gold">{d.hours}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Link
                to="/dining"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-charcoal text-cream hover:bg-gold hover:text-charcoal font-semibold text-xs tracking-widest uppercase transition-all duration-300"
              >
                <span>Discover Venues & Reserve Table</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW GRID */}
      <section className="py-24 bg-charcoal text-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionHeading
            dark
            badge="Visual Gallery"
            title="Moments of Pure Splendor"
            subtitle="Step into the serene world of Aurelia through our curated visual journal."
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {featuredGallery.map((img) => (
              <Link
                key={img.id}
                to="/gallery"
                className="relative aspect-square overflow-hidden group border border-white/10"
              >
                <img
                  src={img.image}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-charcoal/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 text-left">
                  <span className="text-[9px] uppercase tracking-ultra text-gold">{img.category}</span>
                  <p className="font-display text-sm text-cream font-light truncate">{img.title}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold hover:underline"
            >
              <span>Explore Full Asymmetric Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS CAROUSEL */}
      <section className="py-24 bg-cream-light border-y border-sand/20 relative">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <Quote className="w-12 h-12 text-gold/40 mx-auto" />

          <motion.div
            key={activeTestimonial}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <p className="font-display text-2xl md:text-4xl text-charcoal font-light leading-relaxed italic">
              "{testimonialsData[activeTestimonial].quote}"
            </p>
            <div>
              <h4 className="font-display text-xl text-gold font-medium">
                {testimonialsData[activeTestimonial].author}
              </h4>
              <p className="text-xs text-sand-dark tracking-widest uppercase mt-1">
                {testimonialsData[activeTestimonial].location} • {testimonialsData[activeTestimonial].publication}
              </p>
            </div>
          </motion.div>

          <div className="flex items-center justify-center space-x-4 pt-4">
            <button
              onClick={prevTestimonial}
              className="p-3 border border-sand/40 hover:border-gold hover:text-gold transition-colors"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs text-sand-dark font-mono">
              0{activeTestimonial + 1} / 0{testimonialsData.length}
            </span>
            <button
              onClick={nextTestimonial}
              className="p-3 border border-sand/40 hover:border-gold hover:text-gold transition-colors"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="relative py-28 bg-charcoal text-cream text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2000&auto=format&fit=crop"
            alt="Aurelia Sunset Horizon"
            className="w-full h-full object-cover filter brightness-[0.4]"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 space-y-6">
          <span className="text-[10px] uppercase tracking-ultra text-gold font-semibold">
            Your Sanctuary Awaits
          </span>
          <h2 className="font-display text-4xl sm:text-6xl text-cream font-light leading-tight">
            Reserve Your Unforgettable Escape
          </h2>
          <p className="text-xs sm:text-sm text-cream/80 max-w-lg mx-auto font-light leading-relaxed">
            Experience uncompromised coastal luxury. Select your preferred dates and begin your private itinerary with our estate concierges.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/booking"
              className="px-10 py-4 bg-gold hover:bg-gold-light text-charcoal font-semibold text-xs tracking-widest uppercase transition-all duration-300 shadow-gold-glow"
            >
              Book Stay Online
            </Link>
            <Link
              to="/contact"
              className="px-10 py-4 border border-white/30 hover:border-gold text-cream hover:text-gold font-semibold text-xs tracking-widest uppercase transition-all duration-300"
            >
              Inquire Concierge
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
