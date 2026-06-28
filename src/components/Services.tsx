/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scissors, Sparkles, Star, Shield, HelpCircle, Plus, Sparkle } from 'lucide-react';
import { SERVICES_DATA } from '../data/salonData';

interface ServicesProps {
  onServiceSelect: (serviceId: string) => void;
}

const CATEGORIES = [
  { id: 'all', name: 'All Services' },
  { id: 'hair', name: 'Hair Design' },
  { id: 'grooming', name: 'Grooming & Shaves' },
  { id: 'treatment', name: 'Hair Treatments' },
  { id: 'spa', name: 'Spa & Wellness' },
  { id: 'bridal', name: 'Bridal & Makeovers' }
];

export default function Services({ onServiceSelect }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredServices = activeCategory === 'all'
    ? SERVICES_DATA
    : SERVICES_DATA.filter(service => service.category === activeCategory);

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-gold-50/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-beige/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold block">
            OUR LUXURY SERVICES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 tracking-tight leading-tight">
            Indulge in Exquisite <br />
            <span className="italic text-gold-600 font-light font-serif">Aesthetic Treatments</span>
          </h2>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4" />
          <p className="text-charcoal-500 text-sm max-w-xl mx-auto mt-2 leading-relaxed">
            Every service is executed with premier European styling protocols, sterile instruments, and natural organic blends.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? 'bg-charcoal-900 text-gold-500 shadow-md scale-105 border border-transparent'
                    : 'bg-offwhite text-charcoal-800 border border-charcoal-100 hover:border-gold-500/40 hover:bg-gold-50/50'
                }`}
              >
                {cat.id === 'all' && <Sparkle className="w-3 h-3 inline mr-1.5 -translate-y-0.5 text-gold-500" />}
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Services Grid with exit/entry animations */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => (
              <motion.div
                layout
                key={service.id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4 }}
                className="group bg-white rounded-2xl overflow-hidden border border-charcoal-100/80 hover:border-gold-500/30 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Image container with hover zoom and floating price */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-beige">
                    <img
                      src={service.image}
                      alt={service.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 filter brightness-[0.93]"
                    />
                    {/* Dark gradient vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Category Badge */}
                    <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-charcoal-900 text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full shadow-sm border border-gold-200/20">
                      {service.category}
                    </span>

                    {/* Price Tag */}
                    <div className="absolute bottom-4 right-4 bg-charcoal-900 text-gold-500 px-4 py-1.5 rounded-xl border border-gold-500/30 font-serif font-bold text-sm shadow-lg">
                      {service.price}
                    </div>
                  </div>

                  {/* Text Details */}
                  <div className="px-6 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-serif font-bold text-base text-charcoal-900 leading-snug group-hover:text-gold-700 transition-colors">
                        {service.name}
                      </h4>
                    </div>
                    <span className="text-[10px] uppercase font-semibold text-charcoal-500 tracking-wider flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                      Duration: {service.duration}
                    </span>
                    <p className="text-xs text-charcoal-500 leading-relaxed pt-1.5">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Footer book button */}
                <div className="p-6 pt-5">
                  <button
                    onClick={() => onServiceSelect(service.id)}
                    className="w-full py-3 bg-offwhite hover:bg-gold-500 group-hover:bg-charcoal-900 text-charcoal-800 hover:text-white group-hover:text-gold-500 font-semibold text-xs tracking-wider rounded-xl transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-1.5 shadow-sm border border-charcoal-100 group-hover:border-transparent"
                  >
                    <span>BOOK TREATMENT SLOT</span>
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
