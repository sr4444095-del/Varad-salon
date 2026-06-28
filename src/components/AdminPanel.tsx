/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  collection, 
  onSnapshot, 
  doc, 
  updateDoc, 
  serverTimestamp 
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { 
  Calendar, 
  Clock, 
  User, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  Search, 
  TrendingUp, 
  DollarSign, 
  Users, 
  CalendarCheck, 
  Loader2, 
  Filter, 
  Phone, 
  Mail, 
  X, 
  Briefcase, 
  ChevronRight, 
  MessageSquare,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BookingRecord } from './MyBookings';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const { user, isAdmin } = useAuth();
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  
  // Filters & Search
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'confirmed' | 'cancelled' | 'completed'>('all');
  const [selectedStylistFilter, setSelectedStylistFilter] = useState<string>('all');
  const [selectedBooking, setSelectedBooking] = useState<BookingRecord | null>(null);

  // Stats
  const [stats, setStats] = useState({
    totalBookings: 0,
    pendingCount: 0,
    confirmedCount: 0,
    completedCount: 0,
    totalRevenue: 0,
  });

  // Action states
  const [actioningId, setActioningId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen || !isAdmin) return;

    setLoading(true);
    setErrorMsg('');
    const bookingsPath = 'bookings';

    // Set up real-time listener for ALL bookings
    const unsubscribe = onSnapshot(
      collection(db, bookingsPath),
      (snapshot) => {
        const records: BookingRecord[] = [];
        snapshot.forEach((document) => {
          records.push({
            id: document.id,
            ...document.data()
          } as BookingRecord);
        });

        // Sort by createdAt descending
        records.sort((a, b) => {
          const timeA = a.createdAt?.seconds || 0;
          const timeB = b.createdAt?.seconds || 0;
          return timeB - timeA;
        });

        setBookings(records);

        // Compute Stats
        const total = records.length;
        const pending = records.filter(r => r.status === 'pending').length;
        const confirmed = records.filter(r => r.status === 'confirmed').length;
        const completed = records.filter(r => r.status === 'completed').length;
        const revenue = records
          .filter(r => r.status === 'confirmed' || r.status === 'completed')
          .reduce((sum, r) => sum + (r.totalPrice || 0), 0);

        setStats({
          totalBookings: total,
          pendingCount: pending,
          confirmedCount: confirmed,
          completedCount: completed,
          totalRevenue: revenue,
        });

        setLoading(false);
      },
      (error) => {
        console.error("Admin fetch error:", error);
        setErrorMsg('Failed to load bookings. Please check your permissions.');
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [isOpen, isAdmin]);

  // Handle status update
  const handleUpdateStatus = async (docId: string, newStatus: 'confirmed' | 'cancelled' | 'completed') => {
    setActioningId(docId);
    try {
      const docRef = doc(db, 'bookings', docId);
      await updateDoc(docRef, {
        status: newStatus,
        updatedAt: serverTimestamp()
      });
      
      // Update selected view if open
      if (selectedBooking && selectedBooking.id === docId) {
        setSelectedBooking(prev => prev ? { ...prev, status: newStatus } : null);
      }
    } catch (err) {
      console.error("Failed to update status:", err);
      alert("Error updating appointment status. Try again.");
    } finally {
      setActioningId(null);
    }
  };

  if (!isOpen) return null;

  // Gate check
  if (!isAdmin) {
    return (
      <div className="fixed inset-0 z-50 bg-charcoal-900/60 backdrop-blur-sm flex items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-2xl max-w-md w-full p-8 text-center shadow-2xl border border-red-100"
        >
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-charcoal-900 mb-2">Access Denied</h3>
          <p className="text-charcoal-600 mb-6">
            This Admin Panel is strictly reserved for the authorized administrator: <strong className="text-gold-700">sr4444095@gmail.com</strong>.
          </p>
          <button 
            onClick={onClose}
            className="w-full py-3 bg-charcoal-900 text-white rounded-xl font-semibold hover:bg-gold-500 transition-colors"
          >
            Go Back
          </button>
        </motion.div>
      </div>
    );
  }

  // Filtered Bookings
  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch = 
      booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.bookingId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (booking.customerEmail || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.customerPhone.includes(searchTerm);

    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
    const matchesStylist = selectedStylistFilter === 'all' || booking.selectedStylist?.id === selectedStylistFilter;

    return matchesSearch && matchesStatus && matchesStylist;
  });

  // Extract unique stylists from bookings
  const uniqueStylists = Array.from(
    new Map(
      bookings
        .map(b => b.selectedStylist)
        .filter(Boolean)
        .map(s => [s.id, s])
    ).values()
  ) as { id: string; name: string; role: string; avatar: string }[];

  return (
    <div className="fixed inset-0 z-50 bg-charcoal-950/70 backdrop-blur-md flex items-stretch justify-end">
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="w-full max-w-6xl bg-offwhite flex flex-col shadow-2xl border-l border-gold-200/20"
      >
        {/* Header */}
        <div className="bg-charcoal-900 text-white p-6 flex justify-between items-center border-b border-gold-500/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500 flex items-center justify-center text-gold-500">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-black tracking-wide">ADMIN CONSOLE</h2>
              <p className="text-xs tracking-wider text-gold-400 font-medium">VARAD SALON & GROOMING STUDIO</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/70 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Workspace */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {errorMsg && (
            <div className="p-4 bg-red-50 border border-red-100 text-red-700 rounded-xl flex items-center gap-3">
              <AlertCircle className="w-5 h-5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-beige flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-gold-50 text-gold-600 flex items-center justify-center">
                <CalendarCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-charcoal-400 font-bold">Total Bookings</span>
                <p className="text-2xl font-serif font-bold text-charcoal-900">{stats.totalBookings}</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-beige flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-charcoal-400 font-bold">Pending Approval</span>
                <p className="text-2xl font-serif font-bold text-amber-600">{stats.pendingCount}</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-beige flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-charcoal-400 font-bold">Confirmed Slots</span>
                <p className="text-2xl font-serif font-bold text-emerald-600">{stats.confirmedCount}</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-beige flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-charcoal-50 text-charcoal-600 flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-charcoal-400 font-bold">Completed</span>
                <p className="text-2xl font-serif font-bold text-charcoal-700">{stats.completedCount}</p>
              </div>
            </div>

            <div className="col-span-2 lg:col-span-1 bg-gradient-to-br from-charcoal-900 to-charcoal-950 p-5 rounded-2xl border border-gold-500/10 flex items-center gap-4 shadow-md text-white">
              <div className="w-12 h-12 rounded-xl bg-gold-500 text-charcoal-900 flex items-center justify-center">
                <DollarSign className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-gold-400 font-semibold">Total Revenue</span>
                <p className="text-2xl font-serif font-bold text-gold-500">₹{stats.totalRevenue}</p>
              </div>
            </div>
          </div>

          {/* Search, Filter & Table section */}
          <div className="bg-white rounded-2xl border border-beige overflow-hidden shadow-sm">
            
            {/* Filter controls */}
            <div className="p-5 border-b border-beige space-y-4 lg:space-y-0 lg:flex lg:items-center lg:justify-between gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4.5 top-1/2 -translate-y-1/2 text-charcoal-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by ID, name, email or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-offwhite border border-beige rounded-xl text-sm focus:outline-none focus:border-gold-500 text-charcoal-800 font-medium"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Status selector */}
                <div className="flex items-center gap-1.5 bg-offwhite border border-beige p-1 rounded-xl">
                  {(['all', 'pending', 'confirmed', 'completed', 'cancelled'] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => setStatusFilter(status)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold tracking-wide capitalize transition-all ${
                        statusFilter === status
                          ? 'bg-charcoal-900 text-white shadow-sm'
                          : 'text-charcoal-600 hover:text-charcoal-900'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>

                {/* Stylist filter */}
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-charcoal-500" />
                  <select
                    value={selectedStylistFilter}
                    onChange={(e) => setSelectedStylistFilter(e.target.value)}
                    className="bg-offwhite border border-beige px-3 py-2 rounded-xl text-xs font-semibold text-charcoal-700 focus:outline-none focus:border-gold-500"
                  >
                    <option value="all">All Stylists</option>
                    {uniqueStylists.map((stylist) => stylist && (
                      <option key={stylist.id} value={stylist.id}>{stylist.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Bookings Table / List */}
            {loading ? (
              <div className="p-20 text-center flex flex-col items-center justify-center gap-4">
                <Loader2 className="w-10 h-10 text-gold-500 animate-spin" />
                <span className="text-sm font-medium text-charcoal-500">Syncing live bookings...</span>
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="p-20 text-center text-charcoal-500 space-y-2">
                <Calendar className="w-12 h-12 mx-auto text-charcoal-300" />
                <h4 className="font-semibold text-charcoal-800">No appointments found</h4>
                <p className="text-xs">Try adjusting your filters or search criteria.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-charcoal-50 border-b border-beige text-charcoal-400 font-bold text-[10px] uppercase tracking-wider">
                      <th className="p-4 pl-6">ID & Date</th>
                      <th className="p-4">Customer</th>
                      <th className="p-4">Stylist</th>
                      <th className="p-4">Services</th>
                      <th className="p-4 text-right">Price</th>
                      <th className="p-4 text-center">Status</th>
                      <th className="p-4 pr-6 text-center">Quick Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-beige text-sm text-charcoal-700">
                    {filteredBookings.map((booking) => {
                      const isBookingPending = booking.status === 'pending';
                      const isBookingConfirmed = booking.status === 'confirmed';
                      
                      return (
                        <tr 
                          key={booking.id} 
                          className="hover:bg-charcoal-50/40 cursor-pointer transition-colors"
                          onClick={() => setSelectedBooking(booking)}
                        >
                          <td className="p-4 pl-6">
                            <div className="font-mono text-xs font-bold text-gold-700 bg-gold-50 border border-gold-200/20 px-2 py-0.5 rounded w-fit mb-1">
                              {booking.bookingId}
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-charcoal-500">
                              <Calendar className="w-3.5 h-3.5 text-gold-500" />
                              <span>{booking.selectedDate}</span>
                              <span className="text-charcoal-300">|</span>
                              <Clock className="w-3.5 h-3.5 text-gold-500" />
                              <span>{booking.selectedTime}</span>
                            </div>
                          </td>
                          <td className="p-4" onClick={(e) => e.stopPropagation()}>
                            <div className="font-semibold text-charcoal-900">{booking.customerName}</div>
                            <div className="text-xs text-charcoal-500 flex flex-col gap-0.5 mt-0.5">
                              <span className="flex items-center gap-1">
                                <Phone className="w-3 h-3" /> {booking.customerPhone}
                              </span>
                              {booking.customerEmail && (
                                <span className="flex items-center gap-1">
                                  <Mail className="w-3 h-3" /> {booking.customerEmail}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <img 
                                src={booking.selectedStylist?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100'} 
                                alt={booking.selectedStylist?.name} 
                                className="w-7 h-7 rounded-full object-cover"
                              />
                              <div>
                                <div className="text-xs font-bold text-charcoal-900">{booking.selectedStylist?.name}</div>
                                <div className="text-[10px] text-charcoal-400 capitalize">{booking.selectedStylist?.role}</div>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 max-w-[200px]">
                            <div className="truncate text-xs font-semibold text-charcoal-800">
                              {booking.services.map(s => s.name).join(', ')}
                            </div>
                            <div className="text-[10px] text-charcoal-400">
                              {booking.services.length} {booking.services.length === 1 ? 'service' : 'services'}
                            </div>
                          </td>
                          <td className="p-4 text-right font-serif font-black text-charcoal-900">
                            ₹{booking.totalPrice}
                          </td>
                          <td className="p-4 text-center">
                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              booking.status === 'confirmed' 
                                ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                                : booking.status === 'pending'
                                ? 'bg-amber-50 text-amber-600 border border-amber-100'
                                : booking.status === 'completed'
                                ? 'bg-charcoal-50 text-charcoal-700 border border-charcoal-100'
                                : 'bg-red-50 text-red-600 border border-red-100'
                            }`}>
                              {booking.status}
                            </span>
                          </td>
                          <td className="p-4 pr-6 text-center" onClick={(e) => e.stopPropagation()}>
                            <div className="flex items-center justify-center gap-2">
                              {isBookingPending && (
                                <>
                                  <button
                                    onClick={() => handleUpdateStatus(booking.id, 'confirmed')}
                                    disabled={actioningId === booking.id}
                                    className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-lg transition-all"
                                    title="Accept Booking"
                                  >
                                    <CheckCircle2 className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => handleUpdateStatus(booking.id, 'cancelled')}
                                    disabled={actioningId === booking.id}
                                    className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-all"
                                    title="Reject Booking"
                                  >
                                    <XCircle className="w-4 h-4" />
                                  </button>
                                </>
                              )}
                              {isBookingConfirmed && (
                                <button
                                  onClick={() => handleUpdateStatus(booking.id, 'completed')}
                                  disabled={actioningId === booking.id}
                                  className="px-2.5 py-1.5 bg-charcoal-900 text-gold-500 hover:bg-gold-500 hover:text-white rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all"
                                  title="Complete Service"
                                >
                                  Complete
                                </button>
                              )}
                              {!isBookingPending && !isBookingConfirmed && (
                                <span className="text-[10px] text-charcoal-400 font-semibold italic">Processed</span>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Detailed view Modal Drawer overlay */}
        <AnimatePresence>
          {selectedBooking && (
            <div className="fixed inset-0 z-[60] bg-charcoal-950/60 backdrop-blur-sm flex justify-end">
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                className="w-full max-w-md bg-white p-6 shadow-2xl flex flex-col justify-between border-l border-gold-200/20"
              >
                <div>
                  <div className="flex justify-between items-center pb-5 border-b border-beige mb-6">
                    <div>
                      <h4 className="font-serif text-lg font-bold text-charcoal-900">Appointment Details</h4>
                      <p className="text-xs font-mono font-bold text-gold-700 bg-gold-50 px-2 py-0.5 rounded w-fit mt-1">
                        ID: {selectedBooking.bookingId}
                      </p>
                    </div>
                    <button 
                      onClick={() => setSelectedBooking(null)}
                      className="p-1.5 hover:bg-offwhite rounded-full transition-colors text-charcoal-500 hover:text-charcoal-800"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Customer Block */}
                  <div className="space-y-5">
                    <div className="bg-offwhite p-4 rounded-xl border border-beige space-y-3">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-charcoal-400">Customer Profile</span>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gold-500 text-white flex items-center justify-center font-bold text-sm">
                          {selectedBooking.customerName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold text-charcoal-900">{selectedBooking.customerName}</p>
                          <p className="text-xs text-charcoal-500">{selectedBooking.customerPhone}</p>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 pt-2 border-t border-beige text-xs text-charcoal-700">
                        {selectedBooking.customerEmail && (
                          <a href={`mailto:${selectedBooking.customerEmail}`} className="flex items-center gap-2 hover:text-gold-600">
                            <Mail className="w-3.5 h-3.5 text-gold-500" />
                            <span>{selectedBooking.customerEmail}</span>
                          </a>
                        )}
                        <a href={`tel:${selectedBooking.customerPhone}`} className="flex items-center gap-2 hover:text-gold-600">
                          <Phone className="w-3.5 h-3.5 text-gold-500" />
                          <span>Call: {selectedBooking.customerPhone}</span>
                        </a>
                        <a 
                          href={`https://wa.me/${selectedBooking.customerPhone.replace(/[^0-9]/g, '')}`} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Chat on WhatsApp</span>
                        </a>
                      </div>
                    </div>

                    {/* Stylist & Schedule Block */}
                    <div className="space-y-3">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-charcoal-400">Stylist & Schedule</span>
                      <div className="flex items-center gap-3">
                        <img 
                          src={selectedBooking.selectedStylist?.avatar} 
                          alt={selectedBooking.selectedStylist?.name} 
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-semibold text-charcoal-900">{selectedBooking.selectedStylist?.name}</p>
                          <p className="text-xs text-charcoal-500 capitalize">{selectedBooking.selectedStylist?.role}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                        <div className="bg-gold-50/40 p-3 rounded-xl border border-gold-200/20 flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-gold-600" />
                          <div>
                            <span className="text-[9px] uppercase tracking-wider text-charcoal-400 font-bold block">Date</span>
                            <span className="font-semibold text-charcoal-900">{selectedBooking.selectedDate}</span>
                          </div>
                        </div>
                        <div className="bg-gold-50/40 p-3 rounded-xl border border-gold-200/20 flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gold-600" />
                          <div>
                            <span className="text-[9px] uppercase tracking-wider text-charcoal-400 font-bold block">Time Slot</span>
                            <span className="font-semibold text-charcoal-900">{selectedBooking.selectedTime}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Services Block */}
                    <div className="space-y-3">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-charcoal-400">Requested Services</span>
                      <div className="bg-offwhite p-4 rounded-xl border border-beige space-y-2">
                        {selectedBooking.services.map((service) => (
                          <div key={service.id} className="flex justify-between items-center text-xs">
                            <div>
                              <p className="font-semibold text-charcoal-900">{service.name}</p>
                              <p className="text-[10px] text-charcoal-400">{service.duration}</p>
                            </div>
                            <span className="font-bold text-charcoal-900">₹{service.price}</span>
                          </div>
                        ))}
                        <div className="pt-3 border-t border-beige flex justify-between items-center font-serif">
                          <span className="text-xs font-bold text-charcoal-500 uppercase tracking-wider">Total Charge</span>
                          <span className="text-lg font-black text-charcoal-900">₹{selectedBooking.totalPrice}</span>
                        </div>
                      </div>
                    </div>

                    {/* Note */}
                    {selectedBooking.bookingNote && (
                      <div className="space-y-1.5">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-charcoal-400">Customer Instruction Note</span>
                        <p className="text-xs bg-beige/30 p-3 rounded-xl border border-beige text-charcoal-700 leading-relaxed italic">
                          "{selectedBooking.bookingNote}"
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="pt-6 border-t border-beige space-y-3">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-charcoal-500">Current Status:</span>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      selectedBooking.status === 'confirmed' 
                        ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                        : selectedBooking.status === 'pending'
                        ? 'bg-amber-50 text-amber-600 border border-amber-100'
                        : selectedBooking.status === 'completed'
                        ? 'bg-charcoal-50 text-charcoal-700 border border-charcoal-100'
                        : 'bg-red-50 text-red-600 border border-red-100'
                    }`}>
                      {selectedBooking.status}
                    </span>
                  </div>

                  {selectedBooking.status === 'pending' && (
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleUpdateStatus(selectedBooking.id, 'confirmed')}
                        disabled={actioningId !== null}
                        className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
                      >
                        {actioningId === selectedBooking.id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <CheckCircle2 className="w-4.5 h-4.5" />
                        )}
                        <span>Accept Slot</span>
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(selectedBooking.id, 'cancelled')}
                        disabled={actioningId !== null}
                        className="flex-1 py-3 bg-red-50 hover:bg-red-100 text-red-600 font-bold rounded-xl transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider border border-red-100"
                      >
                        <XCircle className="w-4.5 h-4.5" />
                        <span>Reject Booking</span>
                      </button>
                    </div>
                  )}

                  {selectedBooking.status === 'confirmed' && (
                    <button
                      onClick={() => handleUpdateStatus(selectedBooking.id, 'completed')}
                      disabled={actioningId !== null}
                      className="w-full py-3 bg-charcoal-900 hover:bg-gold-500 hover:text-white disabled:opacity-50 text-gold-500 font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-xs uppercase tracking-wider border border-gold-500/10"
                    >
                      {actioningId === selectedBooking.id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Sparkles className="w-4.5 h-4.5" />
                      )}
                      <span>Complete Service</span>
                    </button>
                  )}

                  <button
                    onClick={() => setSelectedBooking(null)}
                    className="w-full py-2.5 bg-offwhite hover:bg-charcoal-100 text-charcoal-700 font-bold rounded-xl text-xs uppercase tracking-wider transition-all text-center border border-beige"
                  >
                    Close Sheet
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
