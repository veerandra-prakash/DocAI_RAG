import React from 'react';
import { motion } from 'framer-motion';

export const SectionHeading = ({
  badge,
  title,
  subtitle,
  align = 'center', // 'center' | 'left'
  dark = false,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : 'text-left'} space-y-3 mb-12 md:mb-16 ${className}`}
    >
      {badge && (
        <span
          className={`inline-block text-[10px] tracking-ultra uppercase font-semibold px-3 py-1 ${
            dark ? 'bg-gold/10 text-gold border border-gold/30' : 'bg-charcoal/5 text-sand-dark border border-sand/30'
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-5xl font-light tracking-wide ${
          dark ? 'text-cream' : 'text-charcoal'
        }`}
      >
        {title}
      </h2>
      <div className={`w-12 h-[1px] ${dark ? 'bg-gold' : 'bg-gold'} ${align === 'center' ? 'mx-auto' : ''}`} />
      {subtitle && (
        <p
          className={`text-xs sm:text-sm leading-relaxed max-w-xl ${
            align === 'center' ? 'mx-auto' : ''
          } ${dark ? 'text-cream/70' : 'text-charcoal/70'}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
