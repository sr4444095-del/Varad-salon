/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Scissors, MapPin, Phone, Mail, Instagram, Facebook, Youtube, Sparkle, ArrowUp } from 'lucide-react';

interface FooterProps {
  onBookClick: () => void;
}

export default function Footer({ onBookClick }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      window.scrollTo({
        top: (target as HTMLElement).offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-charcoal-900 text-white pt-16 pb-8 border-t border-white/5 relative overflow-hidden">
      {/* Soft circular glows */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/10">
        {/* Column 1: Brand Info */}
        <div className="lg:col-span-4 space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gold-500 border border-white/10">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif font-black text-xl tracking-wider block leading-none text-white">
                VARAD
              </span>
              <span className="text-[10px] tracking-[0.25em] text-gold-500 block font-semibold uppercase">
                Salon & Grooming
              </span>
            </div>
          </div>
          <p className="text-xs text-white/60 leading-relaxed max-w-sm">
            Step into Varad Salon, Chhatrapati Sambhajinagar’s premier destination for high-end grooming, custom organic colouring, advanced hair straighteners, and restorative skin aesthetics.
          </p>
          {/* Social Channels */}
          <div className="flex items-center gap-3.5 pt-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80 hover:text-gold-500 hover:bg-gold-500/10 hover:border-gold-500 transition-all duration-300"
              title="Varad Salon on Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80 hover:text-gold-500 hover:bg-gold-500/10 hover:border-gold-500 transition-all duration-300"
              title="Varad Salon on Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80 hover:text-gold-500 hover:bg-gold-500/10 hover:border-gold-500 transition-all duration-300"
              title="Varad Salon on YouTube"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="font-serif font-bold text-sm tracking-widest text-gold-500 uppercase">
            QUICK EXPLORE
          </h4>
          <ul className="space-y-2 text-xs text-white/70">
            <li>
              <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="hover:text-gold-500 transition-colors">
                Home Banner
              </a>
            </li>
            <li>
              <a href="#about" onClick={(e) => handleLinkClick(e, '#about')} className="hover:text-gold-500 transition-colors">
                The Legacy
              </a>
            </li>
            <li>
              <a href="#why-choose-us" onClick={(e) => handleLinkClick(e, '#why-choose-us')} className="hover:text-gold-500 transition-colors">
                Why Choose Us
              </a>
            </li>
            <li>
              <a href="#services" onClick={(e) => handleLinkClick(e, '#services')} className="hover:text-gold-500 transition-colors">
                Treatments
              </a>
            </li>
            <li>
              <a href="#pricing" onClick={(e) => handleLinkClick(e, '#pricing')} className="hover:text-gold-500 transition-colors">
                Combo Packages
              </a>
            </li>
            <li>
              <a href="#gallery" onClick={(e) => handleLinkClick(e, '#gallery')} className="hover:text-gold-500 transition-colors">
                Brand Gallery
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Services Shortlist */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="font-serif font-bold text-sm tracking-widest text-gold-500 uppercase">
            POPULAR TREATMENTS
          </h4>
          <ul className="space-y-2 text-xs text-white/70">
            <li className="flex items-center gap-1.5">
              <Sparkle className="w-2.5 h-2.5 text-gold-500" />
              <span>Designer Cut & Finish</span>
            </li>
            <li className="flex items-center gap-1.5">
              <Sparkle className="w-2.5 h-2.5 text-gold-500" />
              <span>Pro-Keratin Infusion Therapy</span>
            </li>
            <li className="flex items-center gap-1.5">
              <Sparkle className="w-2.5 h-2.5 text-gold-500" />
              <span>Global Colouring & Highlights</span>
            </li>
            <li className="flex items-center gap-1.5">
              <Sparkle className="w-2.5 h-2.5 text-gold-500" />
              <span>Luxury Gold Facial Refresh</span>
            </li>
            <li className="flex items-center gap-1.5">
              <Sparkle className="w-2.5 h-2.5 text-gold-500" />
              <span>Hand-painted Balayage</span>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact details */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="font-serif font-bold text-sm tracking-widest text-gold-500 uppercase">
            SALON BOOKINGS
          </h4>
          <div className="space-y-3 text-xs text-white/70">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
              <span>Chetana Tower, Darga Rd, Shreya Nagar, Chhatrapati Sambhajinagar</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-gold-500 shrink-0" />
              <a href="tel:+918668299659" className="hover:text-gold-500">
                +91 86682 99659
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-gold-500 shrink-0" />
              <span>info@varadsalon.com</span>
            </p>
          </div>
          {/* Quick Booking trigger in footer */}
          <div className="pt-2">
            <button
              onClick={onBookClick}
              className="w-full py-2 px-4 bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-bold text-xs tracking-wider rounded-xl transition-all"
            >
              BOOK APPOINTMENT NOW
            </button>
          </div>
        </div>
      </div>

      {/* Copyright row */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
        <p>© {new Date().getFullYear()} Varad Salon & Grooming Studio. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer">Terms of Service</span>
          <button
            onClick={handleScrollToTop}
            className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all active:scale-90"
            title="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
