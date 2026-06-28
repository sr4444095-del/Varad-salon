/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Award, ShieldAlert, Sparkles, Star } from 'lucide-react';

export default function About() {
  const stats = [
    { value: '15+', label: 'Years of Legacy' },
    { value: '800+', label: '5-Star Reviews' },
    { value: '20+', label: 'Luxury Services' },
    { value: '10K+', label: 'Groomed Clients' }
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-gold-50/40 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-beige/30 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column: Overlapping Luxury Image Frames */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden border-4 border-beige shadow-xl"
            >
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80"
                alt="Varad Salon Interior Styling Area"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </motion.div>

            {/* Overlapping small visual card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-8 -right-6 md:-right-8 bg-charcoal-900 text-white p-6 rounded-2xl shadow-2xl max-w-xs border border-white/10"
            >
              <div className="flex items-center gap-1.5 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-gold-500 stroke-none" />
                ))}
              </div>
              <p className="font-serif text-sm italic text-gold-100">
                "The ambiance is exceptionally royal and clean. Truly the finest grooming experience in town."
              </p>
              <span className="text-[10px] tracking-wider text-gold-500 font-bold uppercase mt-3 block">
                — ANIKET D., VERIFIED GUIDE
              </span>
            </motion.div>
          </div>

          {/* Right Column: Text Information & Stats */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] text-gold-600 font-bold block">
                The Varad Legacy
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 leading-tight">
                Crafting Individuality, <br />
                <span className="italic text-gold-600 font-light font-serif">One Masterpiece At A Time</span>
              </h2>
              <p className="text-charcoal-500 text-sm sm:text-base leading-relaxed">
                Varad Salon was established with a singular, clear vision: to introduce Chhatrapati Sambhajinagar to the ultimate height of luxury personal grooming. We combine timeless razor craft and classic barbering traditions with advanced modern hair therapies, organic hair colouring solutions, and tranquil skin spa treatments.
              </p>
              <p className="text-charcoal-500 text-sm leading-relaxed">
                Our highly-vetted team of aesthetic artists travel across major capitals to master the latest global trends in hair design, straightening, and bespoke bridal makeovers. We utilize exclusively high-end premium international styling formulations to guarantee optimal health, vitality, and shine for your scalp and skin.
              </p>
            </div>

            {/* Accent bullet features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <div className="w-9 h-9 rounded-lg bg-gold-50 flex items-center justify-center shrink-0 border border-gold-200/40">
                  <Sparkles className="w-4.5 h-4.5 text-gold-600" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-charcoal-800">Advanced Artistry</h4>
                  <p className="text-xs text-charcoal-500 mt-0.5">Sartorial cuts and styles adapted perfectly for your facial geometry.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-9 h-9 rounded-lg bg-gold-50 flex items-center justify-center shrink-0 border border-gold-200/40">
                  <Award className="w-4.5 h-4.5 text-gold-600" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-charcoal-800">100% Organic Range</h4>
                  <p className="text-xs text-charcoal-500 mt-0.5">Toxin-free, ammonia-free hair dyes and herbal skin nourishing serums.</p>
                </div>
              </div>
            </div>

            {/* Statistics Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-beige">
              {stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <h3 className="font-serif text-3xl md:text-4xl font-bold text-charcoal-900 tracking-tight">
                    <span className="text-gold-600">{stat.value}</span>
                  </h3>
                  <p className="text-[11px] font-semibold tracking-wider text-charcoal-500 uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
