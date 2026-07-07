import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, MapPin, Phone, Users, Compass, Clock, Trash2, Tag, Utensils, Award } from 'lucide-react';
import { Booking, TableReservation, EventBooking } from '../types';

interface BookingHistoryProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  tableReservations: TableReservation[];
  eventBookings: EventBooking[];
  onCancelBooking: (id: string) => void;
  onCancelTable: (id: string) => void;
  onCancelEvent: (id: string) => void;
}

export default function BookingHistory({
  isOpen,
  onClose,
  bookings,
  tableReservations,
  eventBookings,
  onCancelBooking,
  onCancelTable,
  onCancelEvent,
}: BookingHistoryProps) {
  const [activeTab, setActiveTab] = useState<'stays' | 'dining' | 'events'>('stays');

  if (!isOpen) return null;

  const totalItems = bookings.length + tableReservations.length + eventBookings.length;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Panel */}
        <motion.div
          id="booking-history-modal"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl overflow-hidden rounded-none bg-stone-100 text-stone-900 shadow-2xl dark:bg-brand-card dark:text-brand-text flex flex-col max-h-[85vh] border border-white/5"
        >
          {/* Header */}
          <div className="p-6 border-b border-stone-200 dark:border-white/5 flex justify-between items-center bg-stone-50 dark:bg-[#0a0c0b]">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-brand-gold">
                Personalized Portal
              </span>
              <h3 className="font-serif text-2xl tracking-tight text-stone-900 dark:text-stone-100">My Reservations</h3>
            </div>
            <button
              onClick={onClose}
              className="rounded-none bg-stone-200/50 p-2 text-stone-700 hover:bg-stone-200 hover:text-black dark:bg-brand-dark dark:text-stone-300 dark:hover:bg-brand-green/30 transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Tab buttons */}
          <div className="flex border-b border-stone-200 dark:border-white/5 px-6 bg-stone-50/50 dark:bg-[#0c0f0d]">
            <button
              onClick={() => setActiveTab('stays')}
              className={`py-3 px-4 text-[10px] font-bold uppercase tracking-[0.15em] relative transition cursor-pointer ${
                activeTab === 'stays' ? 'text-brand-gold' : 'text-stone-500'
              }`}
            >
              Stays ({bookings.length})
              {activeTab === 'stays' && (
                <motion.div layoutId="activeHistTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('dining')}
              className={`py-3 px-4 text-[10px] font-bold uppercase tracking-[0.15em] relative transition cursor-pointer ${
                activeTab === 'dining' ? 'text-brand-gold' : 'text-stone-500'
              }`}
            >
              Dining ({tableReservations.length})
              {activeTab === 'dining' && (
                <motion.div layoutId="activeHistTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('events')}
              className={`py-3 px-4 text-[10px] font-bold uppercase tracking-[0.15em] relative transition cursor-pointer ${
                activeTab === 'events' ? 'text-brand-gold' : 'text-stone-500'
              }`}
            >
              Events ({eventBookings.length})
              {activeTab === 'events' && (
                <motion.div layoutId="activeHistTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold" />
              )}
            </button>
          </div>

          {/* List Content */}
          <div className="flex-grow overflow-y-auto p-6 space-y-4">
            {totalItems === 0 ? (
              <div className="text-center py-12 space-y-3">
                <Compass className="h-12 w-12 mx-auto text-brand-gold animate-spin" style={{ animationDuration: '20s' }} />
                <h4 className="font-serif text-lg text-stone-600 dark:text-stone-400">No Reservations Found</h4>
                <p className="text-xs text-stone-400 max-w-xs mx-auto leading-relaxed">
                  You have not submitted any room bookings, dining table requests, or outdoor event inquiries yet.
                </p>
              </div>
            ) : (
              <AnimatePresence mode="popLayout">
                {activeTab === 'stays' && (
                  <motion.div
                    key="stays-list"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    {bookings.length === 0 ? (
                      <p className="text-xs text-stone-500 text-center py-8">No resort stay bookings. Explore Rooms to reserve.</p>
                    ) : (
                      bookings.map((b) => (
                        <motion.div
                          key={b.id}
                          layout
                          exit={{ opacity: 0, scale: 0.9 }}
                          className="bg-white dark:bg-brand-dark border border-stone-200 dark:border-white/5 rounded-none p-4 shadow-sm space-y-3 relative overflow-hidden"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="text-[10px] font-mono text-stone-400 block">Voucher Code: {b.id}</span>
                              <h4 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">{b.roomName}</h4>
                            </div>
                            <span className="bg-brand-green/30 border border-brand-gold/25 px-2.5 py-0.5 text-[9px] uppercase tracking-wider font-bold text-brand-gold rounded-none">
                              {b.status}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-xs text-stone-600 dark:text-stone-400">
                            <div className="flex items-center space-x-1.5">
                              <Calendar className="h-3.5 w-3.5 text-stone-400" />
                              <span>In: {b.checkIn}</span>
                            </div>
                            <div className="flex items-center space-x-1.5">
                              <Calendar className="h-3.5 w-3.5 text-stone-400" />
                              <span>Out: {b.checkOut}</span>
                            </div>
                            <div className="flex items-center space-x-1.5">
                              <Users className="h-3.5 w-3.5 text-stone-400" />
                              <span>{b.adults} Adults, {b.children} Children</span>
                            </div>
                            <div className="flex items-center space-x-1.5 font-bold text-brand-gold">
                              <Tag className="h-3.5 w-3.5 text-brand-gold" />
                              <span>Rs. {b.totalPrice.toLocaleString()}</span>
                            </div>
                          </div>

                          <div className="pt-3 border-t border-stone-100 dark:border-white/5 flex justify-between items-center">
                            <span className="text-[9px] text-stone-400">Submitted on: {new Date(b.createdAt).toLocaleDateString()}</span>
                            <button
                              onClick={() => onCancelBooking(b.id)}
                              className="text-stone-400 hover:text-red-500 hover:bg-red-500/10 p-1.5 rounded-none transition cursor-pointer"
                              title="Cancel Reservation"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </motion.div>
                )}

                {activeTab === 'dining' && (
                  <motion.div
                    key="dining-list"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    {tableReservations.length === 0 ? (
                      <p className="text-xs text-stone-500 text-center py-8">No restaurant table bookings. Visit Restaurant section to book.</p>
                    ) : (
                      tableReservations.map((t) => (
                        <motion.div
                          key={t.id}
                          layout
                          exit={{ opacity: 0, scale: 0.9 }}
                          className="bg-white dark:bg-brand-dark border border-stone-200 dark:border-white/5 rounded-none p-4 shadow-sm space-y-3 relative overflow-hidden"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="text-[10px] font-mono text-stone-400 block">Reservation ID: {t.id}</span>
                              <h4 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100 flex items-center space-x-1.5">
                                <Utensils className="h-4 w-4 text-brand-gold" />
                                <span>Gourmet Table Booking</span>
                              </h4>
                            </div>
                            <span className="bg-brand-green/30 border border-brand-gold/25 px-2.5 py-0.5 text-[9px] uppercase tracking-wider font-bold text-brand-gold rounded-none">
                              Confirmed
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-xs text-stone-600 dark:text-stone-400">
                            <div className="flex items-center space-x-1.5">
                              <Calendar className="h-3.5 w-3.5 text-stone-400" />
                              <span>Date: {t.date}</span>
                            </div>
                            <div className="flex items-center space-x-1.5">
                              <Clock className="h-3.5 w-3.5 text-stone-400" />
                              <span>Time: {t.time}</span>
                            </div>
                            <div className="flex items-center space-x-1.5">
                              <Users className="h-3.5 w-3.5 text-stone-400" />
                              <span>Guests: {t.guestsCount} Persons</span>
                            </div>
                          </div>

                          {t.specialRequests && (
                            <p className="text-[11px] italic text-stone-500 bg-stone-50 dark:bg-[#0a0c0b] border border-white/5 p-2 rounded-none">
                              &quot;{t.specialRequests}&quot;
                            </p>
                          )}

                          <div className="pt-3 border-t border-stone-100 dark:border-white/5 flex justify-between items-center">
                            <span className="text-[9px] text-stone-400">Submitted on: {new Date(t.createdAt).toLocaleDateString()}</span>
                            <button
                              onClick={() => onCancelTable(t.id)}
                              className="text-stone-400 hover:text-red-500 hover:bg-red-500/10 p-1.5 rounded-none transition cursor-pointer"
                              title="Cancel Table"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </motion.div>
                )}

                {activeTab === 'events' && (
                  <motion.div
                    key="events-list"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    {eventBookings.length === 0 ? (
                      <p className="text-xs text-stone-500 text-center py-8">No event bookings. Check Events section to submit requests.</p>
                    ) : (
                      eventBookings.map((e) => (
                        <motion.div
                          key={e.id}
                          layout
                          exit={{ opacity: 0, scale: 0.9 }}
                          className="bg-white dark:bg-brand-dark border border-stone-200 dark:border-white/5 rounded-none p-4 shadow-sm space-y-3 relative overflow-hidden"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="text-[10px] font-mono text-stone-400 block">Event Request ID: {e.id}</span>
                              <h4 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">{e.eventType}</h4>
                            </div>
                            <span className="bg-amber-950/40 border border-amber-800/30 px-2.5 py-0.5 text-[9px] uppercase tracking-wider font-bold text-amber-400 rounded-none">
                              Pending Review
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-xs text-stone-600 dark:text-stone-400">
                            <div className="flex items-center space-x-1.5">
                              <Calendar className="h-3.5 w-3.5 text-stone-400" />
                              <span>Date: {e.date}</span>
                            </div>
                            <div className="flex items-center space-x-1.5">
                              <Users className="h-3.5 w-3.5 text-stone-400" />
                              <span>Expected: {e.guestCount} Guests</span>
                            </div>
                          </div>

                          {e.details && (
                            <p className="text-[11px] italic text-stone-500 bg-stone-50 dark:bg-[#0a0c0b] border border-white/5 p-2 rounded-none">
                              Details: {e.details}
                            </p>
                          )}

                          <div className="pt-3 border-t border-stone-100 dark:border-white/5 flex justify-between items-center">
                            <span className="text-[9px] text-stone-400">Submitted on: {new Date(e.createdAt).toLocaleDateString()}</span>
                            <button
                              onClick={() => onCancelEvent(e.id)}
                              className="text-stone-400 hover:text-red-500 hover:bg-red-500/10 p-1.5 rounded-none transition cursor-pointer"
                              title="Cancel Request"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>

          {/* Footer branding */}
          <div className="p-4 border-t border-stone-200 dark:border-white/5 text-center bg-stone-50 dark:bg-[#0a0c0b] flex items-center justify-center space-x-2">
            <Award className="h-4 w-4 text-brand-gold" />
            <span className="text-[10px] text-stone-500">Your pre-approved booking data is safely stored in your local sandbox browser context.</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
