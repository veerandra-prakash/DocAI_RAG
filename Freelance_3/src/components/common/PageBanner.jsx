import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const PageBanner = ({
  badge = 'Aurelia Sanctuary',
  title,
  subtitle,
  bgImage,
  breadcrumb = 'Overview',
}) => {
  return (
    <div className="relative min-h-[50vh] md:min-h-[55vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-charcoal">
      {/* Background Image with Parallax / Scale reveal */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgImage || 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1600&auto=format&fit=crop'}
          alt={title}
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.65]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-charcoal/70" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-cream space-y-4">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center space-x-2 text-[10px] tracking-widest uppercase text-cream/70"
        >
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span className="text-gold">•</span>
          <span className="text-gold font-medium">{breadcrumb}</span>
        </motion.div>

        {/* Badge */}
        {badge && (
          <motion.span
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-block text-[9px] tracking-ultra uppercase text-gold border border-gold/40 px-3 py-1 bg-charcoal/40 backdrop-blur-sm"
          >
            {badge}
          </motion.span>
        )}

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-wide text-cream"
        >
          {title}
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-16 h-[1px] bg-gold mx-auto"
        />

        {/* Subtitle */}
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xs sm:text-sm text-cream/80 max-w-xl mx-auto font-light leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </div>
  );
};
