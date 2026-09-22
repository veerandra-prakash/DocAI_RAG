import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { roomsData } from '../data/roomsData';
import { StickyBookingPanel } from '../components/rooms/StickyBookingPanel';
import { PageBanner } from '../components/common/PageBanner';
import { Check, Users, Maximize, Eye, Bed, ArrowLeft, Shield, Sparkles } from 'lucide-react';

export const RoomDetail = () => {
  const { roomId } = useParams();
  const room = roomsData.find((r) => r.id === roomId) || roomsData[0];
  const [activeImage, setActiveImage] = useState(room.image);

  return (
    <div className="bg-cream min-h-screen pb-24">
      {/* Top Banner */}
      <PageBanner
        badge={room.category}
        title={room.name}
        subtitle={room.tagline}
        breadcrumb={room.name}
        bgImage={room.image}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-charcoal/70 hover:text-gold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Accommodations</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Left Content: Gallery + Overview + Amenities */}
          <div className="lg:col-span-8 space-y-12">
            {/* Gallery Image Display */}
            <div className="space-y-4">
              <div className="aspect-wide overflow-hidden shadow-2xl border border-sand/30 bg-charcoal">
                <motion.img
                  key={activeImage}
                  initial={{ opacity: 0.8 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  src={activeImage}
                  alt={room.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnails */}
              {room.gallery && room.gallery.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {room.gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(img)}
                      className={`aspect-wide overflow-hidden border-2 transition-all ${
                        activeImage === img ? 'border-gold scale-[0.98]' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Overview Narrative */}
            <div className="space-y-4">
              <span className="text-[10px] tracking-ultra text-gold uppercase font-semibold">
                Architecture & Comfort
              </span>
              <h2 className="font-display text-3xl font-light text-charcoal">
                Suite Overview & Architectural Concept
              </h2>
              <p className="text-xs md:text-sm text-charcoal/80 leading-relaxed font-light">
                {room.description}
              </p>
            </div>

            {/* Specifications Grid */}
            <div className="bg-cream-light border border-sand/30 p-6 md:p-8 space-y-4">
              <h3 className="font-display text-xl text-charcoal font-medium border-b border-sand/20 pb-3">
                Key Suite Specifications
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs">
                <div>
                  <span className="text-[10px] uppercase text-sand-dark block">Occupancy</span>
                  <span className="font-medium text-charcoal">{room.specifications?.occupancy || room.capacity + ' Guests'}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-sand-dark block">Total Area</span>
                  <span className="font-medium text-charcoal">{room.size}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-sand-dark block">Bed Arrangement</span>
                  <span className="font-medium text-charcoal">{room.bed}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-sand-dark block">Exterior</span>
                  <span className="font-medium text-charcoal">{room.specifications?.balcony || 'Private Terrace'}</span>
                </div>
              </div>
            </div>

            {/* Amenities Included */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-gold" />
                <h3 className="font-display text-2xl text-charcoal font-light">
                  Bespoke Inclusions & Amenities
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-charcoal/80">
                {room.amenities.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-cream-light border border-sand/20">
                    <Check className="w-4 h-4 text-gold shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Resort Policies */}
            <div className="bg-charcoal text-cream p-6 text-xs space-y-3 border-l-4 border-gold">
              <h4 className="font-display text-lg text-gold font-light">Privilege Guest Guarantees</h4>
              <p className="text-cream/70 leading-relaxed font-light">
                All Aurelia suites include 24-hour personal butler service, daily gourmet organic breakfast served on your terrace, and priority reservations at Solaria Fine Gastronomy.
              </p>
            </div>
          </div>

          {/* Sticky Booking Right Column */}
          <div className="lg:col-span-4">
            <StickyBookingPanel room={room} />
          </div>
        </div>
      </div>
    </div>
  );
};
