import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Users, DollarSign, Check, Award, ChevronRight, Compass } from 'lucide-react';
import { Room, Booking } from '../types';
import { roomsData } from '../data/resortData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRoom: Room | null;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialAdults?: number;
  initialChildren?: number;
  onBookingSuccess: (booking: Booking) => void;
}

export default function BookingModal({
  isOpen,
  onClose,
  selectedRoom,
  initialCheckIn = '',
  initialCheckOut = '',
  initialAdults = 2,
  initialChildren = 0,
  onBookingSuccess,
}: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [room, setRoom] = useState<Room | null>(selectedRoom);
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [adults, setAdults] = useState(initialAdults);
  const [children, setChildren] = useState(initialChildren);

  // Guest info
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  // Calculations
  const [nights, setNights] = useState(1);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    if (selectedRoom) {
      setRoom(selectedRoom);
    }
  }, [selectedRoom]);

  // Set default dates if empty
  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    const formatDate = (d: Date) => d.toISOString().split('T')[0];

    if (!checkIn) setCheckIn(formatDate(today));
    if (!checkOut) setCheckOut(formatDate(tomorrow));
  }, [isOpen]);

  // Calculate nights and price
  useEffect(() => {
    if (checkIn && checkOut && room) {
      const d1 = new Date(checkIn);
      const d2 = new Date(checkOut);
      const diffTime = d2.getTime() - d1.getTime();
      let calculatedNights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (calculatedNights < 1) calculatedNights = 1;
      
      setNights(calculatedNights);
      setTotalPrice(calculatedNights * room.price);
    }
  }, [checkIn, checkOut, room]);

  if (!isOpen || !room) return null;

  const handleNext = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      if (!name || !email || !phone) {
        alert('Please fill out all required fields.');
        return;
      }
      
      // Complete booking
      const newBooking: Booking = {
        id: 'MV-' + Math.floor(100000 + Math.random() * 900000),
        roomType: room.category,
        roomName: room.name,
        checkIn,
        checkOut,
        adults,
        children,
        totalPrice: totalPrice * 1.16, // Including 16% Islamabad luxury hospitality tax
        guestName: name,
        guestEmail: email,
        guestPhone: phone,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      };

      onBookingSuccess(newBooking);
      setStep(3);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const tax = totalPrice * 0.16;
  const grandTotal = totalPrice + tax;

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

        {/* Modal Window */}
        <motion.div
          id="booking-modal"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl overflow-hidden rounded-none bg-stone-100 text-stone-900 shadow-2xl dark:bg-brand-card dark:text-brand-text border border-white/5"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 rounded-none bg-stone-200/50 p-2 text-stone-700 hover:bg-stone-200 hover:text-black dark:bg-brand-dark dark:text-stone-300 dark:hover:bg-brand-green/30 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left sidebar / Room Showcase */}
            <div className="relative md:col-span-5 bg-[#0a0c0b] text-white p-6 flex flex-col justify-between min-h-[300px] md:min-h-[550px] border-r border-white/5">
              <div className="absolute inset-0 z-0">
                <img
                  src={room.images[0]}
                  alt={room.name}
                  className="h-full w-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-stone-900/60 to-transparent" />
              </div>

              <div className="relative z-10">
                <span className="inline-block rounded-none bg-brand-green/30 border border-brand-gold/15 px-3 py-1 text-xs font-semibold tracking-[0.1em] uppercase text-brand-gold mb-4">
                  Luxury Retreat
                </span>
                <h3 className="font-serif text-2xl md:text-3xl tracking-tight text-stone-100">{room.name}</h3>
                <p className="mt-2 text-stone-300 text-xs line-clamp-3 leading-relaxed">{room.description}</p>
              </div>

              <div className="relative z-10 pt-6 border-t border-white/10 mt-6">
                <div className="flex justify-between text-xs text-stone-400">
                  <span>Price per night</span>
                  <span>Amenities include</span>
                </div>
                <div className="flex justify-between items-baseline mt-1">
                  <span className="font-serif text-xl text-brand-gold font-medium">Rs. {room.price.toLocaleString()}</span>
                  <span className="text-[10px] text-stone-300 max-w-[150px] text-right truncate">
                    {room.amenities.slice(0, 3).join(', ')}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Booking Panel */}
            <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between max-h-[90vh] overflow-y-auto">
              {/* Progress Bar */}
              <div className="flex items-center space-x-4 mb-6 border-b border-stone-200 dark:border-white/5 pb-4">
                <div className="flex items-center space-x-2">
                  <span className={`flex h-6 w-6 items-center justify-center rounded-none text-[10px] font-bold border border-brand-gold/15 ${
                    step >= 1 ? 'bg-brand-gold text-black' : 'bg-brand-dark text-stone-400'
                  }`}>
                    1
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider">Dates</span>
                </div>
                <ChevronRight className="h-4 w-4 text-stone-400" />
                <div className="flex items-center space-x-2">
                  <span className={`flex h-6 w-6 items-center justify-center rounded-none text-[10px] font-bold border border-brand-gold/15 ${
                    step >= 2 ? 'bg-brand-gold text-black' : 'bg-brand-dark text-stone-400'
                  }`}>
                    2
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider">Details</span>
                </div>
                <ChevronRight className="h-4 w-4 text-stone-400" />
                <div className="flex items-center space-x-2">
                  <span className={`flex h-6 w-6 items-center justify-center rounded-none text-[10px] font-bold border border-brand-gold/15 ${
                    step >= 3 ? 'bg-brand-gold text-black' : 'bg-brand-dark text-stone-400'
                  }`}>
                    3
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider">Voucher</span>
                </div>
              </div>

              {/* Step Contents */}
              <div className="flex-grow">
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                  >
                    <h4 className="font-serif text-lg text-emerald-900 dark:text-brand-gold tracking-[0.1em]">Select Stay Parameters</h4>
                    
                    {/* Room Selector */}
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-stone-600 dark:text-stone-400 mb-1">Modify Room Category</label>
                      <select
                        value={room.id}
                        onChange={(e) => {
                          const selected = roomsData.find((r) => r.id === e.target.value);
                          if (selected) setRoom(selected);
                        }}
                        className="w-full bg-white dark:bg-brand-dark border border-stone-200 dark:border-white/5 rounded-none p-2.5 text-xs outline-none focus:ring-1 focus:ring-brand-gold text-stone-900 dark:text-brand-text cursor-pointer"
                      >
                        {roomsData.map((r) => (
                          <option key={r.id} value={r.id} className="text-black">{r.name} - Rs. {r.price.toLocaleString()} / night</option>
                        ))}
                      </select>
                    </div>

                    {/* Dates */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-stone-600 dark:text-stone-400 mb-1">Check-in</label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                          <input
                            type="date"
                            value={checkIn}
                            min={new Date().toISOString().split('T')[0]}
                            onChange={(e) => setCheckIn(e.target.value)}
                            className="w-full bg-white dark:bg-brand-dark border border-stone-200 dark:border-white/5 rounded-none p-2.5 pl-10 text-xs outline-none focus:ring-1 focus:ring-brand-gold text-stone-900 dark:text-brand-text [&::-webkit-calendar-picker-indicator]:invert"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-stone-600 dark:text-stone-400 mb-1">Check-out</label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                          <input
                            type="date"
                            value={checkOut}
                            min={checkIn || new Date().toISOString().split('T')[0]}
                            onChange={(e) => setCheckOut(e.target.value)}
                            className="w-full bg-white dark:bg-brand-dark border border-stone-200 dark:border-white/5 rounded-none p-2.5 pl-10 text-xs outline-none focus:ring-1 focus:ring-brand-gold text-stone-900 dark:text-brand-text [&::-webkit-calendar-picker-indicator]:invert"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Guests */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-stone-600 dark:text-stone-400 mb-1">Adults</label>
                        <div className="relative">
                          <Users className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                          <select
                            value={adults}
                            onChange={(e) => setAdults(Number(e.target.value))}
                            className="w-full bg-white dark:bg-brand-dark border border-stone-200 dark:border-white/5 rounded-none p-2.5 pl-10 text-xs outline-none focus:ring-1 focus:ring-brand-gold text-stone-900 dark:text-brand-text cursor-pointer"
                          >
                            <option value={1} className="text-black">1 Adult</option>
                            <option value={2} className="text-black">2 Adults</option>
                            <option value={3} className="text-black">3 Adults</option>
                            <option value={4} className="text-black">4 Adults</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-stone-600 dark:text-stone-400 mb-1">Children</label>
                        <div className="relative">
                          <Users className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                          <select
                            value={children}
                            onChange={(e) => setChildren(Number(e.target.value))}
                            className="w-full bg-white dark:bg-brand-dark border border-stone-200 dark:border-white/5 rounded-none p-2.5 pl-10 text-xs outline-none focus:ring-1 focus:ring-brand-gold text-stone-900 dark:text-brand-text cursor-pointer"
                          >
                            <option value={0} className="text-black">No Children</option>
                            <option value={1} className="text-black">1 Child</option>
                            <option value={2} className="text-black">2 Children</option>
                            <option value={3} className="text-black">3 Children</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Price Breakdown */}
                    <div className="bg-stone-200/50 dark:bg-brand-dark rounded-none p-4 mt-4 text-xs space-y-2 border border-stone-200/50 dark:border-white/5 text-stone-600 dark:text-stone-300">
                      <div className="flex justify-between">
                        <span>Room Cost ({nights} {nights === 1 ? 'night' : 'nights'} x Rs. {room.price.toLocaleString()})</span>
                        <span className="font-semibold text-stone-900 dark:text-brand-text">Rs. {totalPrice.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Islamabad Luxury Hospitality Tax (16%)</span>
                        <span className="font-semibold text-stone-900 dark:text-brand-text">Rs. {tax.toLocaleString()}</span>
                      </div>
                      <div className="border-t border-stone-300 dark:border-white/5 pt-2 flex justify-between text-sm text-brand-gold font-bold">
                        <span>Grand Total Estimated</span>
                        <span>Rs. {grandTotal.toLocaleString()}</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                  >
                    <h4 className="font-serif text-lg text-emerald-900 dark:text-brand-gold tracking-[0.1em]">Guest Information</h4>
                    <p className="text-xs text-stone-500 mb-2 font-light">Provide correct coordinates for reservation confirmations.</p>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-stone-600 dark:text-stone-400 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Maaz Ali"
                        className="w-full bg-white dark:bg-brand-dark border border-stone-200 dark:border-white/5 rounded-none p-2.5 text-xs outline-none focus:ring-1 focus:ring-brand-gold text-stone-900 dark:text-brand-text"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-stone-600 dark:text-stone-400 mb-1">Email Address *</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="maaz@example.com"
                          className="w-full bg-white dark:bg-brand-dark border border-stone-200 dark:border-white/5 rounded-none p-2.5 text-xs outline-none focus:ring-1 focus:ring-brand-gold text-stone-900 dark:text-brand-text"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-stone-600 dark:text-stone-400 mb-1">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+92 300 1234567"
                          className="w-full bg-white dark:bg-brand-dark border border-stone-200 dark:border-white/5 rounded-none p-2.5 text-xs outline-none focus:ring-1 focus:ring-brand-gold text-stone-900 dark:text-brand-text"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-stone-600 dark:text-stone-400 mb-1">Special Requests (Optional)</label>
                      <textarea
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        placeholder="Let us know if you need early check-in, extra bedding, dietary requests, etc."
                        rows={3}
                        className="w-full bg-white dark:bg-brand-dark border border-stone-200 dark:border-white/5 rounded-none p-2.5 text-xs outline-none focus:ring-1 focus:ring-brand-gold text-stone-900 dark:text-brand-text"
                      />
                    </div>

                    <div className="flex items-center space-x-2 text-[10px] text-stone-500 pt-2 font-light">
                      <Award className="h-4 w-4 text-brand-gold shrink-0" />
                      <span>By completing this reservation, you secure pre-booking. Payment will be collected at checkout.</span>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6 space-y-4"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-none bg-brand-green/30 border border-brand-gold/25 text-brand-gold">
                      <Check className="h-8 w-8" />
                    </div>
                    <h4 className="font-serif text-2xl text-emerald-900 dark:text-brand-gold tracking-[0.1em]">Booking Confirmed!</h4>
                    <p className="text-xs text-stone-600 dark:text-stone-300 max-w-md mx-auto leading-relaxed">
                      Thank you for choosing Mountain View Resort, {name}. Your luxury room booking is secured. A concierge agent will connect with you shortly.
                    </p>

                    {/* Voucher Board */}
                    <div className="bg-white dark:bg-brand-dark border border-white/5 rounded-none p-5 text-left max-w-md mx-auto shadow-md relative overflow-hidden">
                      {/* Decorative elements */}
                      <div className="absolute top-0 right-0 h-16 w-16 bg-brand-green/30 border-l border-b border-brand-gold/15 rounded-bl-none flex items-center justify-center">
                        <Compass className="h-6 w-6 text-brand-gold" />
                      </div>

                      <div className="text-center pb-3 border-b border-stone-100 dark:border-white/5">
                        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-gold">Stay Voucher</span>
                        <h5 className="font-serif text-lg font-semibold mt-0.5">{room.name}</h5>
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-4 text-[11px] text-stone-600 dark:text-stone-300">
                        <div>
                          <span className="text-[9px] uppercase tracking-wider text-stone-400 block font-bold">Reservation Code</span>
                          <span className="font-mono font-bold text-brand-gold">MV-{Math.floor(100000 + Math.random() * 900000)}</span>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase tracking-wider text-stone-400 block font-bold">Guest Name</span>
                          <span className="font-semibold text-stone-900 dark:text-stone-100">{name}</span>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase tracking-wider text-stone-400 block font-bold">Check-in</span>
                          <span className="font-semibold text-stone-900 dark:text-stone-100">{checkIn}</span>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase tracking-wider text-stone-400 block font-bold">Check-out</span>
                          <span className="font-semibold text-stone-900 dark:text-stone-100">{checkOut}</span>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase tracking-wider text-stone-400 block font-bold">Nights / Occupancy</span>
                          <span className="font-semibold text-stone-900 dark:text-stone-100">{nights} {nights === 1 ? 'Night' : 'Nights'} / {adults} Ad, {children} Ch</span>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase tracking-wider text-stone-400 block font-bold">Grand Total</span>
                          <span className="font-bold text-brand-gold">Rs. {grandTotal.toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-dashed border-stone-200 dark:border-white/5 text-center">
                        <span className="text-[9px] text-stone-400 font-light">Imran Khan Road, Bani Gala, Islamabad, Pakistan</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between border-t border-stone-200 dark:border-white/5 pt-4 mt-6">
                {step === 3 ? (
                  <button
                    onClick={() => {
                      onClose();
                      setStep(1);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setSpecialRequests('');
                    }}
                    className="w-full bg-brand-gold hover:bg-white text-black rounded-none py-3.5 text-[10px] font-bold uppercase tracking-[0.2em] transition cursor-pointer"
                  >
                    Return to Resort Site
                  </button>
                ) : (
                  <>
                    <button
                      onClick={handleBack}
                      disabled={step === 1}
                      className={`text-[10px] font-bold uppercase tracking-[0.2em] border border-stone-300 dark:border-white/5 px-5 py-3.5 rounded-none hover:bg-stone-200 dark:hover:bg-brand-dark transition cursor-pointer ${
                        step === 1 ? 'opacity-30 cursor-not-allowed text-stone-400' : ''
                      }`}
                    >
                      Back
                    </button>
                    <button
                      onClick={handleNext}
                      className="bg-brand-gold hover:bg-white text-black px-6 py-3.5 rounded-none text-[10px] font-bold uppercase tracking-[0.2em] transition flex items-center space-x-1 cursor-pointer"
                    >
                      <span>{step === 2 ? 'Confirm Booking' : 'Next Step'}</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
