import React from 'react';
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import { useBooking } from '../../context/BookingContext';
import { Calendar, Users, ShieldCheck, ArrowRight, Star } from 'lucide-react';

export const StickyBookingPanel = ({ room }) => {
  const navigate = useNavigate();
  const {
    checkIn,
    setCheckIn,
    checkOut,
    setCheckOut,
    guests,
    setGuests,
    setSelectedRoomId,
    calculatePricing,
    setCurrentStep,
  } = useBooking();

  const handleBookNow = (e) => {
    e.preventDefault();
    setSelectedRoomId(room.id);
    setCurrentStep(1);
    navigate('/booking');
  };

  const pricing = calculatePricing();

  return (
    <div className="bg-charcoal text-cream p-6 md:p-8 border border-gold/30 shadow-2xl sticky top-28 space-y-6">
      {/* Header Rate */}
      <div className="border-b border-white/10 pb-6 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-ultra text-gold font-semibold">
            Bespoke Rate
          </span>
          <div className="flex items-center text-gold text-xs gap-1">
            <Star className="w-3.5 h-3.5 fill-gold" />
            <span>5.0 Rating</span>
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="font-display text-4xl text-cream font-light">
            ${room.price.toLocaleString()}
          </span>
          <span className="text-xs text-cream/70 font-sans">/ per night</span>
        </div>
      </div>

      {/* Date Pickers Form */}
      <form onSubmit={handleBookNow} className="space-y-4">
        {/* Check In / Out Inputs */}
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-widest text-cream/70">Check-In</label>
            <DatePicker
              selected={checkIn}
              onChange={(date) => setCheckIn(date)}
              selectsStart
              startDate={checkIn}
              endDate={checkOut}
              minDate={new Date()}
              dateFormat="dd MMM yyyy"
              className="w-full bg-white/5 border border-white/20 focus:border-gold p-2.5 text-xs text-cream focus:outline-none cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-widest text-cream/70">Check-Out</label>
            <DatePicker
              selected={checkOut}
              onChange={(date) => setCheckOut(date)}
              selectsEnd
              startDate={checkIn}
              endDate={checkOut}
              minDate={checkIn || new Date()}
              dateFormat="dd MMM yyyy"
              className="w-full bg-white/5 border border-white/20 focus:border-gold p-2.5 text-xs text-cream focus:outline-none cursor-pointer"
            />
          </div>
        </div>

        {/* Guest Counter */}
        <div className="space-y-1">
          <label className="text-[10px] uppercase tracking-widest text-cream/70">Guests</label>
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full bg-white/5 border border-white/20 focus:border-gold p-2.5 text-xs text-cream focus:outline-none cursor-pointer"
          >
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num} className="bg-charcoal text-cream">
                {num} {num === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>
        </div>

        {/* Dynamic Calculation Breakdown */}
        <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-cream/70">
          <div className="flex justify-between">
            <span>${room.price.toLocaleString()} × {pricing.nights} Nights</span>
            <span className="text-cream">${(room.price * pricing.nights).toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>Resort Tax & Service Fee (22%)</span>
            <span className="text-cream">
              ${(pricing.taxAmount + pricing.serviceFee).toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between pt-2 border-t border-white/10 font-semibold text-sm text-gold">
            <span>Estimated Total</span>
            <span>${pricing.grandTotal.toLocaleString()}</span>
          </div>
        </div>

        {/* Submit Reserve Button */}
        <button
          type="submit"
          className="w-full py-3.5 bg-gold hover:bg-gold-light text-charcoal font-semibold text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-gold-glow group"
        >
          <span>Reserve Suite</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
      </form>

      {/* Guarantee Note */}
      <div className="flex items-center gap-2 text-[10px] text-cream/50 pt-2 justify-center">
        <ShieldCheck className="w-3.5 h-3.5 text-gold" />
        <span>No immediate payment required • Flexible cancellation</span>
      </div>
    </div>
  );
};
