import React from 'react';
import { PageBanner } from '../components/common/PageBanner';
import { SectionHeading } from '../components/common/SectionHeading';
import { motion } from 'framer-motion';
import { ShieldCheck, Compass, Heart, Leaf, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export const About = () => {
  const milestones = [
    { year: '2012', title: 'The Architectural Vision', desc: 'Acquisition of the secluded cliffside headland overlooking the Aegean Sea.' },
    { year: '2016', title: 'Grand Opening', desc: 'Unveiling 18 private plunge pool villas designed with ancient travertine stone.' },
    { year: '2021', title: 'Solaria Gastronomy Launch', desc: 'Awarded Michelin Star status for sustainable sea-to-table tasting menus.' },
    { year: '2025', title: 'World’s 50 Best Hotels', desc: 'Recognized globally as the pinnacle of European boutique sanctuary hospitality.' },
  ];

  return (
    <div className="bg-cream min-h-screen pb-24">
      <PageBanner
        badge="Estate Heritage"
        title="Our Story & Philosophy"
        subtitle="Born of natural stone and azure horizons — Aurelia is a testament to understated European luxury and environmental harmony."
        breadcrumb="About"
        bgImage="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 space-y-24">
        {/* Story Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[10px] tracking-ultra text-gold uppercase font-semibold">
              The Genesis
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal font-light leading-tight">
              Understated Luxury, Rooted in Nature
            </h2>
            <div className="w-16 h-[1px] bg-gold" />
            <p className="text-xs md:text-sm text-charcoal/80 leading-relaxed font-light">
              Founded by renowned architect Nikos Vardas, Aurelia was crafted with a singular directive: to build an estate that appears as though it emerged organically from the surrounding coastal rock face.
            </p>
            <p className="text-xs md:text-sm text-charcoal/80 leading-relaxed font-light">
              Utilizing locally quarried limestone, teak wood, and native flora, every line of the resort honors the ancient spirit of Mediterranean coastal sanctuaries.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-sand/30">
              <div className="space-y-1">
                <span className="font-display text-3xl text-gold font-light">Zero Plastic</span>
                <p className="text-[10px] uppercase text-charcoal/60">Single-use Plastic Free</p>
              </div>
              <div className="space-y-1">
                <span className="font-display text-3xl text-gold font-light">100% Solar</span>
                <p className="text-[10px] uppercase text-charcoal/60">Clean Energy Microgrid</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-portrait overflow-hidden shadow-2xl border border-sand/30">
            <img
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop"
              alt="Aurelia Architecture"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Core Values Section */}
        <div className="bg-charcoal text-cream p-8 md:p-16 border border-gold/30 space-y-12">
          <SectionHeading
            dark
            badge="Pillars of Aurelia"
            title="The Core Principles of Our Hospitality"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div className="space-y-3 p-6 bg-white/5 border border-white/10">
              <Compass className="w-8 h-8 text-gold mx-auto md:mx-0" />
              <h3 className="font-display text-2xl text-cream font-light">Architectural Harmony</h3>
              <p className="text-xs text-cream/70 font-light leading-relaxed">
                Buildings integrated gently into natural rock contours, ensuring minimal visual disruption to the coast.
              </p>
            </div>

            <div className="space-y-3 p-6 bg-white/5 border border-white/10">
              <Leaf className="w-8 h-8 text-gold mx-auto md:mx-0" />
              <h3 className="font-display text-2xl text-cream font-light">Environmental Stewardship</h3>
              <p className="text-xs text-cream/70 font-light leading-relaxed">
                Desalination sea-water systems, organic farm harvesting, and zero-waste kitchen practices.
              </p>
            </div>

            <div className="space-y-3 p-6 bg-white/5 border border-white/10">
              <Heart className="w-8 h-8 text-gold mx-auto md:mx-0" />
              <h3 className="font-display text-2xl text-cream font-light">Bespoke Guest Connection</h3>
              <p className="text-xs text-cream/70 font-light leading-relaxed">
                Intuitive 24-hour butler service that respects privacy while catering seamlessly to every wish.
              </p>
            </div>
          </div>
        </div>

        {/* Milestone Timeline */}
        <div className="space-y-12">
          <SectionHeading
            badge="Our Journey"
            title="Historical Milestones"
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {milestones.map((m, idx) => (
              <div key={idx} className="bg-cream-light border border-sand/30 p-6 space-y-3">
                <span className="font-display text-4xl text-gold font-light">{m.year}</span>
                <h4 className="font-display text-xl text-charcoal font-medium">{m.title}</h4>
                <p className="text-xs text-charcoal/70 font-light">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
