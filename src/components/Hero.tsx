/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Star, ArrowRight, Smartphone, MapPin, Award, ShieldCheck } from 'lucide-react';
import heroImg from '../assets/images/varad_salon_hero_1782493156047.jpg';

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  const handleWhatsAppClick = () => {
    const message = "Hello Varad Salon! I am visiting your website and would like to ask a question about your luxury hair and grooming treatments.";
    window.open(`https://wa.me/918668299659?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-charcoal-900 overflow-hidden pt-16"
    >
      {/* Background Image with elegant parallax overlay */}
      <div className="absolute inset-0 z-0 select-none">
        <img
          src={heroImg}
          alt="Varad Salon Luxury Studio"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover scale-105 filter brightness-45 contrast-95 transform motion-safe:animate-[pulse_8s_infinite_alternate]"
        />
        {/* Soft Gold-to-Dark radial gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-charcoal-900/90 via-charcoal-900/70 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-charcoal-900/40 to-charcoal-900" />
      </div>

      {/* Hero content container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Typography, Badges, CTAs */}
        <div className="lg:col-span-7 space-y-8 text-left">
          {/* Elite Salon Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-gold-200 tracking-wider uppercase"
          >
            <Award className="w-3.5 h-3.5 text-gold-500" />
            <span>Chhatrapati Sambhajinagar’s Premier Grooming Studio</span>
          </motion.div>

          {/* Luxury Main Heading */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.1]"
            >
              Where Artistry Meets <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-200 via-gold-500 to-gold-200">
                Sophistication
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-lg text-gold-100/80 max-w-xl font-light leading-relaxed"
            >
              Step into Varad Salon. Indulge in world-class hair designs, custom balayage, intense keratin therapy, and bespoke male & female grooming services tailored specifically for your lifestyle.
            </motion.p>
          </div>

          {/* Social Proof Stats */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-6 text-sm text-white/90 border-t border-white/10 pt-6"
          >
            <div className="flex items-center gap-2">
              <div className="flex text-gold-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-500 stroke-none" />
                ))}
              </div>
              <span className="font-bold text-base">4.6</span>
              <span className="text-white/60 text-xs font-medium">(800+ Premium Reviews)</span>
            </div>
            
            <div className="h-4 w-[1px] bg-white/20 hidden sm:block" />

            <div className="flex items-center gap-1.5 text-white/80">
              <MapPin className="w-4 h-4 text-gold-500" />
              <span className="text-xs">Zambad Estate, Shreya Nagar</span>
            </div>
          </motion.div>

          {/* Call-to-action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={onBookClick}
              className="px-8 py-4 bg-gold-500 text-charcoal-900 hover:bg-gold-600 font-bold text-sm tracking-wider rounded-xl transition-all shadow-lg shadow-gold-500/20 active:scale-[0.98] flex items-center justify-center gap-2 group"
            >
              <span>BOOK PREMIUM EXPERIENCE</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={handleWhatsAppClick}
              className="px-8 py-4 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-bold text-sm tracking-wider rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <Smartphone className="w-4 h-4 text-gold-500" />
              <span>CONSULT ON WHATSAPP</span>
            </button>
          </motion.div>
        </div>

        {/* Right Column: Floating Luxury Context Cards */}
        <div className="lg:col-span-5 relative hidden lg:flex justify-center">
          {/* Card 1: Experience */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: -20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute top-[-40px] right-[20px] w-64 p-5 rounded-2xl glass-panel-dark"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-gold-500/20 flex items-center justify-center text-gold-200 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm text-white">Pure Luxury Standards</h4>
                <p className="text-xs text-white/60 mt-1 leading-relaxed">
                  Only premium international brands & fully sterilized equipment are utilized.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Artist Highlight */}
          <motion.div
            initial={{ opacity: 0, x: -30, y: 60 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute bottom-[-10px] left-[-30px] w-64 p-5 rounded-2xl glass-panel-dark"
          >
            <div className="flex items-start gap-3">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
                alt="Vivek Shinde"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover border border-gold-500"
              />
              <div>
                <h4 className="font-bold text-sm text-white font-serif">Vivek Shinde</h4>
                <p className="text-[10px] text-gold-500 font-semibold tracking-wider uppercase">Senior Barber & Stylist</p>
                <p className="text-xs text-white/60 mt-1">
                  "Every hair transformation is a bespoke sculpture."
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Down arrow element */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
        <span className="text-[10px] text-white/40 tracking-[0.2em] font-semibold uppercase mb-2">Scroll to discover</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border border-white/20 flex justify-center p-1 cursor-pointer"
          onClick={() => {
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-gold-500" />
        </motion.div>
      </div>
    </section>
  );
}
