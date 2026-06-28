/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Check, Flame, Award, Sparkles, Star } from 'lucide-react';

interface PricingProps {
  onBookClick: () => void;
}

const PACKAGES = [
  {
    name: "Classic Grooming Combo",
    price: "₹750",
    valueText: "Worth ₹1,200",
    description: "Our signature haircut paired with precision beard styling and standard shampoo wash.",
    tag: "Everyday Elite",
    isFeatured: false,
    features: [
      "Designer Haircut by Certified Barber",
      "Beard Trim & Razor Line alignment",
      "Scalp shampoo & conditioning",
      "Soothing shoulder massage",
      "Premium finish hair gel styling"
    ]
  },
  {
    name: "Varad Royal Ritual",
    price: "₹2,900",
    valueText: "Worth ₹4,200",
    description: "An absolute head-to-toe sensory experience designed to rejuvenate and stylize.",
    tag: "MOST POPULAR",
    isFeatured: true,
    features: [
      "Designer Haircut & Custom Styling",
      "Luxury Gold Facial (60 mins)",
      "Pro-Keratin Infusion hair spa",
      "15-minute Scalp Acupressure",
      "Premium hot oil hand treatment",
      "Complimentary mocktails or coffee"
    ]
  },
  {
    name: "Party Glam & Event Glow",
    price: "₹4,800",
    valueText: "Worth ₹6,500",
    description: "Be the star of any wedding, party, or corporate event with flawless makeup and styles.",
    tag: "Bespoke Luxury",
    isFeatured: false,
    features: [
      "Flawless HD/Airbrush Party Makeup",
      "Elegant Event Hairstyling (curls/updos)",
      "Spasnail Premium Manicure",
      "Relieving Herbal Pedicure",
      "Organic facial glow pack",
      "Free styling consultation follow-up"
    ]
  }
];

export default function Pricing({ onBookClick }: PricingProps) {
  return (
    <section id="pricing" className="py-24 bg-offwhite relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold-50/50 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-beige/40 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold block">
            CURATED VALUE BUNDLES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 tracking-tight leading-tight">
            Our Signature Luxury <br />
            <span className="italic text-gold-600 font-light font-serif">Salon Rituals</span>
          </h2>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4" />
          <p className="text-charcoal-500 text-sm max-w-xl mx-auto mt-2 leading-relaxed">
            Combine our top-rated styling and therapy treatments into high-value sessions and enjoy premium pricing benefits.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PACKAGES.map((pkg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`relative bg-white rounded-2xl border flex flex-col justify-between transition-all duration-300 ${
                pkg.isFeatured
                  ? 'border-gold-500 shadow-2xl scale-102 lg:-translate-y-2'
                  : 'border-charcoal-100 hover:border-gold-500/25 hover:shadow-xl'
              }`}
            >
              {/* Popularity Badge */}
              {pkg.isFeatured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-gold-500 via-gold-600 to-gold-700 text-white text-[10px] font-black tracking-widest uppercase px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" />
                  <span>{pkg.tag}</span>
                </div>
              )}

              {/* Package Content */}
              <div className="p-8 space-y-6">
                <div className="space-y-2 text-center">
                  {!pkg.isFeatured && (
                    <span className="inline-block text-[10px] bg-beige/60 text-gold-700 px-3 py-1 rounded-full font-bold uppercase tracking-widest">
                      {pkg.tag}
                    </span>
                  )}
                  <h3 className="font-serif font-bold text-xl text-charcoal-900 pt-1">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-charcoal-500">
                    {pkg.description}
                  </p>
                </div>

                {/* Price Display */}
                <div className="text-center py-4 bg-offwhite/50 rounded-xl border border-beige/40">
                  <span className="font-serif text-4xl font-extrabold text-charcoal-900 block leading-none">
                    {pkg.price}
                  </span>
                  <div className="flex items-center justify-center gap-1.5 mt-2">
                    <span className="text-xs text-charcoal-500 line-through">
                      {pkg.valueText}
                    </span>
                    <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">
                      Save {(idx === 0) ? '37%' : (idx === 1) ? '31%' : '26%'}
                    </span>
                  </div>
                </div>

                {/* Bullet List */}
                <div className="space-y-3.5 pt-2">
                  <span className="text-[10px] font-bold text-charcoal-500 uppercase tracking-widest block border-b border-beige pb-1">
                    WHAT'S INCLUDED
                  </span>
                  <ul className="space-y-3">
                    {pkg.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 text-xs text-charcoal-800">
                        <div className="w-4 h-4 rounded-full bg-gold-50 flex items-center justify-center border border-gold-200 shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-gold-600" />
                        </div>
                        <span className="leading-tight">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Booking Button */}
              <div className="p-8 pt-0">
                <button
                  onClick={onBookClick}
                  className={`w-full py-3.5 rounded-xl font-bold text-xs tracking-wider transition-all duration-300 active:scale-[0.98] ${
                    pkg.isFeatured
                      ? 'bg-gold-500 text-charcoal-900 hover:bg-gold-600 shadow-md shadow-gold-500/10'
                      : 'bg-charcoal-900 text-gold-500 hover:bg-gold-500 hover:text-white hover:shadow-lg'
                  }`}
                >
                  RESERVE PACKAGE SLOT
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
