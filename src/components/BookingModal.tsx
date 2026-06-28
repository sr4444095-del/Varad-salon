/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Check, Calendar as CalendarIcon, Clock, User, Phone, Mail, 
  Sparkles, ArrowRight, ArrowLeft, CheckCircle, Smartphone, AlertCircle, CalendarRange
} from 'lucide-react';
import { SERVICES_DATA } from '../data/salonData';
import { ServiceItem } from '../types';
import { useAuth } from '../context/AuthContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import AuthForm from './AuthForm';
import MyBookings from './MyBookings';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedServiceId?: string;
}

const STYLISTS = [
  { id: 'any', name: 'Any Stylist (Recommended)', role: 'Instant Availability', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80' },
  { id: 'vivek', name: 'Vivek Shinde', role: 'Senior Stylist & Owner', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
  { id: 'sneha', name: 'Sneha Patil', role: 'Colour & Balayage Specialist', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
  { id: 'rahul', name: 'Rahul Joshi', role: 'Master Barber & Groomer', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80' }
];

const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM',
  '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM'
];

export default function BookingModal({ isOpen, onClose, preSelectedServiceId }: BookingModalProps) {
  const { user, userProfile } = useAuth();
  
  // Tabs: 'book' | 'history'
  const [activeTab, setActiveTab] = useState<'book' | 'history'>('book');

  // Booking Steps: 1 = Services, 2 = Date & Time, 3 = Personal Info, 4 = Confirmation, 5 = Success
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<ServiceItem[]>(() => {
    if (preSelectedServiceId) {
      const match = SERVICES_DATA.find(s => s.id === preSelectedServiceId);
      return match ? [match] : [];
    }
    return [];
  });
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedStylist, setSelectedStylist] = useState(STYLISTS[0]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [bookingNote, setBookingNote] = useState('');
  
  // Secure booking ID generated once per workflow
  const [bookingId, setBookingId] = useState('');
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Sync user profile details on login
  useEffect(() => {
    if (user) {
      setCustomerName(userProfile?.name || user.displayName || '');
      setCustomerEmail(userProfile?.email || user.email || '');
      setCustomerPhone(userProfile?.phone || '');
    }
  }, [user, userProfile]);

  // Generate a steady booking ID upon opening
  useEffect(() => {
    if (isOpen && !bookingId) {
      setBookingId(`VS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);
    }
  }, [isOpen, bookingId]);

  // Reset booking state
  const resetForm = () => {
    setStep(1);
    setSelectedServices([]);
    setSelectedDate('');
    setSelectedTime('');
    setSelectedStylist(STYLISTS[0]);
    setCustomerName(userProfile?.name || user?.displayName || '');
    setCustomerPhone(userProfile?.phone || '');
    setCustomerEmail(userProfile?.email || user?.email || '');
    setBookingNote('');
    setErrors({});
    setSubmitError('');
    setBookingId(`VS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  if (!isOpen) return null;

  // Handle service toggle
  const toggleService = (service: ServiceItem) => {
    if (selectedServices.some(s => s.id === service.id)) {
      setSelectedServices(selectedServices.filter(s => s.id !== service.id));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  // Generate next 14 days for selection
  const getNextDays = () => {
    const days = [];
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    for (let i = 0; i < 14; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push({
        dayName: weekdays[date.getDay()],
        dayNum: date.getDate(),
        month: months[date.getMonth()],
        fullString: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
      });
    }
    return days;
  };

  const datesList = getNextDays();

  // Validate personal info step
  const handlePersonalInfoNext = () => {
    const errs: { [key: string]: string } = {};
    if (!customerName.trim()) errs.name = 'Please enter your full name';
    if (!customerPhone.trim()) {
      errs.phone = 'Please enter your phone number';
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(customerPhone.trim())) {
      errs.phone = 'Please enter a valid phone number';
    }
    if (customerEmail && !/\S+@\S+\.\S+/.test(customerEmail)) {
      errs.email = 'Please enter a valid email address';
    }

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
    } else {
      setErrors({});
      setStep(4);
    }
  };

  const calculateTotal = () => {
    return selectedServices.reduce((sum, service) => {
      const priceNum = parseInt(service.price.replace(/[^\d]/g, ''), 10);
      return sum + priceNum;
    }, 0);
  };

  // Submit actual booking to Firestore
  const handleCompleteBooking = async () => {
    if (!user) return;
    setIsSubmitting(true);
    setSubmitError('');
    const bookingsPath = 'bookings';

    try {
      const bookingData = {
        bookingId,
        userId: user.uid,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        customerEmail: customerEmail.trim(),
        selectedDate,
        selectedTime,
        selectedStylist: {
          id: selectedStylist.id,
          name: selectedStylist.name,
          role: selectedStylist.role,
          avatar: selectedStylist.avatar
        },
        services: selectedServices.map(s => ({
          id: s.id,
          name: s.name,
          price: s.price,
          duration: s.duration
        })),
        totalPrice: calculateTotal(),
        bookingNote: bookingNote.trim(),
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      try {
        await addDoc(collection(db, 'bookings'), bookingData);
      } catch (firestoreErr: any) {
        const isOffline = firestoreErr instanceof Error && 
          (firestoreErr.message.includes('offline') || firestoreErr.message.includes('unavailable') || firestoreErr.message.includes('network'));
        if (isOffline) {
          console.warn("Firestore offline. Booking queued locally in cache.");
          const cachedBookingsStr = localStorage.getItem(`user_bookings_${user.uid}`) || '[]';
          try {
            const cachedBookings = JSON.parse(cachedBookingsStr);
            const localBooking = {
              id: `offline_${bookingId}`,
              ...bookingData,
              createdAt: { seconds: Math.floor(Date.now() / 1000) },
              updatedAt: { seconds: Math.floor(Date.now() / 1000) }
            };
            cachedBookings.unshift(localBooking);
            localStorage.setItem(`user_bookings_${user.uid}`, JSON.stringify(cachedBookings));
          } catch (e) {}
        } else {
          throw firestoreErr;
        }
      }
      setStep(5);
    } catch (error: any) {
      console.error("Error creating booking:", error);
      setSubmitError('Failed to record appointment on server. Please try again.');
      handleFirestoreError(error, OperationType.CREATE, bookingsPath);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Redirect to WhatsApp confirmation
  const handleWhatsAppConfirm = () => {
    const total = calculateTotal();
    const servicesStr = selectedServices.map(s => `• ${s.name} (${s.price})`).join('%0A');
    const message = `Hello Varad Salon! I would like to confirm my booking:%0A%0A*Booking ID:* ${bookingId}%0A*Name:* ${customerName}%0A*Phone:* ${customerPhone}%0A*Stylist:* ${selectedStylist.name}%0A*Date:* ${selectedDate}%0A*Time:* ${selectedTime}%0A*Services:*%0A${servicesStr}%0A*Total:* ₹${total}%0A%0AThank you!`;
    window.open(`https://wa.me/918668299659?text=${message}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
      >
        {/* Tab Header */}
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center px-6 py-4 bg-offwhite border-b border-beige gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="text-gold-500 w-5 h-5" />
            <h3 className="font-serif text-xl font-semibold text-charcoal-800 tracking-wide">
              Bespoke Salon Studio
            </h3>
          </div>

          {/* Interactive Navigation Tabs */}
          <div className="flex items-center bg-charcoal-100 p-1 rounded-xl self-center sm:self-auto">
            <button
              onClick={() => setActiveTab('book')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all ${
                activeTab === 'book'
                  ? 'bg-white text-charcoal-900 shadow-sm'
                  : 'text-charcoal-600 hover:text-charcoal-900'
              }`}
            >
              Book Treatment
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all flex items-center gap-1.5 ${
                activeTab === 'history'
                  ? 'bg-white text-charcoal-900 shadow-sm'
                  : 'text-charcoal-600 hover:text-charcoal-900'
              }`}
            >
              <CalendarRange className="w-3.5 h-3.5" />
              My Appointments
            </button>
          </div>

          <button
            onClick={() => {
              resetForm();
              onClose();
            }}
            className="absolute right-4 top-4 p-1.5 rounded-full hover:bg-beige transition-colors text-charcoal-500 hover:text-charcoal-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab: History View */}
        {activeTab === 'history' && (
          <div className="flex-1 overflow-y-auto p-6">
            {user ? (
              <MyBookings />
            ) : (
              <div className="max-w-md mx-auto py-8">
                <div className="text-center mb-6">
                  <p className="text-sm text-charcoal-600">Please sign in to securely view and cancel your appointments.</p>
                </div>
                <AuthForm />
              </div>
            )}
          </div>
        )}

        {/* Tab: Booking View */}
        {activeTab === 'book' && (
          <>
            {/* Steps indicator */}
            {step < 5 && (
              <div className="px-6 py-3 bg-gold-50 border-b border-beige flex items-center justify-between overflow-x-auto text-xs md:text-sm font-medium text-charcoal-500 gap-4">
                <div className={`flex items-center gap-1.5 shrink-0 ${step >= 1 ? 'text-gold-700 font-semibold' : ''}`}>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step > 1 ? 'bg-gold-500 text-white' : 'border border-gold-500 text-gold-700'}`}>
                    {step > 1 ? <Check className="w-3 h-3" /> : '1'}
                  </span>
                  Services
                </div>
                <div className="h-[1px] bg-gold-200 flex-1 min-w-[20px]" />
                <div className={`flex items-center gap-1.5 shrink-0 ${step >= 2 ? 'text-gold-700 font-semibold' : ''}`}>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step > 2 ? 'bg-gold-500 text-white' : step === 2 ? 'border border-gold-500 text-gold-700' : 'border border-charcoal-200'}`}>
                    {step > 2 ? <Check className="w-3 h-3" /> : '2'}
                  </span>
                  Date & Time
                </div>
                <div className="h-[1px] bg-gold-200 flex-1 min-w-[20px]" />
                <div className={`flex items-center gap-1.5 shrink-0 ${step >= 3 ? 'text-gold-700 font-semibold' : ''}`}>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step > 3 ? 'bg-gold-500 text-white' : step === 3 ? 'border border-gold-500 text-gold-700' : 'border border-charcoal-200'}`}>
                    {step > 3 ? <Check className="w-3 h-3" /> : '3'}
                  </span>
                  Profile & Stylist
                </div>
                <div className="h-[1px] bg-gold-200 flex-1 min-w-[20px]" />
                <div className={`flex items-center gap-1.5 shrink-0 ${step >= 4 ? 'text-gold-700 font-semibold' : ''}`}>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 4 ? 'border border-gold-500 text-gold-700' : 'border border-charcoal-200'}`}>
                    4
                  </span>
                  Confirm
                </div>
              </div>
            )}

            {/* Content Container */}
            <div className="flex-1 overflow-y-auto p-6">
              {submitError && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              <AnimatePresence mode="wait">
                {/* STEP 1: Service Selection */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-4"
                  >
                    <div>
                      <h4 className="text-lg font-medium text-charcoal-800 font-serif">Select Luxury Services</h4>
                      <p className="text-xs text-charcoal-500">Pick as many treatments as you wish to add to your appointment.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[45vh] overflow-y-auto pr-2">
                      {SERVICES_DATA.map((service) => {
                        const isSelected = selectedServices.some(s => s.id === service.id);
                        return (
                          <div
                            key={service.id}
                            onClick={() => toggleService(service)}
                            className={`flex items-center justify-between p-3.5 rounded-xl border-2 transition-all cursor-pointer ${
                              isSelected
                                ? 'border-gold-500 bg-gold-50/50 shadow-sm'
                                : 'border-charcoal-100 hover:border-gold-200 hover:bg-offwhite'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-lg overflow-hidden bg-beige shrink-0">
                                <img
                                  src={service.image}
                                  alt={service.name}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div>
                                <h5 className="font-semibold text-sm text-charcoal-800 leading-tight">{service.name}</h5>
                                <span className="text-[11px] text-charcoal-500 block">{service.duration}</span>
                              </div>
                            </div>
                            <div className="text-right flex items-center gap-3 shrink-0">
                              <span className="font-serif font-bold text-sm text-charcoal-800">{service.price}</span>
                              <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                                isSelected ? 'bg-gold-500 border-gold-500 text-white' : 'border-charcoal-200'
                              }`}>
                                {isSelected && <Check className="w-3.5 h-3.5" />}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {selectedServices.length > 0 && (
                      <div className="p-3 bg-beige/60 rounded-xl flex justify-between items-center text-sm">
                        <span className="text-charcoal-500 font-medium">
                          Selected: <strong className="text-charcoal-800">{selectedServices.length} service(s)</strong>
                        </span>
                        <span className="font-serif font-semibold text-charcoal-800 text-base">
                          Total: <span className="text-gold-700">₹{calculateTotal().toLocaleString('en-IN')}</span>
                        </span>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* STEP 2: Date & Time */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-6"
                  >
                    <div>
                      <h4 className="text-lg font-medium text-charcoal-800 font-serif">Select Date & Time</h4>
                      <p className="text-xs text-charcoal-500">Varad Salon is open daily from 9:00 AM to 9:00 PM.</p>
                    </div>

                    {/* Dates horizontal scroll */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-charcoal-800 uppercase tracking-wider flex items-center gap-1.5">
                        <CalendarIcon className="w-4 h-4 text-gold-500" /> Choose Date
                      </label>
                      <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none">
                        {datesList.map((d, index) => {
                          const isSel = selectedDate === d.fullString;
                          return (
                            <div
                              key={index}
                              onClick={() => {
                                setSelectedDate(d.fullString);
                                setErrors({ ...errors, date: '' });
                              }}
                              className={`flex flex-col items-center justify-center min-w-[65px] h-20 rounded-xl border-2 cursor-pointer transition-all ${
                                isSel
                                  ? 'border-gold-500 bg-gold-50/50 shadow-sm'
                                  : 'border-charcoal-100 hover:border-gold-200 hover:bg-offwhite'
                              }`}
                            >
                              <span className="text-[10px] text-charcoal-500 uppercase tracking-tight">{d.dayName}</span>
                              <span className="text-lg font-bold text-charcoal-800 leading-none my-1">{d.dayNum}</span>
                              <span className="text-[10px] text-charcoal-500 font-semibold">{d.month}</span>
                            </div>
                          );
                        })}
                      </div>
                      {errors.date && <p className="text-xs text-red-500">{errors.date}</p>}
                    </div>

                    {/* Time slot grid */}
                    {selectedDate && (
                      <div className="space-y-2.5 animate-fadeIn">
                        <label className="text-xs font-semibold text-charcoal-800 uppercase tracking-wider flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-gold-500" /> Available Slots
                        </label>
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 max-h-[30vh] overflow-y-auto pr-1">
                          {TIME_SLOTS.map((time, idx) => {
                            const isSel = selectedTime === time;
                            return (
                              <div
                                key={idx}
                                onClick={() => {
                                  setSelectedTime(time);
                                  setErrors({ ...errors, time: '' });
                                }}
                                className={`py-2 px-1 text-center rounded-lg border cursor-pointer text-xs font-medium transition-all ${
                                  isSel
                                    ? 'border-gold-500 bg-gold-500 text-white shadow-sm font-bold'
                                    : 'border-charcoal-100 hover:border-gold-500 hover:bg-gold-50'
                                }`}
                              >
                                {time}
                              </div>
                            );
                          })}
                        </div>
                        {errors.time && <p className="text-xs text-red-500">{errors.time}</p>}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* STEP 3: Stylist & Account Registration */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-5"
                  >
                    {!user ? (
                      <div className="space-y-4">
                        <div className="p-3 bg-gold-50 border border-gold-200 text-gold-800 rounded-xl text-xs text-center">
                          <strong>Authentication Required:</strong> Please register or log in below to securely store your profile and track bookings.
                        </div>
                        <AuthForm />
                      </div>
                    ) : (
                      <>
                        <div className="flex justify-between items-center bg-gold-50 border border-gold-100 p-3 rounded-xl">
                          <div className="text-xs text-gold-800">
                            Logged in as <strong className="font-bold">{customerName || 'Valued Client'}</strong> ({customerPhone || 'Verified Account'})
                          </div>
                          <span className="text-[10px] bg-gold-500 text-charcoal-900 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                            Verified
                          </span>
                        </div>

                        {/* Stylist Selector */}
                        <div className="space-y-2">
                          <label className="text-xs font-semibold text-charcoal-800 uppercase tracking-wider flex items-center gap-1.5">
                            <User className="w-4 h-4 text-gold-500" /> Preferred Specialist
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                            {STYLISTS.map((sty) => {
                              const isSel = selectedStylist.id === sty.id;
                              return (
                                <div
                                  key={sty.id}
                                  onClick={() => setSelectedStylist(sty)}
                                  className={`flex items-center gap-3 p-2.5 rounded-xl border-2 cursor-pointer transition-all ${
                                    isSel
                                      ? 'border-gold-500 bg-gold-50/50'
                                      : 'border-charcoal-100 hover:border-gold-200 hover:bg-offwhite'
                                  }`}
                                >
                                  <img
                                    src={sty.avatar}
                                    alt={sty.name}
                                    referrerPolicy="no-referrer"
                                    className="w-10 h-10 rounded-full object-cover shrink-0"
                                  />
                                  <div className="min-w-0">
                                    <h5 className="font-semibold text-xs text-charcoal-800 truncate">{sty.name}</h5>
                                    <span className="text-[10px] text-charcoal-500 block truncate">{sty.role}</span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Inputs */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                          <div className="space-y-1">
                            <label className="text-xs font-semibold text-charcoal-800">Your Full Name *</label>
                            <div className="relative">
                              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-500 w-4 h-4" />
                              <input
                                type="text"
                                value={customerName}
                                onChange={(e) => {
                                  setCustomerName(e.target.value);
                                  setErrors({ ...errors, name: '' });
                                }}
                                placeholder="John Doe"
                                className={`w-full pl-9 pr-4 py-2 border rounded-xl text-sm focus:outline-none focus:ring-1 ${
                                  errors.name ? 'border-red-500 focus:ring-red-500' : 'border-charcoal-200 focus:ring-gold-500 focus:border-gold-500'
                                }`}
                              />
                            </div>
                            {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-semibold text-charcoal-800">Mobile Number *</label>
                            <div className="relative">
                              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-500 w-4 h-4" />
                              <input
                                type="tel"
                                value={customerPhone}
                                onChange={(e) => {
                                  setCustomerPhone(e.target.value);
                                  setErrors({ ...errors, phone: '' });
                                }}
                                placeholder="+91 98765 43210"
                                className={`w-full pl-9 pr-4 py-2 border rounded-xl text-sm focus:outline-none focus:ring-1 ${
                                  errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-charcoal-200 focus:ring-gold-500 focus:border-gold-500'
                                }`}
                              />
                            </div>
                            {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
                          </div>

                          <div className="space-y-1 md:col-span-2">
                            <label className="text-xs font-semibold text-charcoal-800">Email Address (Optional)</label>
                            <div className="relative">
                              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-500 w-4 h-4" />
                              <input
                                type="email"
                                value={customerEmail}
                                onChange={(e) => {
                                  setCustomerEmail(e.target.value);
                                  setErrors({ ...errors, email: '' });
                                }}
                                placeholder="john@example.com"
                                className={`w-full pl-9 pr-4 py-2 border border-charcoal-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500`}
                              />
                            </div>
                            {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                          </div>

                          <div className="space-y-1 md:col-span-2">
                            <label className="text-xs font-semibold text-charcoal-800">Special Instructions or Notes (Optional)</label>
                            <textarea
                              value={bookingNote}
                              onChange={(e) => setBookingNote(e.target.value)}
                              placeholder="Let us know if you have scalp allergies, prefer specific hair products, or have general details..."
                              rows={2}
                              className="w-full px-3 py-2 border border-charcoal-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 resize-none"
                            />
                          </div>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}

                {/* STEP 4: Confirmation / Receipt */}
                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-5"
                  >
                    <div>
                      <h4 className="text-lg font-medium text-charcoal-800 font-serif">Review Booking Receipt</h4>
                      <p className="text-xs text-charcoal-500">Confirm details before locking in your reservation at Varad Salon.</p>
                    </div>

                    <div className="bg-beige/40 rounded-2xl p-5 border border-beige grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Info list */}
                      <div className="space-y-4">
                        <div className="border-b border-beige pb-3">
                          <h5 className="text-xs uppercase tracking-wider font-semibold text-charcoal-500 mb-1">Appointment Details</h5>
                          <div className="space-y-2 text-sm text-charcoal-800">
                            <p className="flex items-center gap-2">
                              <CalendarIcon className="w-4 h-4 text-gold-500 shrink-0" />
                              <span>Date: <strong className="font-semibold">{selectedDate}</strong></span>
                            </p>
                            <p className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-gold-500 shrink-0" />
                              <span>Time slot: <strong className="font-semibold">{selectedTime}</strong></span>
                            </p>
                            <p className="flex items-center gap-2">
                              <User className="w-4 h-4 text-gold-500 shrink-0" />
                              <span>Stylist: <strong className="font-semibold">{selectedStylist.name}</strong></span>
                            </p>
                          </div>
                        </div>

                        <div>
                          <h5 className="text-xs uppercase tracking-wider font-semibold text-charcoal-500 mb-1">Your Contact Details</h5>
                          <div className="space-y-1.5 text-sm text-charcoal-800">
                            <p className="font-semibold">{customerName}</p>
                            <p className="text-xs text-charcoal-500">{customerPhone}</p>
                            {customerEmail && <p className="text-xs text-charcoal-500">{customerEmail}</p>}
                            {bookingNote && (
                              <div className="bg-white/80 p-2 rounded-lg border border-beige mt-2">
                                <span className="text-[10px] text-charcoal-500 font-semibold uppercase block">Notes</span>
                                <span className="text-xs text-charcoal-800 italic">"{bookingNote}"</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Summary receipt list */}
                      <div className="bg-white rounded-xl p-4 border border-beige flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] font-bold text-charcoal-500 uppercase tracking-widest block border-b border-beige pb-1 mb-2">
                            Varad Salon Reservation List
                          </span>
                          <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                            {selectedServices.map((s, idx) => (
                              <div key={idx} className="flex justify-between items-center text-xs">
                                <div className="min-w-0 pr-2">
                                  <span className="font-medium text-charcoal-800 truncate block">{s.name}</span>
                                  <span className="text-[10px] text-charcoal-500">{s.duration}</span>
                                </div>
                                <span className="font-semibold text-charcoal-800 shrink-0">{s.price}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="border-t border-beige pt-3 mt-4">
                          <div className="flex justify-between items-center text-sm font-semibold text-charcoal-800">
                            <span>Salon Charge</span>
                            <span>₹{calculateTotal().toLocaleString('en-IN')}</span>
                          </div>
                          <div className="flex justify-between items-center text-xs text-charcoal-500 mt-1">
                            <span>GST (Inclusive)</span>
                            <span>₹0</span>
                          </div>
                          <div className="flex justify-between items-center text-base font-bold text-charcoal-900 border-t border-dashed border-beige pt-2 mt-2">
                            <span>Total Payable</span>
                            <span className="text-gold-700">₹{calculateTotal().toLocaleString('en-IN')}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-gold-50 rounded-xl flex items-center gap-2.5 border border-gold-200">
                      <CheckCircle className="w-5 h-5 text-gold-500 shrink-0" />
                      <p className="text-xs text-gold-700 leading-tight">
                        <strong>Note:</strong> Payment is completed offline at the salon counter after service. We accept UPI, Cards, and Cash.
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* STEP 5: Success state */}
                {step === 5 && (
                  <motion.div
                    key="step5"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-8 space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-gold-50 flex items-center justify-center text-gold-500 border border-gold-200 shadow-sm">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: [0, 1.2, 1] }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                      >
                        <CheckCircle className="w-10 h-10" />
                      </motion.div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-2xl font-serif text-charcoal-800 font-bold">Appointment Confirmed!</h4>
                      <p className="text-sm text-charcoal-500 max-w-md mx-auto">
                        We have successfully registered your premium slot. Your booking ID is <strong className="text-gold-700 font-semibold tracking-wider font-mono bg-gold-50 px-2 py-0.5 rounded border border-gold-100">{bookingId}</strong>.
                      </p>
                    </div>

                    <div className="bg-beige/40 rounded-xl p-4 border border-beige w-full max-w-md text-left text-xs space-y-2.5">
                      <div className="grid grid-cols-2 gap-y-2 text-charcoal-800">
                        <div>
                          <span className="text-charcoal-500 font-semibold block uppercase text-[10px]">Client</span>
                          <span className="font-medium text-sm">{customerName}</span>
                        </div>
                        <div>
                          <span className="text-charcoal-500 font-semibold block uppercase text-[10px]">Stylist</span>
                          <span className="font-medium text-sm">{selectedStylist.name}</span>
                        </div>
                        <div>
                          <span className="text-charcoal-500 font-semibold block uppercase text-[10px]">Time & Date</span>
                          <span className="font-medium text-sm">{selectedDate} at {selectedTime}</span>
                        </div>
                        <div>
                          <span className="text-charcoal-500 font-semibold block uppercase text-[10px]">Price</span>
                          <span className="font-medium text-sm text-gold-700">₹{calculateTotal().toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
                      <button
                        onClick={handleWhatsAppConfirm}
                        className="flex-1 bg-[#25D366] hover:bg-[#20ba56] text-white py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
                      >
                        <Smartphone className="w-4 h-4" />
                        Share on WhatsApp
                      </button>
                      <button
                        onClick={() => {
                          resetForm();
                          onClose();
                        }}
                        className="flex-1 bg-charcoal-800 hover:bg-charcoal-900 text-white py-3 rounded-xl font-semibold text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
                      >
                        Close Window
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer actions for step flow */}
            {step < 5 && (
              <div className="px-6 py-4 bg-offwhite border-t border-beige flex justify-between items-center">
                {step > 1 ? (
                  <button
                    onClick={() => {
                      if (step === 3 && !user) {
                        setStep(2); // If they back out of auth, go to date/time
                      } else {
                        setStep(step - 1);
                      }
                    }}
                    className="px-4 py-2 border border-charcoal-200 text-charcoal-800 rounded-xl text-xs font-semibold hover:bg-beige transition-all flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back
                  </button>
                ) : (
                  <div />
                )}

                {step === 1 && (
                  <button
                    onClick={() => {
                      if (selectedServices.length === 0) {
                        alert('Please select at least one service before moving forward.');
                        return;
                      }
                      setStep(2);
                    }}
                    disabled={selectedServices.length === 0}
                    className={`px-5 py-2.5 bg-gold-500 hover:bg-gold-600 text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 shadow-sm active:scale-[0.98] transition-all ${
                      selectedServices.length === 0 ? 'opacity-50 cursor-not-allowed hover:bg-gold-500' : ''
                    }`}
                  >
                    Select Date & Time <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {step === 2 && (
                  <button
                    onClick={() => {
                      const errs: { [key: string]: string } = {};
                      if (!selectedDate) errs.date = 'Please pick an appointment date.';
                      if (!selectedTime) errs.time = 'Please pick a preferred time slot.';
                      
                      if (Object.keys(errs).length > 0) {
                        setErrors(errs);
                      } else {
                        setErrors({});
                        setStep(3);
                      }
                    }}
                    className="px-5 py-2.5 bg-gold-500 hover:bg-gold-600 text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 shadow-sm active:scale-[0.98] transition-all"
                  >
                    Register & Choose Stylist <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {step === 3 && user && (
                  <button
                    onClick={handlePersonalInfoNext}
                    className="px-5 py-2.5 bg-gold-500 hover:bg-gold-600 text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 shadow-sm active:scale-[0.98] transition-all"
                  >
                    Verify Receipt <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {step === 4 && (
                  <button
                    onClick={handleCompleteBooking}
                    disabled={isSubmitting}
                    className="px-6 py-2.5 bg-gold-500 hover:bg-gold-600 text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 shadow-md active:scale-[0.98] transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-1" />
                    ) : (
                      <>
                        Lock Appointment <Sparkles className="w-3.5 h-3.5 text-gold-100" />
                      </>
                    )}
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </motion.div>
    </div>
  );
}
