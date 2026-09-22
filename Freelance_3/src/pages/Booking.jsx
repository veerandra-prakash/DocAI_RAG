import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import { useBooking } from '../context/BookingContext';
import { PageBanner } from '../components/common/PageBanner';
import { StepIndicator } from '../components/booking/StepIndicator';
import { BookingSummary } from '../components/booking/BookingSummary';
import { roomsData } from '../data/roomsData';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Users,
  Check,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Printer,
  Sparkles,
  Bed,
} from 'lucide-react';

export const Booking = () => {
  const {
    checkIn,
    setCheckIn,
    checkOut,
    setCheckOut,
    guests,
    setGuests,
    roomsCount,
    setRoomsCount,
    selectedRoomId,
    setSelectedRoomId,
    guestInfo,
    setGuestInfo,
    getSelectedRoom,
    calculatePricing,
    currentStep,
    setCurrentStep,
  } = useBooking();

  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  const selectedRoom = getSelectedRoom();
  const pricing = calculatePricing();

  const handleNextStep = (e) => {
    if (e) e.preventDefault();
    if (currentStep < 4) {
      if (currentStep === 3) {
        // Generate random luxury reservation code
        const code = 'AUR-' + Math.floor(100000 + Math.random() * 900000);
        setBookingRef(code);
        setBookingConfirmed(true);
      }
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 300, behavior: 'smooth' });
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 300, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-cream min-h-screen pb-24">
      <PageBanner
        badge="Online Reservations"
        title="Sanctuary Booking Engine"
        subtitle="Reserve your oceanfront villa or penthouse suite with personalized butler preferences."
        breadcrumb="Booking"
        bgImage="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <StepIndicator currentStep={currentStep} setStep={setCurrentStep} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Booking Form Stage */}
          <div className="lg:col-span-8 space-y-8">
            <AnimatePresence mode="wait">
              {/* STEP 1: DATES & GUESTS */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.4 }}
                  className="bg-cream-light border border-sand/30 p-6 md:p-10 shadow-luxury space-y-8"
                >
                  <div className="space-y-2 border-b border-sand/20 pb-4">
                    <span className="text-[10px] uppercase tracking-ultra text-gold font-semibold">
                      Step 01
                    </span>
                    <h3 className="font-display text-3xl font-light text-charcoal">
                      Select Stay Dates & Guests
                    </h3>
                    <p className="text-xs text-sand-dark">
                      Choose your check-in and check-out dates along with the number of guests.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Check In Date */}
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-charcoal font-semibold flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-gold" /> Check-In Date
                      </label>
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
                        dateFormat="dd MMMM yyyy"
                        inline
                      />
                    </div>

                    {/* Check Out Date */}
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-charcoal font-semibold flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-gold" /> Check-Out Date
                      </label>
                      <DatePicker
                        selected={checkOut}
                        onChange={(date) => setCheckOut(date)}
                        selectsEnd
                        startDate={checkIn}
                        endDate={checkOut}
                        minDate={checkIn || new Date()}
                        dateFormat="dd MMMM yyyy"
                        inline
                      />
                    </div>
                  </div>

                  {/* Guests & Rooms Selectors */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-sand/20">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-charcoal font-semibold flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-gold" /> Number of Guests
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full bg-cream border border-sand/30 p-3 text-xs text-charcoal focus:border-gold focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-charcoal font-semibold flex items-center gap-1.5">
                        <Bed className="w-4 h-4 text-gold" /> Number of Suites
                      </label>
                      <select
                        value={roomsCount}
                        onChange={(e) => setRoomsCount(Number(e.target.value))}
                        className="w-full bg-cream border border-sand/30 p-3 text-xs text-charcoal focus:border-gold focus:outline-none"
                      >
                        {[1, 2, 3].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? 'Suite / Villa' : 'Suites / Villas'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      onClick={handleNextStep}
                      className="px-8 py-3.5 bg-gold hover:bg-gold-light text-charcoal font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-gold-glow flex items-center gap-2"
                    >
                      <span>Proceed to Suite Selection</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: SUITE SELECTION */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.4 }}
                  className="bg-cream-light border border-sand/30 p-6 md:p-10 shadow-luxury space-y-8"
                >
                  <div className="space-y-2 border-b border-sand/20 pb-4">
                    <span className="text-[10px] uppercase tracking-ultra text-gold font-semibold">
                      Step 02
                    </span>
                    <h3 className="font-display text-3xl font-light text-charcoal">
                      Select Your Preferred Accommodation
                    </h3>
                    <p className="text-xs text-sand-dark">
                      Select from our portfolio of oceanfront sanctuaries for your chosen dates.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {roomsData.map((room) => {
                      const isSelected = selectedRoomId === room.id;
                      return (
                        <div
                          key={room.id}
                          onClick={() => setSelectedRoomId(room.id)}
                          className={`p-5 border transition-all duration-300 cursor-pointer flex flex-col md:flex-row items-center justify-between gap-6 ${
                            isSelected
                              ? 'bg-charcoal text-cream border-gold shadow-2xl'
                              : 'bg-cream text-charcoal border-sand/30 hover:border-gold/50'
                          }`}
                        >
                          <div className="flex items-center space-x-4 w-full md:w-auto">
                            <img
                              src={room.image}
                              alt={room.name}
                              className="w-24 h-24 object-cover border border-white/10 shrink-0"
                            />
                            <div className="space-y-1">
                              <span
                                className={`text-[9px] uppercase tracking-ultra font-semibold ${
                                  isSelected ? 'text-gold' : 'text-gold'
                                }`}
                              >
                                {room.category}
                              </span>
                              <h4
                                className={`font-display text-2xl font-light ${
                                  isSelected ? 'text-cream' : 'text-charcoal'
                                }`}
                              >
                                {room.name}
                              </h4>
                              <p
                                className={`text-xs max-w-md ${
                                  isSelected ? 'text-cream/70' : 'text-sand-dark'
                                }`}
                              >
                                {room.tagline}
                              </p>
                              <div
                                className={`text-[10px] font-mono pt-1 ${
                                  isSelected ? 'text-gold' : 'text-charcoal/60'
                                }`}
                              >
                                {room.size} • {room.capacity} Guests Max • {room.view}
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-row md:flex-col items-center md:items-end justify-between w-full md:w-auto border-t md:border-t-0 border-white/10 pt-3 md:pt-0">
                            <div className="text-right">
                              <span
                                className={`text-xs ${
                                  isSelected ? 'text-gold' : 'text-sand-dark'
                                }`}
                              >
                                From
                              </span>
                              <p
                                className={`font-display text-2xl font-light ${
                                  isSelected ? 'text-cream' : 'text-charcoal'
                                }`}
                              >
                                ${room.price.toLocaleString()}{' '}
                                <span className="text-xs font-sans">/ night</span>
                              </p>
                            </div>

                            <button
                              type="button"
                              className={`mt-2 px-6 py-2 text-xs uppercase tracking-widest font-semibold transition-colors ${
                                isSelected
                                  ? 'bg-gold text-charcoal'
                                  : 'bg-charcoal text-cream hover:bg-gold hover:text-charcoal'
                              }`}
                            >
                              {isSelected ? 'Selected' : 'Select Suite'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      onClick={handlePrevStep}
                      className="px-6 py-3 border border-sand/40 text-charcoal hover:text-gold text-xs uppercase tracking-widest flex items-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>

                    <button
                      onClick={handleNextStep}
                      className="px-8 py-3.5 bg-gold hover:bg-gold-light text-charcoal font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-gold-glow flex items-center gap-2"
                    >
                      <span>Proceed to Guest Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: GUEST DETAILS */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.4 }}
                  className="bg-cream-light border border-sand/30 p-6 md:p-10 shadow-luxury space-y-8"
                >
                  <div className="space-y-2 border-b border-sand/20 pb-4">
                    <span className="text-[10px] uppercase tracking-ultra text-gold font-semibold">
                      Step 03
                    </span>
                    <h3 className="font-display text-3xl font-light text-charcoal">
                      Guest Contact Information & Preferences
                    </h3>
                    <p className="text-xs text-sand-dark">
                      Provide your details to enable your personal butler to curate your itinerary.
                    </p>
                  </div>

                  <form onSubmit={handleNextStep} className="space-y-4 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase text-sand-dark block mb-1">
                          First Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={guestInfo.firstName}
                          onChange={(e) =>
                            setGuestInfo({ ...guestInfo, firstName: e.target.value })
                          }
                          placeholder="Lord / Lady / Dr."
                          className="w-full bg-cream border border-sand/30 p-3 text-charcoal focus:border-gold focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase text-sand-dark block mb-1">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={guestInfo.lastName}
                          onChange={(e) =>
                            setGuestInfo({ ...guestInfo, lastName: e.target.value })
                          }
                          placeholder="Surname"
                          className="w-full bg-cream border border-sand/30 p-3 text-charcoal focus:border-gold focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase text-sand-dark block mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={guestInfo.email}
                          onChange={(e) => setGuestInfo({ ...guestInfo, email: e.target.value })}
                          placeholder="guest@domain.com"
                          className="w-full bg-cream border border-sand/30 p-3 text-charcoal focus:border-gold focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase text-sand-dark block mb-1">
                          Telephone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={guestInfo.phone}
                          onChange={(e) => setGuestInfo({ ...guestInfo, phone: e.target.value })}
                          placeholder="+44 7911 123456"
                          className="w-full bg-cream border border-sand/30 p-3 text-charcoal focus:border-gold focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase text-sand-dark block mb-1">
                          Flight / Helicopter Arrival Number
                        </label>
                        <input
                          type="text"
                          value={guestInfo.flightNumber}
                          onChange={(e) =>
                            setGuestInfo({ ...guestInfo, flightNumber: e.target.value })
                          }
                          placeholder="e.g. BA 640 or Private Helipad"
                          className="w-full bg-cream border border-sand/30 p-3 text-charcoal focus:border-gold focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase text-sand-dark block mb-1">
                          Dietary Preferences
                        </label>
                        <input
                          type="text"
                          value={guestInfo.dietaryRestrictions}
                          onChange={(e) =>
                            setGuestInfo({ ...guestInfo, dietaryRestrictions: e.target.value })
                          }
                          placeholder="e.g. Vegan, Gluten-Free, Organic"
                          className="w-full bg-cream border border-sand/30 p-3 text-charcoal focus:border-gold focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase text-sand-dark block mb-1">
                        Special Butler & Itinerary Requests
                      </label>
                      <textarea
                        rows="3"
                        value={guestInfo.specialRequests}
                        onChange={(e) =>
                          setGuestInfo({ ...guestInfo, specialRequests: e.target.value })
                        }
                        placeholder="Mention any anniversary celebrations, spa preferences, or champagne choices..."
                        className="w-full bg-cream border border-sand/30 p-3 text-charcoal focus:border-gold focus:outline-none"
                      ></textarea>
                    </div>

                    <div className="flex justify-between pt-4">
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        className="px-6 py-3 border border-sand/40 text-charcoal hover:text-gold text-xs uppercase tracking-widest flex items-center gap-2"
                      >
                        <ArrowLeft className="w-4 h-4" /> Back
                      </button>

                      <button
                        type="submit"
                        className="px-8 py-3.5 bg-gold hover:bg-gold-light text-charcoal font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-gold-glow flex items-center gap-2"
                      >
                        <span>Confirm Reservation</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* STEP 4: CONFIRMATION SCREEN */}
              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="bg-charcoal text-cream border border-gold p-8 md:p-12 shadow-2xl space-y-8 text-center md:text-left"
                >
                  <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-white/10 pb-6">
                    <div className="space-y-2">
                      <span className="text-[10px] uppercase tracking-ultra text-gold font-semibold flex items-center gap-1.5 justify-center md:justify-start">
                        <CheckCircle2 className="w-4 h-4 text-gold" /> Guaranteed Sanctuary Reservation
                      </span>
                      <h3 className="font-display text-3xl md:text-4xl text-cream font-light">
                        Reservation Confirmed
                      </h3>
                      <p className="text-xs text-cream/70 font-light">
                        Thank you, {guestInfo.firstName || 'Valued Guest'} {guestInfo.lastName}. Your stay at Aurelia has been registered.
                      </p>
                    </div>

                    <div className="bg-white/5 border border-gold/40 p-4 text-center">
                      <span className="text-[9px] uppercase tracking-widest text-gold block">
                        Reservation Reference
                      </span>
                      <span className="font-mono text-2xl font-bold text-cream tracking-widest">
                        {bookingRef || 'AUR-982410'}
                      </span>
                    </div>
                  </div>

                  {/* Confirmed Details Breakdown */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs text-cream/80">
                    <div className="space-y-3 bg-white/5 p-6 border border-white/10">
                      <h4 className="font-display text-xl text-gold">Accommodation Details</h4>
                      <p className="text-sm font-semibold text-cream">{selectedRoom.name}</p>
                      <p className="text-cream/60">{selectedRoom.category} • {selectedRoom.view}</p>
                      <div className="pt-2 border-t border-white/10 space-y-1">
                        <p>Check-In: <span className="text-gold">{checkIn?.toLocaleDateString()}</span></p>
                        <p>Check-Out: <span className="text-gold">{checkOut?.toLocaleDateString()}</span></p>
                        <p>Duration: <span className="text-gold">{pricing.nights} Nights</span></p>
                        <p>Occupancy: <span className="text-gold">{guests} Guests</span></p>
                      </div>
                    </div>

                    <div className="space-y-3 bg-white/5 p-6 border border-white/10">
                      <h4 className="font-display text-xl text-gold">Guest Record & Contact</h4>
                      <p>Name: <span className="text-cream">{guestInfo.firstName} {guestInfo.lastName}</span></p>
                      <p>Email: <span className="text-cream">{guestInfo.email || 'concierge@guest.com'}</span></p>
                      <p>Phone: <span className="text-cream">{guestInfo.phone || '+91 9363286408'}</span></p>
                      {guestInfo.flightNumber && (
                        <p>Arrival: <span className="text-cream">{guestInfo.flightNumber}</span></p>
                      )}
                      {guestInfo.specialRequests && (
                        <p>Notes: <span className="text-cream italic">"{guestInfo.specialRequests}"</span></p>
                      )}
                    </div>
                  </div>

                  {/* Pricing Total Summary Box */}
                  <div className="p-6 bg-gold/10 border border-gold/40 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
                    <div>
                      <span className="text-[10px] uppercase text-gold font-semibold block">
                        Calculated Reservation Value
                      </span>
                      <p className="text-cream/70">
                        Includes ${pricing.subtotal.toLocaleString()} room rate + 22% taxes & service fees.
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-display text-4xl text-gold font-light">
                        ${pricing.grandTotal.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                    <button
                      onClick={() => window.print()}
                      className="px-6 py-3 border border-white/20 hover:border-gold text-cream hover:text-gold text-xs uppercase tracking-widest flex items-center gap-2"
                    >
                      <Printer className="w-4 h-4" /> Print / Save Voucher
                    </button>

                    <button
                      onClick={() => {
                        setCurrentStep(1);
                        setBookingConfirmed(false);
                      }}
                      className="px-8 py-3.5 bg-gold text-charcoal font-semibold text-xs uppercase tracking-widest hover:bg-gold-light"
                    >
                      Make Another Booking
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Summary Sidebar */}
          <div className="lg:col-span-4">
            <BookingSummary />
          </div>
        </div>
      </div>
    </div>
  );
};
