/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote, Star, Users } from 'lucide-react';
import { REVIEWS_DATA } from '../data/salonData';

export default function Reviews() {
  const [index, setIndex] = useState(0);

  const handlePrev = () => {
    setIndex(index === 0 ? REVIEWS_DATA.length - 1 : index - 1);
  };

  const handleNext = () => {
    setIndex(index === REVIEWS_DATA.length - 1 ? 0 : index + 1);
  };

  const activeReview = REVIEWS_DATA[index];

  return (
    <section id="reviews" className="py-24 bg-offwhite relative overflow-hidden">
      {/* Background radial soft light */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gold-50/35 rounded-full blur-3xl -z-10" />

      <div className="max-w-5xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold block flex items-center justify-center gap-1.5">
            <Users className="w-4 h-4" /> CLIENT STORIES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 tracking-tight leading-tight">
            Loved By Connoisseurs of <br />
            <span className="italic text-gold-600 font-light font-serif">True Grooming</span>
          </h2>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4" />
        </div>

        {/* Testimonial slider shell */}
        <div className="relative min-h-[360px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-3xl bg-white p-8 md:p-12 rounded-3xl border border-charcoal-100 shadow-xl relative"
            >
              {/* Giant quote decorator */}
              <Quote className="absolute top-6 left-6 md:top-8 md:left-8 w-16 h-16 text-gold-100/40 shrink-0 pointer-events-none" />

              <div className="space-y-6 text-center relative z-10">
                {/* Stars */}
                <div className="flex justify-center text-gold-500">
                  {[...Array(activeReview.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold-500 stroke-none" />
                  ))}
                </div>

                {/* Testimonial Quote Text */}
                <p className="font-serif italic text-base sm:text-xl md:text-2xl text-charcoal-800 leading-relaxed max-w-2xl mx-auto px-4">
                  "{activeReview.text}"
                </p>

                {/* Service Tag */}
                <div className="inline-block px-3 py-1 bg-gold-50 text-gold-700 rounded-full text-[10px] font-black uppercase tracking-wider border border-gold-200/20">
                  Service Taken: {activeReview.service}
                </div>

                {/* Client Bio */}
                <div className="flex flex-col items-center gap-1 pt-4 border-t border-beige max-w-xs mx-auto">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gold-500 bg-beige mb-1">
                    <img
                      src={activeReview.avatar}
                      alt={activeReview.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="font-bold text-sm text-charcoal-900 leading-none">{activeReview.name}</h4>
                  <span className="text-[10px] font-semibold text-charcoal-500 uppercase tracking-widest">{activeReview.role}</span>
                  <span className="text-[10px] text-charcoal-400 mt-0.5">{activeReview.date}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-0 md:-left-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white border border-charcoal-200/50 hover:border-gold-500 hover:text-gold-600 hover:shadow-lg flex items-center justify-center text-charcoal-800 shadow transition-all duration-200 active:scale-90"
            title="Previous Review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 md:-right-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white border border-charcoal-200/50 hover:border-gold-500 hover:text-gold-600 hover:shadow-lg flex items-center justify-center text-charcoal-800 shadow transition-all duration-200 active:scale-90"
            title="Next Review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Indicator Bullets */}
        <div className="flex justify-center items-center gap-2 mt-8">
          {REVIEWS_DATA.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === index ? 'w-6 bg-gold-500' : 'w-2 bg-charcoal-200 hover:bg-gold-200'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
