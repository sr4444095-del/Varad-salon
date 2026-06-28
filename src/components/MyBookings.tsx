/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { collection, query, where, getDocs, updateDoc, doc, serverTimestamp, onSnapshot } from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { Calendar, Clock, User, Sparkles, CheckCircle2, AlertTriangle, XCircle, RefreshCw, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface BookingRecord {
  id: string;
  bookingId: string;
  userId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  selectedDate: string;
  selectedTime: string;
  selectedStylist: { id: string; name: string; role: string; avatar: string };
  services: { id: string; name: string; price: string; duration: string }[];
  totalPrice: number;
  bookingNote?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  createdAt: any;
  updatedAt: any;
}

export default function MyBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      setBookings([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const bookingsPath = 'bookings';
    const q = query(
      collection(db, bookingsPath),
      where('userId', '==', user.uid)
    );

    // Set up real-time listener conforming to the skill callback error guidelines
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const records: BookingRecord[] = [];
      snapshot.forEach((document) => {
        records.push({
          id: document.id,
          ...document.data()
        } as BookingRecord);
      });
      
      // Sort in-memory to prevent requiring composite indexes in Firestore
      records.sort((a, b) => {
        const timeA = a.createdAt?.seconds || 0;
        const timeB = b.createdAt?.seconds || 0;
        return timeB - timeA;
      });

      setBookings(records);
      setLoading(false);
      
      // Cache bookings locally for offline resilience
      localStorage.setItem(`user_bookings_${user.uid}`, JSON.stringify(records));
    }, (error) => {
      const isOffline = error instanceof Error && 
        (error.message.includes('offline') || error.message.includes('unavailable') || error.message.includes('network'));
      
      if (isOffline) {
        console.warn("Bookings listener offline, loading from local cache:", error.message);
        const cached = localStorage.getItem(`user_bookings_${user.uid}`);
        if (cached) {
          try {
            setBookings(JSON.parse(cached));
          } catch (e) {
            // ignore JSON parse error
          }
        }
        setLoading(false);
      } else {
        handleFirestoreError(error, OperationType.GET, bookingsPath);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [user]);

  const handleCancelBooking = async (id: string, docId: string) => {
    if (!confirm('Are you sure you want to cancel this salon appointment?')) return;
    setCancellingId(id);
    const bookingsPath = `bookings/${docId}`;
    try {
      const docRef = doc(db, 'bookings', docId);
      await updateDoc(docRef, {
        status: 'cancelled',
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, bookingsPath);
    } finally {
      setCancellingId(null);
    }
  };

  const getStatusBadge = (status: BookingRecord['status']) => {
    switch (status) {
      case 'confirmed':
        return (
          <span className="inline-flex items-center gap-1 py-1 px-2.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" /> Confirmed
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1 py-1 px-2.5 rounded-full text-xs font-semibold bg-red-50 text-red-600 border border-red-200">
            <XCircle className="w-3.5 h-3.5" /> Cancelled
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 py-1 px-2.5 rounded-full text-xs font-semibold bg-charcoal-100 text-charcoal-700 border border-charcoal-300">
            <CheckCircle2 className="w-3.5 h-3.5" /> Completed
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 py-1 px-2.5 rounded-full text-xs font-semibold bg-gold-50 text-gold-700 border border-gold-200">
            <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" /> Pending
          </span>
        );
    }
  };

  if (!user) {
    return (
      <div className="text-center py-10 space-y-3">
        <AlertTriangle className="w-10 h-10 text-gold-500 mx-auto" />
        <h5 className="font-serif font-bold text-lg text-charcoal-800">Please Sign In</h5>
        <p className="text-xs text-charcoal-500 max-w-sm mx-auto">You must be logged in to view your luxury appointment history.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center pb-2 border-b border-beige">
        <div>
          <h4 className="text-lg font-medium font-serif text-charcoal-800 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gold-500" />
            Your Salon Appointments
          </h4>
          <p className="text-xs text-charcoal-500">Track and manage your scheduled styling sessions.</p>
        </div>
        <span className="text-xs font-bold font-mono px-2 py-1 bg-charcoal-50 rounded-lg text-charcoal-600">
          Total: {bookings.length}
        </span>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-16 space-y-3">
          <span className="w-8 h-8 border-4 border-gold-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs text-charcoal-500">Retrieving secure schedule...</span>
        </div>
      ) : bookings.length === 0 ? (
        <div className="text-center py-12 bg-beige/10 rounded-2xl border border-dashed border-beige/60 space-y-3">
          <div className="w-12 h-12 rounded-full bg-gold-50 border border-gold-100 flex items-center justify-center mx-auto text-gold-500">
            <Sparkles className="w-5 h-5" />
          </div>
          <h5 className="font-serif font-semibold text-charcoal-800">No appointments found</h5>
          <p className="text-xs text-charcoal-500 max-w-sm mx-auto">
            You haven't scheduled any styling sessions yet. Book your first custom treatment to begin!
          </p>
        </div>
      ) : (
        <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-1">
          {bookings.map((booking) => {
            const isCancelable = booking.status === 'pending' || booking.status === 'confirmed';
            return (
              <motion.div
                key={booking.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl border border-beige p-5 hover:shadow-md transition-all space-y-4 relative overflow-hidden"
              >
                {/* Soft glow accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full blur-2xl" />

                <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-3">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono bg-charcoal-50 px-2 py-0.5 rounded border border-charcoal-150 text-charcoal-600">
                      ID: {booking.bookingId}
                    </span>
                    <h5 className="font-serif font-bold text-base text-charcoal-800 pt-1">
                      {booking.services.map(s => s.name).join(', ')}
                    </h5>
                  </div>
                  <div className="shrink-0">
                    {getStatusBadge(booking.status)}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-charcoal-600 bg-beige/30 p-3.5 rounded-xl border border-beige/60">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gold-500 shrink-0" />
                    <span>Date: <strong className="font-semibold text-charcoal-800">{booking.selectedDate}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gold-500 shrink-0" />
                    <span>Time: <strong className="font-semibold text-charcoal-800">{booking.selectedTime}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gold-500 shrink-0" />
                    <span>Stylist: <strong className="font-semibold text-charcoal-800">{booking.selectedStylist.name}</strong></span>
                  </div>
                </div>

                {booking.bookingNote && (
                  <div className="text-xs bg-offwhite p-3 rounded-lg border border-beige italic text-charcoal-500">
                    "{booking.bookingNote}"
                  </div>
                )}

                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-beige pt-3">
                  <span className="text-sm font-semibold text-charcoal-800 font-serif">
                    Total Charge: <span className="text-gold-700 font-bold">₹{booking.totalPrice.toLocaleString('en-IN')}</span>
                  </span>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    {/* Share on WhatsApp */}
                    <button
                      onClick={() => {
                        const servicesStr = booking.services.map(s => `• ${s.name} (${s.price})`).join('%0A');
                        const msg = `Hello! Checking in on booking ID: ${booking.bookingId}%0A*Services:*%0A${servicesStr}%0A*Date:* ${booking.selectedDate}%0A*Time:* ${booking.selectedTime}%0A*Stylist:* ${booking.selectedStylist.name}`;
                        window.open(`https://wa.me/918668299659?text=${msg}`, '_blank');
                      }}
                      className="flex-1 sm:flex-initial py-1.5 px-3 rounded-lg border border-emerald-200 text-emerald-600 hover:bg-emerald-50 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                    >
                      <Smartphone className="w-3.5 h-3.5" /> Share
                    </button>

                    {isCancelable && (
                      <button
                        onClick={() => handleCancelBooking(booking.bookingId, booking.id)}
                        disabled={cancellingId === booking.bookingId}
                        className="flex-1 sm:flex-initial py-1.5 px-3 rounded-lg bg-red-50 hover:bg-red-100 disabled:bg-red-200 text-red-600 border border-red-200 text-xs font-semibold transition-all disabled:cursor-not-allowed"
                      >
                        {cancellingId === booking.bookingId ? 'Cancelling...' : 'Cancel Appointment'}
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
