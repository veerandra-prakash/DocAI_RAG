import React, { useState } from 'react';
import { PageBanner } from '../components/common/PageBanner';
import { SectionHeading } from '../components/common/SectionHeading';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ChevronDown, Check, Send } from 'lucide-react';

export const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      q: 'What are the official check-in and check-out times?',
      a: 'Check-in commences at 15:00, and check-out is requested by 12:00 noon. Early arrival or guaranteed late check-out can be requested through your personal butler.',
    },
    {
      q: 'How do I arrange private helicopter or airport transfers?',
      a: 'Our concierge desk handles all executive transfers. Simply provide your flight details during reservation or email concierge@aureliaresort.com.',
    },
    {
      q: 'What is the resort cancellation policy?',
      a: 'Individual bookings may be modified or cancelled without penalty up to 14 days prior to arrival. Special early bird or package terms may vary.',
    },
    {
      q: 'Can Solaria accommodate strict dietary or allergy requirements?',
      a: 'Yes, Executive Chef Julian Vane and our sommelier team cater to vegan, gluten-free, halal, and custom dietary requests with prior notice.',
    },
    {
      q: 'Are pets permitted within the resort grounds?',
      a: 'We welcome small domesticated pets (under 10kg) in designated Oceanfront Villas upon advance request.',
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-cream min-h-screen pb-24">
      <PageBanner
        badge="Connect with Us"
        title="Concierge & Location"
        subtitle="Reach out to our estate concierges for private inquiries, event reservations, or customized itinerary arrangements."
        breadcrumb="Contact"
        bgImage="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1600&auto=format&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 space-y-24">
        {/* Form & Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Info Panel */}
          <div className="lg:col-span-5 bg-charcoal text-cream border border-gold/30 p-8 space-y-8 shadow-2xl">
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-ultra text-gold font-semibold">
                Direct Touchpoints
              </span>
              <h3 className="font-display text-3xl font-light">Estate Concierge</h3>
              <p className="text-xs text-cream/70 font-light">
                Available 24 hours a day to assist with pre-arrival arrangements and private bookings.
              </p>
            </div>

            <div className="space-y-6 text-xs text-cream/80 border-y border-white/10 py-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-semibold text-cream">Resort Coordinates</h5>
                  <p className="text-cream/60">Aegean Horizon Bay, Santorini Coast 84700, Greece</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-semibold text-cream">Telephone Inquiries</h5>
                  <p className="text-cream/60">+91 9363286408</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-semibold text-cream">Electronic Correspondence</h5>
                  <p className="text-cream/60">concierge@aureliaresort.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-semibold text-cream">Reception Operating Hours</h5>
                  <p className="text-cream/60">24/7 Personal Butler & Front Desk</p>
                </div>
              </div>
            </div>

            {/* Map Mock Graphic */}
            <div className="aspect-wide bg-white/5 border border-white/10 p-4 text-center flex flex-col items-center justify-center space-y-2">
              <MapPin className="w-8 h-8 text-gold animate-bounce" />
              <span className="text-xs text-gold font-mono uppercase tracking-widest">
                GPS: 36.3932° N, 25.4615° E
              </span>
              <p className="text-[10px] text-cream/50">Helipad Access Code: HELI-AURELIA-01</p>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7 bg-cream-light border border-sand/30 p-8 md:p-10 shadow-luxury space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-ultra text-gold font-semibold">
                Electronic Inquiry
              </span>
              <h3 className="font-display text-3xl font-light text-charcoal">
                Send a Private Request
              </h3>
              <p className="text-xs text-sand-dark">
                Please complete the form below and our Guest Relations Manager will respond within 4 hours.
              </p>
            </div>

            {submitted ? (
              <div className="py-12 text-center bg-cream border border-gold/40 p-8 space-y-4">
                <div className="w-12 h-12 bg-gold text-charcoal rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-display text-2xl text-gold">Inquiry Successfully Transmitted</h4>
                <p className="text-xs text-charcoal/70">
                  Thank you for reaching out to Aurelia. A senior concierge officer has received your request and will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase text-sand-dark block mb-1">First Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Alexander"
                      className="w-full bg-cream border border-sand/30 p-3 focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase text-sand-dark block mb-1">Last Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Vane"
                      className="w-full bg-cream border border-sand/30 p-3 focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase text-sand-dark block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="alexander@domain.com"
                      className="w-full bg-cream border border-sand/30 p-3 focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase text-sand-dark block mb-1">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+44 7000 000000"
                      className="w-full bg-cream border border-sand/30 p-3 focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase text-sand-dark block mb-1">Inquiry Category</label>
                  <select className="w-full bg-cream border border-sand/30 p-3 focus:border-gold focus:outline-none">
                    <option value="reservation">Suite & Villa Reservation</option>
                    <option value="dining">Solaria Dining Table</option>
                    <option value="yacht">Private Yacht & Helicopter Charter</option>
                    <option value="events">Weddings & Private Celebrations</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase text-sand-dark block mb-1">Your Message or Requests</label>
                  <textarea
                    rows="4"
                    required
                    placeholder="Specify target dates, guest count, or special requests..."
                    className="w-full bg-cream border border-sand/30 p-3 focus:border-gold focus:outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gold hover:bg-gold-light text-charcoal font-semibold text-xs tracking-widest uppercase transition-all duration-300 shadow-gold-glow flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Concierge Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto space-y-8">
          <SectionHeading
            badge="Frequently Asked Questions"
            title="Guest Knowledge & Policies"
          />

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-cream-light border border-sand/30 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between font-display text-lg text-charcoal hover:text-gold transition-colors focus:outline-none"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gold transition-transform duration-300 ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-5 pb-5 text-xs text-charcoal/70 leading-relaxed font-light border-t border-sand/10 pt-3"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
