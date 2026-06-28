/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Smartphone, Sparkles, Scissors, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onBookClick: () => void;
  onAdminClick?: () => void;
}

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' }
];

export default function Navbar({ onBookClick, onAdminClick }: NavbarProps) {
  const { user, userProfile, logout, isAdmin } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Listen to scroll to add background blur & active sections
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      // Section tracker
      const scrollPos = window.scrollY + 120;
      for (const link of NAV_LINKS) {
        const el = document.querySelector(link.href);
        if (el) {
          const top = (el as HTMLElement).offsetTop;
          const height = (el as HTMLElement).offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(link.href.replace('#', ''));
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      window.scrollTo({
        top: (target as HTMLElement).offsetTop - 80,
        behavior: 'smooth'
      });
      setActiveSection(href.replace('#', ''));
    }
  };

  const getInitials = (nameStr: string) => {
    return nameStr
      .split(' ')
      .filter(Boolean)
      .map(n => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'U';
  };

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'py-3.5 bg-white/80 backdrop-blur-md shadow-md border-b border-gold-200/20'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center gap-2 text-charcoal-900 group"
          >
            <div className="w-10 h-10 rounded-full bg-charcoal-900 flex items-center justify-center text-gold-500 group-hover:bg-gold-500 group-hover:text-white transition-all duration-300">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif font-black text-xl tracking-wider block leading-none">
                VARAD
              </span>
              <span className="text-[10px] tracking-[0.25em] text-gold-600 block font-semibold uppercase">
                Salon & Grooming
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`text-sm tracking-wide font-medium relative py-1 transition-all hover:text-gold-500 ${
                    isActive ? 'text-gold-500' : 'text-charcoal-800'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* CTA / Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://wa.me/918668299659"
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 rounded-full transition-all"
              title="WhatsApp Quick Consultation"
            >
              <Smartphone className="w-4.5 h-4.5" />
            </a>

            {/* If Logged In, display Profile and Logout */}
            {user ? (
              <div className="flex items-center gap-3 bg-charcoal-50/80 border border-gold-200/20 py-1 pl-2.5 pr-1.5 rounded-full">
                {isAdmin && (
                  <button
                    onClick={onAdminClick}
                    className="px-3 py-1 bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-bold text-[10px] uppercase tracking-wider rounded-full transition-all cursor-pointer shadow-sm mr-1"
                  >
                    Admin Panel
                  </button>
                )}
                <span className="text-xs font-semibold text-charcoal-800 tracking-wide max-w-[100px] truncate">
                  {userProfile?.name || user.displayName || 'Client'}
                </span>
                <div 
                  onClick={onBookClick}
                  className="w-8 h-8 rounded-full bg-gold-500 text-charcoal-900 flex items-center justify-center text-xs font-black font-mono cursor-pointer hover:bg-gold-600 transition-all shadow-sm"
                  title="View Profile & Appointments"
                >
                  {getInitials(userProfile?.name || user.displayName || 'Client')}
                </div>
                <button
                  onClick={logout}
                  className="p-1.5 text-charcoal-500 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onBookClick}
                className="px-5 py-2.5 bg-charcoal-900 text-gold-500 hover:bg-gold-500 hover:text-white font-semibold text-xs tracking-wider rounded-full transition-all hover:shadow-lg active:scale-95"
              >
                SIGN IN / BOOK
              </button>
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={onBookClick}
              className="px-3.5 py-1.5 bg-gold-500 text-white font-bold text-xs rounded-full hover:bg-gold-600 transition-all shadow-sm"
            >
              {user ? 'PROFILE' : 'BOOK'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg border border-charcoal-200 hover:bg-offwhite text-charcoal-800"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="absolute right-0 top-0 bottom-0 w-4/5 max-w-[320px] bg-white p-6 shadow-2xl flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-8">
                {/* Drawer header */}
                <div className="flex justify-between items-center pb-4 border-b border-beige">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-charcoal-900 flex items-center justify-center text-gold-500">
                      <Scissors className="w-4 h-4" />
                    </div>
                    <span className="font-serif font-black text-lg tracking-wider">VARAD</span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 hover:bg-beige rounded-full"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Profile display inside drawer */}
                {user && (
                  <div className="p-3 bg-gold-50/50 rounded-xl border border-gold-200/20 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gold-500 text-charcoal-900 flex items-center justify-center text-xs font-bold font-mono">
                      {getInitials(userProfile?.name || user.displayName || 'Client')}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-charcoal-800 truncate">
                        {userProfile?.name || user.displayName || 'Client'}
                      </p>
                      <div className="flex gap-2.5 mt-1">
                        <button
                          onClick={() => {
                            setMobileMenuOpen(false);
                            onBookClick();
                          }}
                          className="text-[10px] text-gold-600 hover:underline font-semibold block"
                        >
                          My Bookings
                        </button>
                        {isAdmin && (
                          <>
                            <span className="text-charcoal-300 text-[10px]">|</span>
                            <button
                              onClick={() => {
                                setMobileMenuOpen(false);
                                if (onAdminClick) onAdminClick();
                              }}
                              className="text-[10px] text-red-600 font-bold hover:underline block font-sans"
                            >
                              Admin Panel
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Drawer Menu */}
                <div className="flex flex-col gap-5">
                  {NAV_LINKS.map((link) => {
                    const isActive = activeSection === link.href.replace('#', '');
                    return (
                      <a
                        key={link.name}
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        className={`text-base font-medium tracking-wide py-1 border-l-2 pl-3 ${
                          isActive
                            ? 'border-gold-500 text-gold-600 font-semibold'
                            : 'border-transparent text-charcoal-800'
                        }`}
                      >
                        {link.name}
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Drawer CTA buttons */}
              <div className="space-y-3 pt-6 border-t border-beige">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onBookClick();
                  }}
                  className="w-full py-3 bg-gold-500 hover:bg-gold-600 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
                >
                  <Sparkles className="w-4 h-4" /> 
                  {user ? 'My Profile & Bookings' : 'Book Appointment'}
                </button>
                {user ? (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      logout();
                    }}
                    className="w-full py-3 bg-red-50 hover:bg-red-100 text-red-600 font-bold text-sm rounded-xl flex items-center justify-center gap-2 border border-red-200 transition-all active:scale-95"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                ) : (
                  <a
                    href="tel:+918668299659"
                    className="w-full py-3 bg-charcoal-900 hover:bg-black text-gold-500 font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all text-center"
                  >
                    Call +91 86682 99659
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
