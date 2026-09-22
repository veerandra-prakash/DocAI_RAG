import React, { useState } from 'react';
import { PageBanner } from '../components/common/PageBanner';
import { SectionHeading } from '../components/common/SectionHeading';
import { diningData } from '../data/diningData';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, Clock, User, Sparkles, Calendar, Check, X } from 'lucide-react';

export const Dining = () => {
  const [reservationModal, setReservationModal] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState(null);
  const [reserved, setReserved] = useState(false);

  const openReservation = (venue) => {
    setSelectedVenue(venue);
    setReservationModal(true);
    setReserved(false);
  };

  const handleReserveSubmit = (e) => {
    e.preventDefault();
    setReserved(true);
    setTimeout(() => {
      setReservationModal(false);
    }, 2500);
  };

  return (
    <div className="bg-cream min-h-screen pb-24">
      <PageBanner
        badge="Gastronomic Craft"
        title="Culinary Venues & Lounges"
        subtitle="Experience Michelin-inspired dining, cliffside raw bars, and rare cellar vintages overlooking the Aegean waters."
        breadcrumb="Dining"
        bgImage="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 space-y-24">
        {diningData.map((venue, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <motion.div
              key={venue.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                !isEven ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image Side */}
              <div
                className={`lg:col-span-6 relative aspect-wide overflow-hidden shadow-2xl border border-sand/30 ${
                  !isEven ? 'lg:order-2' : ''
                }`}
              >
                <img src={venue.image} alt={venue.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-cream">
                  <span className="text-[10px] uppercase tracking-ultra text-gold font-semibold">
                    {venue.cuisine}
                  </span>
                  <h3 className="font-display text-3xl font-light">{venue.name}</h3>
                </div>
              </div>

              {/* Text Info Side */}
              <div className={`lg:col-span-6 space-y-6 ${!isEven ? 'lg:order-1' : ''}`}>
                <div className="space-y-2">
                  <span className="text-[10px] tracking-ultra text-gold uppercase font-semibold">
                    {venue.subtitle}
                  </span>
                  <h3 className="font-display text-3xl md:text-4xl text-charcoal font-light">
                    {venue.name}
                  </h3>
                  <p className="text-xs text-sand-dark italic font-serif">Curated by {venue.chef}</p>
                </div>

                <p className="text-xs md:text-sm text-charcoal/80 leading-relaxed font-light">
                  {venue.description}
                </p>

                {/* Highlights list */}
                <div className="space-y-2 border-y border-sand/20 py-4">
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-gold">
                    Signature Culinary Highlights
                  </h4>
                  <ul className="space-y-1.5 text-xs text-charcoal/70">
                    {venue.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-gold shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Venue Details Bar */}
                <div className="flex flex-wrap items-center gap-6 text-xs text-charcoal/70">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gold" />
                    <span>{venue.hours}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gold" />
                    <span>{venue.dressCode}</span>
                  </div>
                </div>

                <div>
                  <button
                    onClick={() => openReservation(venue)}
                    className="px-8 py-3.5 bg-gold hover:bg-gold-light text-charcoal font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-gold-glow"
                  >
                    Reserve Table at {venue.name}
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Table Reservation Modal */}
      <AnimatePresence>
        {reservationModal && selectedVenue && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-charcoal text-cream border border-gold/40 max-w-lg w-full p-8 shadow-2xl space-y-6 relative"
            >
              <button
                onClick={() => setReservationModal(false)}
                className="absolute top-4 right-4 text-cream/60 hover:text-gold"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-ultra text-gold font-semibold">
                  Table Reservation
                </span>
                <h3 className="font-display text-3xl font-light text-cream">
                  {selectedVenue.name}
                </h3>
                <p className="text-xs text-cream/70">{selectedVenue.subtitle}</p>
              </div>

              {reserved ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-12 h-12 bg-gold text-charcoal rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-display text-2xl text-gold">Table Reservation Confirmed</h4>
                  <p className="text-xs text-cream/80">
                    Our Maitre d’ will prepare your table at {selectedVenue.name}. A confirmation details card has been saved.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleReserveSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase text-gold">Date</label>
                      <input
                        type="date"
                        required
                        className="w-full bg-white/5 border border-white/20 p-2.5 text-cream focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase text-gold">Time</label>
                      <select className="w-full bg-white/5 border border-white/20 p-2.5 text-cream focus:border-gold focus:outline-none">
                        <option value="19:00" className="bg-charcoal">19:00</option>
                        <option value="20:00" className="bg-charcoal">20:00</option>
                        <option value="21:00" className="bg-charcoal">21:00</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase text-gold">Guests</label>
                    <select className="w-full bg-white/5 border border-white/20 p-2.5 text-cream focus:border-gold focus:outline-none">
                      <option value="2" className="bg-charcoal">2 Guests</option>
                      <option value="4" className="bg-charcoal">4 Guests</option>
                      <option value="6" className="bg-charcoal">6 Guests</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase text-gold">Guest Name</label>
                    <input
                      type="text"
                      placeholder="Your Full Name"
                      required
                      className="w-full bg-white/5 border border-white/20 p-2.5 text-cream focus:border-gold focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gold hover:bg-gold-light text-charcoal font-semibold text-xs uppercase tracking-widest"
                  >
                    Confirm Table Reservation
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
