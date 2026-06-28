/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceItem {
  id: string;
  name: string;
  category: 'hair' | 'grooming' | 'treatment' | 'spa' | 'bridal';
  price: string;
  duration: string;
  description: string;
  image: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  date: string;
  avatar: string;
  service: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  category: 'hair' | 'spa' | 'bridal' | 'grooming';
  title: string;
}

export interface WorkingDay {
  day: string;
  hours: string;
  isClosed: boolean;
}
