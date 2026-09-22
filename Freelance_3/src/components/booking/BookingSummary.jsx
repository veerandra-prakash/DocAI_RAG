import React, { useState } from 'react';
import { useBooking } from '../../context/BookingContext';
import { ShieldCheck, Tag, Check, Calendar, Users, Info } from 'lucide-react';

export const BookingSummary = () => {
  const {
    checkIn,
    checkOut,
    guests,
    getSelectedRoom,
    calculatePricing,
    promoCode,
    promoDiscount,
    applyPromoCode,
  } = useBooking();

  const [inputCode, setInputCode] = useState('');
  const [promoFeedback, setPromoFeedback] = useState(null);

  const room = getSelectedRoom();
  const pricing = calculatePricing();

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (inputCode) {
      const res = applyPromoCode(inputCode);
      setPromoFeedback(res);
    }
  };

  const formatDate = (d) => {
    if (!d) return '';
    return new Date(d).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="bg-charcoal text-cream border border-gold/30 p-6 md:p-8 shadow-luxury space-y-6">
      {/* Title Header */}
      <div className="border-b border-white/10 pb-4 flex items-center justify-between">
        <h4 className="font-display text-2xl text-cream font-light">Reservation Summary</h4>
        <span className="text-[10px] uppercase tracking-ultra text-gold bg-gold/10 border border-gold/30 px-2.5 py-1">
          Bespoke Selection
        </span>
      </div>

      {/* Suite Preview */}
      {room && (
        <div className="flex gap-4 items-center p-3 bg-white/5 border border-white/10">
          <img
            src={room.image}
            alt={room.name}
            className="w-20 h-20 object-cover border border-white/10 shrink-0"
          />
          <div className="space-y-1">
            <span className="text-[9px] uppercase tracking-ultra text-gold font-semibold">
              {room.category}
            </span>
            <h5 className="font-display text-lg text-cream leading-tight">{room.name}</h5>
            <p className="text-[11px] text-gold font-mono">${room.price.toLocaleString()} / night</p>
          </div>
        </div>
      )}

      {/* Stay Details */}
      <div className="space-y-3 text-xs border-b border-white/10 pb-4 text-cream/80">
        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1.5 text-cream/60">
            <Calendar className="w-3.5 h-3.5 text-gold" /> Check-In:
          </span>
          <span className="font-medium text-cream">{formatDate(checkIn)}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1.5 text-cream/60">
            <Calendar className="w-3.5 h-3.5 text-gold" /> Check-Out:
          </span>
          <span className="font-medium text-cream">{formatDate(checkOut)}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1.5 text-cream/60">
            <Users className="w-3.5 h-3.5 text-gold" /> Guests:
          </span>
          <span className="font-medium text-cream">{guests} Guests</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1.5 text-cream/60">
            <span>Duration:</span>
          </span>
          <span className="font-semibold text-gold font-mono">{pricing.nights} Nights Stay</span>
        </div>
      </div>

      {/* Pricing Calculation List */}
      <div className="space-y-2 text-xs border-b border-white/10 pb-4 text-cream/80">
        <div className="flex justify-between">
          <span>Room Subtotal ({pricing.nights} Nights)</span>
          <span>${pricing.subtotal.toLocaleString()}</span>
        </div>

        {promoDiscount > 0 && (
          <div className="flex justify-between text-gold">
            <span>Privilege Promo Discount ({promoDiscount}%)</span>
            <span>-${pricing.discountAmount.toLocaleString()}</span>
          </div>
        )}

        <div className="flex justify-between">
          <span className="flex items-center gap-1">
            Resort Luxury Tax (12%)
          </span>
          <span>${pricing.taxAmount.toLocaleString()}</span>
        </div>

        <div className="flex justify-between">
          <span className="flex items-center gap-1">
            Service Charge (10%)
          </span>
          <span>${pricing.serviceFee.toLocaleString()}</span>
        </div>
      </div>

      {/* Promo Code Input Form */}
      <form onSubmit={handleApplyPromo} className="space-y-2">
        <label className="text-[10px] uppercase tracking-widest text-gold flex items-center gap-1">
          <Tag className="w-3 h-3" /> Privilege Code
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={inputCode}
            onChange={(e) => setInputCode(e.target.value)}
            placeholder="Try AURELIA10 or VIP20"
            className="flex-1 bg-white/5 border border-white/20 focus:border-gold px-3 py-2 text-xs text-cream uppercase tracking-wider placeholder:text-cream/30 focus:outline-none"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-gold hover:bg-gold-light text-charcoal font-semibold text-xs tracking-widest uppercase transition-colors"
          >
            Apply
          </button>
        </div>
        {promoFeedback && (
          <p
            className={`text-[11px] ${
              promoFeedback.success ? 'text-gold' : 'text-red-400'
            }`}
          >
            {promoFeedback.message}
          </p>
        )}
      </form>

      {/* Grand Total */}
      <div className="pt-2 flex justify-between items-baseline text-cream">
        <div>
          <span className="text-xs uppercase tracking-ultra text-gold block font-semibold">
            Grand Total
          </span>
          <span className="text-[10px] text-cream/50">Includes all taxes and resort fees</span>
        </div>
        <span className="font-display text-3xl font-light text-cream text-right">
          ${pricing.grandTotal.toLocaleString()}
        </span>
      </div>

      {/* Guarantees Box */}
      <div className="pt-4 border-t border-white/10 space-y-2 text-[10px] text-cream/60">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-gold shrink-0" />
          <span>Complimentary cancellation up to 14 days prior to arrival.</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-gold shrink-0" />
          <span>24/7 Concierge & Butler pre-arrival itinerary assistance.</span>
        </div>
      </div>
    </div>
  );
};
