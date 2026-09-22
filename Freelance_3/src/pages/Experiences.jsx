import React from 'react';
import { PageBanner } from '../components/common/PageBanner';
import { experiencesData } from '../data/experiencesData';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Users, CheckCircle2, ArrowRight } from 'lucide-react';

export const Experiences = () => {
  return (
    <div className="bg-cream min-h-screen pb-24">
      <PageBanner
        badge="Curated Escapes"
        title="Resort Experiences & Excursions"
        subtitle="Unforgettable moments crafted for the discerning traveler — from private island catamarans to cliffside sound baths."
        breadcrumb="Experiences"
        bgImage="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 space-y-20">
        {experiencesData.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: idx * 0.1 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-cream-light border border-sand/30 p-6 md:p-10 shadow-luxury"
          >
            {/* Image Box */}
            <div className="lg:col-span-6 relative aspect-wide overflow-hidden shadow-xl border border-sand/20 bg-charcoal">
              <img src={exp.image} alt={exp.title} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 bg-charcoal/90 text-gold text-[9px] uppercase tracking-ultra px-3 py-1 border border-gold/30">
                {exp.category}
              </div>
            </div>

            {/* Description & Inclusions */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] tracking-ultra text-gold uppercase font-semibold">
                  Aurelia Signature Excursion
                </span>
                <h3 className="font-display text-3xl md:text-4xl text-charcoal font-light">
                  {exp.title}
                </h3>
              </div>

              <div className="flex items-center space-x-6 text-xs text-sand-dark">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-gold" />
                  <span>{exp.duration}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-gold" />
                  <span>{exp.capacity}</span>
                </div>
              </div>

              <p className="text-xs md:text-sm text-charcoal/80 leading-relaxed font-light">
                {exp.description}
              </p>

              <div className="space-y-2 border-t border-sand/20 pt-4">
                <h4 className="text-xs font-semibold text-charcoal uppercase tracking-widest">
                  Experience Inclusions
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-charcoal/70">
                  {exp.inclusions.map((inc, iIdx) => (
                    <div key={iIdx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-charcoal hover:bg-gold text-cream hover:text-charcoal font-semibold text-xs tracking-widest uppercase transition-all duration-300"
                >
                  <span>Inquire Private Experience</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
