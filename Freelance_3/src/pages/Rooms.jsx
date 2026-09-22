import React, { useState, useMemo } from 'react';
import { PageBanner } from '../components/common/PageBanner';
import { RoomFilterBar } from '../components/rooms/RoomFilterBar';
import { RoomCard } from '../components/rooms/RoomCard';
import { roomsData } from '../data/roomsData';

export const Rooms = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeCapacity, setActiveCapacity] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const filteredRooms = useMemo(() => {
    return roomsData
      .filter((room) => {
        if (activeCategory !== 'All' && room.category !== activeCategory) {
          return false;
        }
        if (activeCapacity === '2' && room.capacity !== 2) {
          return false;
        }
        if (activeCapacity === '4plus' && room.capacity < 4) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'size') return parseInt(b.size) - parseInt(a.size);
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [activeCategory, activeCapacity, sortBy]);

  return (
    <div className="bg-cream min-h-screen pb-24">
      <PageBanner
        badge="Coastal Living"
        title="Sanctuaries & Villas"
        subtitle="Discover an exquisite portfolio of private accommodations featuring teak verandas, private plunge pools, and uninterrupted Aegean vistas."
        breadcrumb="Rooms & Suites"
        bgImage="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 -mt-10 relative z-20">
        <RoomFilterBar
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          activeCapacity={activeCapacity}
          setActiveCapacity={setActiveCapacity}
          sortBy={sortBy}
          setSortBy={setSortBy}
          totalResults={filteredRooms.length}
        />

        {filteredRooms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRooms.map((room, idx) => (
              <RoomCard key={room.id} room={room} index={idx} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-cream-light border border-sand/30 space-y-4">
            <h3 className="font-display text-3xl text-charcoal">No Matching Accommodations Found</h3>
            <p className="text-xs text-sand-dark">Try clearing your filters or selecting a different category.</p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setActiveCapacity('all');
                setSortBy('featured');
              }}
              className="px-6 py-2.5 bg-gold text-charcoal font-semibold text-xs tracking-widest uppercase"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
