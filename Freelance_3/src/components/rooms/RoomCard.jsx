import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useBooking } from '../../context/BookingContext';
import { Users, Maximize, Eye, ArrowUpRight, Bed } from 'lucide-react';

export const RoomCard = ({ room, index = 0 }) => {
  const navigate = useNavigate();
  const { setSelectedRoomId, setCurrentStep } = useBooking();

  const handleQuickBook = (e) => {
    e.preventDefault();
    setSelectedRoomId(room.id);
    setCurrentStep(1);
    navigate('/booking');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group bg-cream-light border border-sand/20 hover:border-gold/50 shadow-luxury hover:shadow-luxury-hover transition-all duration-500 flex flex-col h-full overflow-hidden"
    >
      {/* Image Container */}
      <div className="relative aspect-wide overflow-hidden bg-charcoal">
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <span className="text-[9px] uppercase tracking-ultra font-semibold text-cream bg-charcoal/80 backdrop-blur-sm border border-white/20 px-3 py-1">
            {room.category}
          </span>
          {room.featured && (
            <span className="text-[9px] uppercase tracking-ultra font-semibold text-charcoal bg-gold px-2.5 py-1">
              Signature Suite
            </span>
          )}
        </div>

        {/* Bottom Price Overlay */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-cream">
          <div>
            <p className="text-[10px] tracking-widest uppercase text-gold">From</p>
            <p className="font-display text-2xl font-light text-cream">
              ${room.price.toLocaleString()} <span className="text-xs text-cream/70 font-sans">/ night</span>
            </p>
          </div>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-6">
        <div className="space-y-3">
          <Link to={`/rooms/${room.id}`} className="group-hover:text-gold transition-colors">
            <h3 className="font-display text-2xl md:text-3xl text-charcoal font-light group-hover:text-gold transition-colors">
              {room.name}
            </h3>
          </Link>
          <p className="text-xs text-sand-dark line-clamp-2 leading-relaxed font-light">
            {room.tagline}
          </p>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-3 gap-2 py-3 border-y border-sand/20 text-[11px] text-charcoal/70">
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-gold" />
            <span>{room.capacity} Guests</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Maximize className="w-3.5 h-3.5 text-gold" />
            <span>{room.size}</span>
          </div>
          <div className="flex items-center gap-1.5 truncate">
            <Eye className="w-3.5 h-3.5 text-gold shrink-0" />
            <span className="truncate">{room.view}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3 pt-2">
          <Link
            to={`/rooms/${room.id}`}
            className="flex-1 py-3 text-center border border-charcoal/20 hover:border-gold text-charcoal hover:text-gold text-xs uppercase tracking-widest transition-all duration-300 font-medium"
          >
            Details & Gallery
          </Link>
          <button
            onClick={handleQuickBook}
            className="px-5 py-3 bg-gold hover:bg-gold-light text-charcoal font-semibold text-xs uppercase tracking-widest transition-colors flex items-center gap-1.5 shrink-0"
          >
            <span>Book</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
