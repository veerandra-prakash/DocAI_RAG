import React from 'react';
import { Filter, SlidersHorizontal } from 'lucide-react';

export const RoomFilterBar = ({
  activeCategory,
  setActiveCategory,
  activeCapacity,
  setActiveCapacity,
  sortBy,
  setSortBy,
  totalResults,
}) => {
  const categories = ['All', 'Villas', 'Suites', 'Pavilions'];
  const capacities = [
    { label: 'All Guests', value: 'all' },
    { label: '2 Guests', value: '2' },
    { label: '4+ Guests', value: '4plus' },
  ];

  return (
    <div className="bg-cream-light border border-sand/30 p-6 shadow-luxury mb-12 space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-sand/20">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gold" />
          <span className="text-xs uppercase tracking-widest font-semibold text-charcoal">
            Refine Accommodations
          </span>
          <span className="text-xs text-sand-dark">({totalResults} Sanctuaries Available)</span>
        </div>

        {/* Sort Select */}
        <div className="flex items-center space-x-2 text-xs">
          <span className="text-sand-dark">Sort By:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-cream border border-sand/30 text-charcoal px-3 py-1.5 focus:border-gold focus:outline-none cursor-pointer"
          >
            <option value="featured">Featured First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="size">Largest Size</option>
          </select>
        </div>
      </div>

      {/* Filter Categories & Capacity Buttons */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Category Pills */}
        <div className="space-y-2">
          <span className="text-[10px] uppercase tracking-ultra text-sand-dark block">
            Category
          </span>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs tracking-widest uppercase transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-charcoal text-gold font-semibold shadow-md'
                    : 'bg-cream text-charcoal/80 hover:bg-sand/20 border border-sand/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Capacity Filter */}
        <div className="space-y-2">
          <span className="text-[10px] uppercase tracking-ultra text-sand-dark block">
            Occupancy
          </span>
          <div className="flex flex-wrap gap-2">
            {capacities.map((cap) => (
              <button
                key={cap.value}
                onClick={() => setActiveCapacity(cap.value)}
                className={`px-4 py-2 text-xs tracking-widest uppercase transition-all duration-300 ${
                  activeCapacity === cap.value
                    ? 'bg-gold text-charcoal font-semibold shadow-md'
                    : 'bg-cream text-charcoal/80 hover:bg-sand/20 border border-sand/20'
                }`}
              >
                {cap.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
