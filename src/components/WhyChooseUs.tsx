/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Award, ShieldCheck, HeartHandshake, Sparkles, Coins, Star } from 'lucide-react';

const REASONS = [
  {
    icon: Award,
    title: 'Experienced Stylists',
    desc: 'Our staff consists of multi-certified professionals who undergo annual styling workshops in fashion capitals to master advanced cutting, colouring, and chemical treatment standards.'
  },
  {
    icon: Sparkles,
    title: 'Premium Products',
    desc: 'We strictly reject cheap bulk chemicals. We wash and treat your hair using world-renowned, organic, ammonia-free international brands (including L’Oréal Professionnel, Wella, and Schwarzkopf).'
  },
  {
    icon: ShieldCheck,
    title: 'Hygienic Environment',
    desc: 'Your safety is paramount. We practice absolute tool sterilization, single-use fresh towels for every single customer, and continuous sanitization of styling stations and wash basins.'
  },
  {
    icon: HeartHandshake,
    title: 'Luxury Experience',
    desc: 'Varad Salon is crafted to be a peaceful, therapeutic retreat. Enjoy soft ambient jazz, complimentary artisan coffee, high-speed Wi-Fi, and plush leather reclining chairs.'
  },
  {
    icon: Coins,
    title: 'Affordable Pricing',
    desc: 'True premium grooming shouldn’t be astronomically overpriced. We offer high-end salon work with a fully transparent pricing structure and incredible values on combo treatments.'
  },
  {
    icon: Star,
    title: 'Customer Satisfaction',
    desc: 'With a stellar 4.6 ⭐ rating from over 800+ local clients, our relationship with you doesn’t end at the door. We offer styling follow-up tips and free fringe trims.'
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 bg-offwhite relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold-50/50 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-beige/40 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold block">
            THE VARAD ADVANTAGE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 tracking-tight leading-tight">
            Setting the Benchmark in <br />
            <span className="italic text-gold-600 font-light font-serif">Aesthetic Grooming</span>
          </h2>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4" />
          <p className="text-charcoal-500 text-sm max-w-xl mx-auto mt-2 leading-relaxed">
            Discover why our clients regard us as the premier salon and spa in Chhatrapati Sambhajinagar.
          </p>
        </div>

        {/* Bento/Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group bg-white p-8 rounded-2xl border border-charcoal-100 hover:border-gold-500/30 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-gold-50 text-gold-600 flex items-center justify-center group-hover:bg-gold-500 group-hover:text-white transition-all duration-300 border border-gold-200/50">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  {/* Title */}
                  <h3 className="font-serif font-bold text-lg text-charcoal-900 leading-snug group-hover:text-gold-700 transition-colors">
                    {item.title}
                  </h3>
                  {/* Description */}
                  <p className="text-xs text-charcoal-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                
                {/* Decorative golden accent line */}
                <div className="w-0 group-hover:w-10 h-0.5 bg-gold-500 mt-6 transition-all duration-300" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
