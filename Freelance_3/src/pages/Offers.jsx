import React from 'react';
import { PageBanner } from '../components/common/PageBanner';
import { offersData } from '../data/offersData';
import { useBooking } from '../context/BookingContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Tag, Calendar, Check, ArrowRight, Gift } from 'lucide-react';

export const Offers = () => {
  const navigate = useNavigate();
  const { applyPromoCode, setCurrentStep } = useBooking();

  const handleApplyOffer = (offerId) => {
    if (offerId.includes('romantic') || offerId.includes('wellness')) {
      applyPromoCode('AURELIA10');
    } else {
      applyPromoCode('VIP20');
    }
    setCurrentStep(1);
    navigate('/booking');
  };

  return (
    <div className="bg-cream min-h-screen pb-24">
      <PageBanner
        badge="Privilege Packages"
        title="Exclusive Offers & Stays"
        subtitle="Uncover bespoke seasonal privileges, wellness retreats, and extended stay privileges curated for unforgettable journeys."
        breadcrumb="Offers"
        bgImage="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 space-y-16">
        {offersData.map((offer, idx) => (
          <motion.div
            key={offer.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: idx * 0.1 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-cream-light border border-sand/30 shadow-luxury p-6 md:p-10"
          >
            {/* Image Box */}
            <div className="lg:col-span-5 relative aspect-wide lg:aspect-square overflow-hidden border border-sand/30 bg-charcoal">
              <img src={offer.image} alt={offer.title} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 bg-gold text-charcoal font-semibold text-[10px] uppercase tracking-widest px-3 py-1.5 shadow-md">
                {offer.discount}
              </div>
            </div>

            {/* Content Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-gold">
                  <Gift className="w-4 h-4" />
                  <span className="uppercase tracking-widest font-semibold">{offer.subtitle}</span>
                </div>
                <h3 className="font-display text-3xl md:text-4xl text-charcoal font-light">
                  {offer.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-4 text-xs text-sand-dark border-y border-sand/20 py-3">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-gold" /> {offer.validUntil}
                </span>
                <span>•</span>
                <span className="font-semibold text-charcoal">{offer.minStay}</span>
              </div>

              <p className="text-xs md:text-sm text-charcoal/80 leading-relaxed font-light">
                {offer.description}
              </p>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-widest text-charcoal">
                  Package Inclusions
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-charcoal/70">
                  {offer.inclusions.map((inc, iIdx) => (
                    <li key={iIdx} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-gold shrink-0" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => handleApplyOffer(offer.id)}
                  className="px-8 py-3.5 bg-gold hover:bg-gold-light text-charcoal font-semibold text-xs tracking-widest uppercase transition-all duration-300 shadow-gold-glow flex items-center gap-2"
                >
                  <span>Apply Privilege & Reserve Stay</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
