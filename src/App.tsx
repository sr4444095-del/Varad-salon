/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Scissors } from 'lucide-react';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import HoursAndContact from './components/HoursAndContact';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import AdminPanel from './components/AdminPanel';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);

  // Preloader timeout
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenBooking = (serviceId?: string) => {
    setSelectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setSelectedServiceId(undefined);
  };

  return (
    <div className="relative min-h-screen bg-white text-charcoal-800">
      <AnimatePresence>
        {/* Luxury Preloader */}
        {loading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 bg-charcoal-900 flex flex-col items-center justify-center text-center p-6"
          >
            <div className="space-y-6 flex flex-col items-center">
              {/* Rotating Logo */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                className="w-16 h-16 rounded-full bg-white/5 border border-gold-500/30 flex items-center justify-center text-gold-500 shadow-lg"
              >
                <Scissors className="w-8 h-8" />
              </motion.div>

              {/* Title Stagger */}
              <div className="space-y-2">
                <motion.h2
                  initial={{ tracking: '0.1em', opacity: 0 }}
                  animate={{ tracking: '0.3em', opacity: 1 }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="font-serif text-3xl font-black text-white"
                >
                  VARAD
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="text-[10px] tracking-[0.4em] text-gold-500 uppercase font-semibold"
                >
                  SALON & GROOMING STUDIO
                </motion.p>
              </div>

              {/* Minimal bar loading */}
              <div className="w-32 h-[1px] bg-white/10 relative overflow-hidden mt-4">
                <motion.div
                  initial={{ left: '-100%' }}
                  animate={{ left: '100%' }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-0 bottom-0 w-1/2 bg-gold-500"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col"
        >
          {/* Header Navigation */}
          <Navbar onBookClick={() => handleOpenBooking()} onAdminClick={() => setIsAdminOpen(true)} />

          {/* Main sections */}
          <main className="flex-col">
            {/* Hero Section */}
            <Hero onBookClick={() => handleOpenBooking()} />

            {/* About Section */}
            <About />

            {/* Why Choose Us */}
            <WhyChooseUs />

            {/* Services catalog with single service selectors */}
            <Services onServiceSelect={(id) => handleOpenBooking(id)} />

            {/* Curated Package Pricing */}
            <Pricing onBookClick={() => handleOpenBooking()} />

            {/* Lightbox masonry gallery */}
            <Gallery />

            {/* Client testimonial sliders */}
            <Reviews />

            {/* Form, details & map embed */}
            <HoursAndContact />
          </main>

          {/* Standard Footer */}
          <Footer onBookClick={() => handleOpenBooking()} />

          {/* Centralized multi-step booking engine */}
          <AnimatePresence>
            {isBookingOpen && (
              <BookingModal
                isOpen={isBookingOpen}
                onClose={handleCloseBooking}
                preSelectedServiceId={selectedServiceId}
              />
            )}
          </AnimatePresence>

          {/* Dedicated Admin Console */}
          <AnimatePresence>
            {isAdminOpen && (
              <AdminPanel
                isOpen={isAdminOpen}
                onClose={() => setIsAdminOpen(false)}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

