import React, { useState, useMemo } from 'react';
import { PageBanner } from '../components/common/PageBanner';
import { LightboxModal } from '../components/gallery/LightboxModal';
import { galleryData } from '../data/galleryData';
import { motion } from 'framer-motion';
import { Maximize2, Filter } from 'lucide-react';

export const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const categories = ['All', 'Suites', 'Grounds', 'Dining', 'Wellness'];

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'All') return galleryData;
    return galleryData.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const openLightbox = (idx) => {
    setCurrentIndex(idx);
    setLightboxOpen(true);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredPhotos.length);
  };

  return (
    <div className="bg-cream min-h-screen pb-24">
      <PageBanner
        badge="Visual Journal"
        title="Resort Portfolio & Gallery"
        subtitle="Explore the serene architecture, azure infinity pools, and dining sanctuaries of Aurelia."
        breadcrumb="Gallery"
        bgImage="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        {/* Category Filters Bar */}
        <div className="flex items-center justify-center space-x-2 md:space-x-4 mb-12 flex-wrap gap-y-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 text-xs tracking-widest uppercase transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-charcoal text-gold font-semibold shadow-md'
                  : 'bg-cream-light text-charcoal/80 border border-sand/30 hover:border-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Asymmetric Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, idx) => {
            const isWide = photo.aspectRatio === 'wide';
            return (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onClick={() => openLightbox(idx)}
                className={`group relative overflow-hidden bg-charcoal cursor-pointer border border-sand/30 shadow-luxury ${
                  isWide ? 'md:col-span-2 aspect-wide' : 'aspect-portrait'
                }`}
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between text-cream">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] uppercase tracking-ultra font-semibold text-gold bg-charcoal/80 px-2.5 py-1 border border-gold/30">
                      {photo.category}
                    </span>
                    <div className="p-2 bg-gold text-charcoal rounded-full">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-display text-2xl font-light text-cream">{photo.title}</h4>
                    <p className="text-xs text-cream/80 font-light line-clamp-2">{photo.caption}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Component */}
      <LightboxModal
        isOpen={lightboxOpen}
        currentIndex={currentIndex}
        photos={filteredPhotos}
        onClose={() => setLightboxOpen(false)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
};
