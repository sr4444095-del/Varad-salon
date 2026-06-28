/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceItem, ReviewItem, GalleryItem, WorkingDay } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'haircut',
    name: "Designer Haircut",
    category: 'hair',
    price: '₹500',
    duration: '30-45 mins',
    description: 'Personalized premium cut, shampoo, styling, and relaxing shoulder massage by our certified master barbers.',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'beard-trim',
    name: "Beard Trim & Sculpting",
    category: 'grooming',
    price: '₹300',
    duration: '20 mins',
    description: 'Precision trimming and razor alignment with soothing essential hot oils and cold towel treatment.',
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'shaving',
    name: "Luxury Hot Towel Shave",
    category: 'grooming',
    price: '₹250',
    duration: '30 mins',
    description: 'Traditional straight razor shave with pre-shave oil, hot towels, rich lather, and hydrating post-shave balm.',
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'hair-colour',
    name: "Global Hair Colouring",
    category: 'hair',
    price: '₹1,500',
    duration: '90 mins',
    description: 'Premium ammonia-free global colour of your choice to give your hair a deep, rich, lasting tone.',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'hair-highlights',
    name: "Signature Highlights",
    category: 'hair',
    price: '₹2,500',
    duration: '120 mins',
    description: 'Elegant multi-dimensional highlights or lowlights tailored specifically to match your skin tone and haircut.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'balayage',
    name: "Luxury Hand-painted Balayage",
    category: 'hair',
    price: '₹4,500',
    duration: '180 mins',
    description: 'French hand-painted customized highlights creating a natural, sun-kissed blended look.',
    image: 'https://images.unsplash.com/photo-1605497746445-97d1b0a9eadc?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'keratin-treatment',
    name: "Pro-Keratin Infusion Therapy",
    category: 'treatment',
    price: '₹3,500',
    duration: '150 mins',
    description: 'Smoothens, shines, and eliminates 95% of frizz, leaving hair beautifully manageable for up to 4 months.',
    image: 'https://images.unsplash.com/photo-1595853035070-59a39fe84de3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'hair-straightening',
    name: "Intense Hair Straightening & Smoothening",
    category: 'treatment',
    price: '₹4,000',
    duration: '180 mins',
    description: 'Transform frizzy, curly hair into ultra-sleek, pin-straight hair with nourishing moisture lock protection.',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'hair-treatments',
    name: "Deep Nourishing Hair Spa",
    category: 'treatment',
    price: '₹1,500',
    duration: '60 mins',
    description: 'Repair damaged strands with our luxury dynamic steam mask, scalp detox, and therapeutic head massage.',
    image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'blow-dry',
    name: "Premium Blow Dry & Volume Boost",
    category: 'hair',
    price: '₹600',
    duration: '30 mins',
    description: 'Shampoo wash followed by bouncy, voluminous blow-drying and setting for any evening out.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'hairstyling',
    name: "Event Hairstyling",
    category: 'hair',
    price: '₹800',
    duration: '40 mins',
    description: 'Luxurious updos, curls, beachy waves, or poker-straight styles handcrafted for your special parties.',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'shampoo-conditioning',
    name: "Scalp Massage & Shampoo Set",
    category: 'treatment',
    price: '₹400',
    duration: '25 mins',
    description: 'Clarifying rinse with premium luxury salon shampoo paired with a soothing 10-minute scalp acupressure session.',
    image: 'https://images.unsplash.com/photo-1595853035070-59a39fe84de3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'facial',
    name: "Luxury Gold Facial",
    category: 'spa',
    price: '₹1,800',
    duration: '60 mins',
    description: 'Premium multi-step facial utilizing 24k gold leaf serum, deep exfoliation, face massage, and peel mask.',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'makeup',
    name: "Party Glam Makeup",
    category: 'bridal',
    price: '₹3,000',
    duration: '75 mins',
    description: 'Flawless HD/Airbrush makeup tailored beautifully to make you glow and stand out at any event or party.',
    image: 'https://images.unsplash.com/photo-1481988535861-271139e0646c?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'bridal-services',
    name: "Royal Bridal Makeover",
    category: 'bridal',
    price: '₹12,000',
    duration: '240 mins',
    description: 'Comprehensive luxury bridal services including makeup, hairstyle, saree/lehenga draping, and pre-bridal glow prep.',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de215f?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'manicure',
    name: "Spasnail Premium Manicure",
    category: 'spa',
    price: '₹800',
    duration: '45 mins',
    description: 'Hand soak, scrub, nail shaping, cuticle therapy, ultra-rich oil massage, and optional luxury polish.',
    image: 'https://images.unsplash.com/photo-1604654894610-df4906b1850d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'pedicure',
    name: "Relieving Herbal Pedicure",
    category: 'spa',
    price: '₹1,000',
    duration: '50 mins',
    description: 'Detoxifying warm foot bath, pumice smoothing, mineral scrub, mask, hot stone massage, and polish.',
    image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'body-waxing',
    name: "Sleek Body Waxing (Full Arms + Legs)",
    category: 'spa',
    price: '₹1,500',
    duration: '60 mins',
    description: 'Gentle honey/ricca chocolate wax for smooth hairless skin, followed by a cooling aloe vera massage.',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'massage',
    name: "Aromatherapy Stress Relief Massage",
    category: 'spa',
    price: '₹2,200',
    duration: '60 mins',
    description: 'Calming Swedish massage with organic lavender oils to melt muscular tension and restore peaceful energy.',
    image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'children-haircut',
    name: "Kids Creative Haircut",
    category: 'hair',
    price: '₹350',
    duration: '25 mins',
    description: 'Friendly, quick, and fun haircut experience for kids under 12, finished with a complimentary sweet treat.',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=600&q=80'
  }
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Aniket Deshmukh',
    role: 'Local Guide',
    rating: 5,
    text: 'Best salon in Chhatrapati Sambhajinagar! Extremely professional staff, premium products used. The Designer Haircut is worth every rupee. Sneha is highly skilled.',
    date: '3 days ago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    service: 'Designer Haircut'
  },
  {
    id: 'rev-2',
    name: 'Pooja Kulkarni',
    role: 'Verified Client',
    rating: 5,
    text: 'Loved my highlights! Sneha guided me perfectly on what colour would match my hair, and the Balayage looks very seamless. The ambiance is absolutely grand and relaxing.',
    date: '1 week ago',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    service: 'Luxury Hand-painted Balayage'
  },
  {
    id: 'rev-3',
    name: 'Varun Joshi',
    role: 'Regular Customer',
    rating: 5,
    text: 'The luxury hot towel shave is a pure meditative experience. They take their time, use excellent hot oils, and maintain extreme hygiene. Five stars to the Varad team!',
    date: '2 weeks ago',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    service: 'Luxury Hot Towel Shave'
  },
  {
    id: 'rev-4',
    name: 'Sayali Patil',
    role: 'Verified Client',
    rating: 5,
    text: 'Booked Varad Salon for my bridal makeup and pre-bridal services. Absolutely flawless look, natural and long-lasting! Highly recommend their master makeup artist.',
    date: '1 month ago',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    service: 'Royal Bridal Makeover'
  },
  {
    id: 'rev-5',
    name: 'Rohan Shinde',
    role: 'Verified Client',
    rating: 4,
    text: 'Superb beard trim and keratin infusion! The booking through the website was extremely smooth and they had my spot ready as soon as I walked in. Very clean place.',
    date: '1 month ago',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80',
    service: 'Pro-Keratin Infusion Therapy'
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'g-1',
    url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
    category: 'grooming',
    title: 'Luxury Salon Studio View'
  },
  {
    id: 'g-2',
    url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80',
    category: 'hair',
    title: 'Premium Hair Sculpting'
  },
  {
    id: 'g-3',
    url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    category: 'hair',
    title: 'Precision Styling Session'
  },
  {
    id: 'g-4',
    url: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=80',
    category: 'grooming',
    title: 'Beard Sculpting'
  },
  {
    id: 'g-5',
    url: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=800&q=80',
    category: 'spa',
    title: 'Relaxing Foot Therapy'
  },
  {
    id: 'g-6',
    url: 'https://images.unsplash.com/photo-1604654894610-df4906b1850d?auto=format&fit=crop&w=800&q=80',
    category: 'spa',
    title: 'Bespoke Nail Artistry'
  },
  {
    id: 'g-7',
    url: 'https://images.unsplash.com/photo-1594744803329-e58b31de215f?auto=format&fit=crop&w=800&q=80',
    category: 'bridal',
    title: 'Royal Bridal Glow Prep'
  },
  {
    id: 'g-8',
    url: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=800&q=80',
    category: 'spa',
    title: 'Stress Relief Massage Therapy'
  }
];

export const WORKING_HOURS_DATA: WorkingDay[] = [
  { day: 'Monday', hours: '9:00 AM – 9:00 PM', isClosed: false },
  { day: 'Tuesday', hours: '9:00 AM – 9:00 PM', isClosed: false },
  { day: 'Wednesday', hours: '9:00 AM – 9:00 PM', isClosed: false },
  { day: 'Thursday', hours: '9:00 AM – 9:00 PM', isClosed: false },
  { day: 'Friday', hours: '9:00 AM – 9:00 PM', isClosed: false },
  { day: 'Saturday', hours: '9:00 AM – 9:00 PM', isClosed: false },
  { day: 'Sunday', hours: '9:00 AM – 9:00 PM', isClosed: false }
];
