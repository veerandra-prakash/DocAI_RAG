import React, { createContext, useContext, useState } from 'react';
import { roomsData } from '../data/roomsData';

const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const threeDaysLater = new Date();
  threeDaysLater.setDate(threeDaysLater.getDate() + 4);

  const [checkIn, setCheckIn] = useState(tomorrow);
  const [checkOut, setCheckOut] = useState(threeDaysLater);
  const [guests, setGuests] = useState(2);
  const [roomsCount, setRoomsCount] = useState(1);
  const [selectedRoomId, setSelectedRoomId] = useState('oceanfront-sanctuary-villa');
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);

  const [guestInfo, setGuestInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: '',
    flightNumber: '',
    dietaryRestrictions: '',
  });

  const [currentStep, setCurrentStep] = useState(1);

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 1;
    const diffTime = Math.abs(checkOut - checkIn);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const getSelectedRoom = () => {
    return roomsData.find((r) => r.id === selectedRoomId) || roomsData[0];
  };

  const calculatePricing = () => {
    const room = getSelectedRoom();
    const nights = calculateNights();
    const roomRatePerNight = room ? room.price : 1850;
    const subtotal = roomRatePerNight * nights * roomsCount;
    const discountAmount = (subtotal * promoDiscount) / 100;
    const taxableSubtotal = subtotal - discountAmount;
    const taxAmount = Math.round(taxableSubtotal * 0.12); // 12% Luxury Resort Tax
    const serviceFee = Math.round(taxableSubtotal * 0.10); // 10% Service Charge
    const grandTotal = Math.round(taxableSubtotal + taxAmount + serviceFee);

    return {
      nights,
      roomRatePerNight,
      subtotal,
      discountAmount,
      taxAmount,
      serviceFee,
      grandTotal,
    };
  };

  const applyPromoCode = (code) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'AURELIA10' || cleanCode === 'LUXURY10') {
      setPromoCode(cleanCode);
      setPromoDiscount(10);
      return { success: true, message: '10% Privilege Discount Applied!' };
    } else if (cleanCode === 'AURELIA20' || cleanCode === 'VIP20') {
      setPromoCode(cleanCode);
      setPromoDiscount(20);
      return { success: true, message: '20% Special Horizon Discount Applied!' };
    } else {
      return { success: false, message: 'Invalid promo code. Try AURELIA10 or VIP20.' };
    }
  };

  return (
    <BookingContext.Provider
      value={{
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
        promoCode,
        promoDiscount,
        applyPromoCode,
        calculateNights,
        getSelectedRoom,
        calculatePricing,
        currentStep,
        setCurrentStep,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
