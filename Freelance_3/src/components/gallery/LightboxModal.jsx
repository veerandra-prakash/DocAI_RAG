import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export const LightboxModal = ({ isOpen, currentIndex, photos, onClose, onPrev, onNext }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !photos || photos.length === 0) return null;

  const currentPhoto = photos[currentIndex] || photos[0];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 bg-charcoal/95 backdrop-blur-2xl flex flex-col justify-between p-4 md:p-8 text-cream"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between z-10 border-b border-white/10 pb-4">
          <div className="space-y-0.5">
            <span className="text-[9px] uppercase tracking-ultra text-gold font-semibold">
              {currentPhoto.category} Portfolio
            </span>
            <h4 className="font-display text-lg text-cream font-light">{currentPhoto.title}</h4>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-xs text-cream/50 tracking-widest font-mono">
              {currentIndex + 1} / {photos.length}
            </span>
            <button
              onClick={onClose}
              className="p-2 border border-white/20 hover:border-gold hover:text-gold transition-colors focus:outline-none"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Center Main Photo Stage */}
        <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
          {/* Navigation Controls */}
          <button
            onClick={onPrev}
            className="absolute left-2 md:left-6 z-20 p-3 bg-charcoal/70 hover:bg-gold hover:text-charcoal border border-white/20 text-cream transition-all duration-300 backdrop-blur-md"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <motion.div
            key={currentPhoto.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4 }}
            className="max-h-full max-w-full flex flex-col items-center justify-center p-2"
          >
            <img
              src={currentPhoto.image}
              alt={currentPhoto.title}
              className="max-h-[72vh] max-w-[90vw] object-contain shadow-2xl border border-white/10"
            />
          </motion.div>

          <button
            onClick={onNext}
            className="absolute right-2 md:right-6 z-20 p-3 bg-charcoal/70 hover:bg-gold hover:text-charcoal border border-white/20 text-cream transition-all duration-300 backdrop-blur-md"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Footer Caption */}
        <div className="border-t border-white/10 pt-4 text-center max-w-2xl mx-auto z-10">
          <p className="text-xs text-cream/80 font-light italic leading-relaxed">
            "{currentPhoto.caption}"
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
