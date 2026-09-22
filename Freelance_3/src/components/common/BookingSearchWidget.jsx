import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import { useBooking } from '../../context/BookingContext';
import { Calendar, Users, Home, Search, ArrowRight } from 'lucide-react';

export const BookingSearchWidget = ({ compact = false, className = '' }) => {
  const navigate = useNavigate();
  const {
    checkIn,
    setCheckIn,
    checkOut,
    setCheckOut,
    guests,
    setGuests,
    selectedRoomId,
    setSelectedRoomId,
    setCurrentStep,
  } = useBooking();

  const [guestDropdownOpen, setGuestDropdownOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentStep(1);
    navigate('/booking');
  };

  return (
    <div
      className={`bg-charcoal/95 backdrop-blur-md border border-gold/30 p-4 md:p-6 shadow-luxury ${className}`}
    >
      <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        {/* Check-In Date */}
        <div className="space-y-1.5 text-left">
          <label className="text-[10px] uppercase tracking-ultra text-gold font-semibold flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-gold" /> Check-In
          </label>
          <div className="relative">
            <DatePicker
              selected={checkIn}
              onChange={(date) => {
                setCheckIn(date);
                if (date >= checkOut) {
                  const newOut = new Date(date);
                  newOut.setDate(newOut.getDate() + 3);
                  setCheckOut(newOut);
                }
              }}
              selectsStart
              startDate={checkIn}
              endDate={checkOut}
              minDate={new Date()}
              dateFormat="dd MMM yyyy"
              className="w-full bg-white/5 border border-white/15 focus:border-gold px-3.5 py-2.5 text-xs text-cream focus:outline-none transition-colors cursor-pointer"
            />
          </div>
        </div>

        {/* Check-Out Date */}
        <div className="space-y-1.5 text-left">
          <label className="text-[10px] uppercase tracking-ultra text-gold font-semibold flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-gold" /> Check-Out
          </label>
          <div className="relative">
            <DatePicker
              selected={checkOut}
              onChange={(date) => setCheckOut(date)}
              selectsEnd
              startDate={checkIn}
              endDate={checkOut}
              minDate={checkIn || new Date()}
              dateFormat="dd MMM yyyy"
              className="w-full bg-white/5 border border-white/15 focus:border-gold px-3.5 py-2.5 text-xs text-cream focus:outline-none transition-colors cursor-pointer"
            />
          </div>
        </div>

        {/* Guests Selector */}
        <div className="space-y-1.5 text-left relative">
          <label className="text-[10px] uppercase tracking-ultra text-gold font-semibold flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-gold" /> Guests
          </label>
          <button
            type="button"
            onClick={() => setGuestDropdownOpen(!guestDropdownOpen)}
            className="w-full bg-white/5 border border-white/15 hover:border-gold px-3.5 py-2.5 text-xs text-cream flex items-center justify-between transition-colors text-left"
          >
            <span>{guests} {guests === 1 ? 'Guest' : 'Guests'}</span>
            <span className="text-gold text-[10px]">▼</span>
          </button>

          {guestDropdownOpen && (
            <div className="absolute top-full left-0 right-0 z-30 mt-1 bg-charcoal border border-gold/30 p-3 shadow-2xl space-y-2">
              <p className="text-[10px] uppercase text-gold tracking-widest border-b border-white/10 pb-1">
                Select Guests
              </p>
              <div className="grid grid-cols-4 gap-1">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      setGuests(num);
                      setGuestDropdownOpen(false);
                    }}
                    className={`py-1.5 text-xs transition-colors ${
                      guests === num
                        ? 'bg-gold text-charcoal font-bold'
                        : 'bg-white/5 text-cream hover:bg-white/10'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Search Submit CTA */}
        <div>
          <button
            type="submit"
            className="w-full py-3 bg-gold hover:bg-gold-light text-charcoal font-semibold text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 group shadow-gold-glow"
          >
            <span>Check Availability</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </form>
    </div>
  );
};
