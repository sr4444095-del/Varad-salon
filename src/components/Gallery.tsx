/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, X, ChevronLeft, ChevronRight, Maximize2, Sparkles } from 'lucide-react';
import { GALLERY_DATA } from '../data/salonData';

const FILTERS = [
  { id: 'all', name: 'All Works' },
  { id: 'hair', name: 'Hair styling' },
  { id: 'grooming', name: 'Beard & Shave' },
  { id: 'spa', name: 'Nails & Wellness' },
  { id: 'bridal', name: 'Bridal Makeovers' }
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = activeFilter === 'all'
    ? GALLERY_DATA
    : GALLERY_DATA.filter(item => item.category === activeFilter);

  const handleOpenLightbox = (itemId: string) => {
    // Find index inside the CURRENT filtered list to allow seamless prev/next
    const index = filteredItems.findIndex(item => item.id === itemId);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-80 h-80 bg-gold-50/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-beige/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold block">
            OUR BRAND PORTFOLIO
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 tracking-tight leading-tight">
            Our Masterful Visual <br />
            <span className="italic text-gold-600 font-light font-serif">Artistry Showcase</span>
          </h2>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4" />
          <p className="text-charcoal-500 text-sm max-w-xl mx-auto mt-2 leading-relaxed">
            Real photos capturing the meticulous cuts, flawless hair highlights, bridal transitions, and tranquil spa hours.
          </p>
        </div>

        {/* Gallery filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {FILTERS.map(filter => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                onClick={() => {
                  setActiveFilter(filter.id);
                  setLightboxIndex(null); // close lightbox on filter switch to prevent bounds issue
                }}
                className={`px-4.5 py-2 rounded-full text-xs font-semibold tracking-wide uppercase transition-all duration-300 ${
                  isActive
                    ? 'bg-charcoal-900 text-gold-500 shadow-md scale-105'
                    : 'bg-offwhite text-charcoal-800 border border-charcoal-100 hover:border-gold-500/30'
                }`}
              >
                {filter.name}
              </button>
            );
          })}
        </div>

        {/* Grid portfolio */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => handleOpenLightbox(item.id)}
                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer bg-beige border border-charcoal-100 shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 filter brightness-95 group-hover:brightness-90"
                />

                {/* Overlapping luxury info mask */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 via-charcoal-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5" />

                <div className="absolute inset-0 p-5 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
                  <span className="text-[9px] uppercase tracking-wider text-gold-500 font-bold">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-white font-bold text-sm tracking-wide mt-1">
                    {item.title}
                  </h4>
                  <div className="flex items-center gap-1.5 text-white/50 text-[10px] font-semibold mt-2 border-t border-white/10 pt-2">
                    <Maximize2 className="w-3.5 h-3.5 text-gold-500" />
                    <span>View Fullscreen</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal Carousel Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4 select-none"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Main Lightbox Frame */}
            <div
              className="relative max-w-4xl w-full flex flex-col items-center gap-4"
              onClick={e => e.stopPropagation()}
            >
              {/* Image with subtle slide entry animation */}
              <div className="relative aspect-[4/3] max-h-[70vh] w-full bg-charcoal-900 rounded-xl overflow-hidden border border-white/10">
                <motion.img
                  key={lightboxIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  src={filteredItems[lightboxIndex].url}
                  alt={filteredItems[lightboxIndex].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Caption info below */}
              <div className="text-center text-white space-y-1">
                <span className="text-[10px] font-black tracking-widest text-gold-500 uppercase flex items-center justify-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  {filteredItems[lightboxIndex].category}
                </span>
                <h3 className="font-serif text-lg font-semibold">
                  {filteredItems[lightboxIndex].title}
                </h3>
                <span className="text-xs text-white/40 font-mono">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>

              {/* Carousel navigation controls */}
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all hidden md:block"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all hidden md:block"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Mobile Swipe hints */}
              <div className="md:hidden flex gap-4 mt-2">
                <button
                  onClick={handlePrev}
                  className="py-1 px-4 rounded-lg bg-white/10 text-white text-xs"
                >
                  Prev
                </button>
                <button
                  onClick={handleNext}
                  className="py-1 px-4 rounded-lg bg-white/10 text-white text-xs"
                >
                  Next
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
