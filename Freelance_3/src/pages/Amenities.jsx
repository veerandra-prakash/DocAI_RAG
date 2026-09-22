import React from 'react';
import { PageBanner } from '../components/common/PageBanner';
import { SectionHeading } from '../components/common/SectionHeading';
import { amenitiesData } from '../data/amenitiesData';
import { motion } from 'framer-motion';
import { Waves, Sparkles, Sun, UserCheck, Dumbbell, Compass, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const iconMap = {
  Waves: Waves,
  Sparkles: Sparkles,
  Sun: Sun,
  UserCheck: UserCheck,
  Dumbbell: Dumbbell,
  Compass: Compass,
};

export const Amenities = () => {
  return (
    <div className="bg-cream min-h-screen pb-24">
      <PageBanner
        badge="World-Class Facilities"
        title="Sanctuary Amenities & Privileges"
        subtitle="Immerse yourself in infinite ocean pools, private pebble beaches, and uncompromised personal butler hospitality."
        breadcrumb="Amenities"
        bgImage="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <SectionHeading
          badge="Resort Estate"
          title="Designed for Total Wellbeing"
          subtitle="Every facility at Aurelia has been crafted with modern luxury standards, seamlessly integrated into the natural cliff landscape."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenitiesData.map((amenity, idx) => {
            const IconComp = iconMap[amenity.icon] || Sparkles;
            return (
              <motion.div
                key={amenity.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-cream-light border border-sand/30 p-8 shadow-luxury hover:border-gold/50 transition-all duration-300 flex flex-col justify-between group space-y-6"
              >
                <div className="space-y-4">
                  <div className="aspect-wide overflow-hidden border border-sand/20 relative">
                    <img
                      src={amenity.image}
                      alt={amenity.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 bg-charcoal text-gold p-2">
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>

                  <span className="text-[9px] uppercase tracking-ultra text-gold font-semibold block">
                    {amenity.category}
                  </span>
                  <h3 className="font-display text-2xl text-charcoal font-light group-hover:text-gold transition-colors">
                    {amenity.title}
                  </h3>
                  <p className="text-xs text-charcoal/70 font-light leading-relaxed">
                    {amenity.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-20 bg-charcoal text-cream p-8 md:p-12 border border-gold/30 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[10px] uppercase tracking-ultra text-gold font-semibold">
              Personalized Hospitality
            </span>
            <h3 className="font-display text-3xl font-light">
              Desire a Bespoke Concierge Request?
            </h3>
            <p className="text-xs text-cream/70 max-w-lg">
              Our 24-hour estate butler team is available prior to your arrival to arrange private helicopter transfers, custom dietary menus, and yacht charters.
            </p>
          </div>

          <Link
            to="/booking"
            className="px-8 py-4 bg-gold hover:bg-gold-light text-charcoal font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-gold-glow shrink-0 flex items-center gap-2"
          >
            <span>Book Your Sanctuary Stay</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
