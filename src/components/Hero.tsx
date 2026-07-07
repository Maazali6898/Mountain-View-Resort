import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, ChevronDown, Compass, Search } from 'lucide-react';

interface HeroProps {
  onOpenBookingWithParams: (params: {
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
  }) => void;
  onExploreRooms: () => void;
}

export default function Hero({ onOpenBookingWithParams, onExploreRooms }: HeroProps) {
  // Widget fields
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    onOpenBookingWithParams({
      checkIn: checkIn || new Date().toISOString().split('T')[0],
      checkOut: checkOut || new Date(Date.now() + 86400000).toISOString().split('T')[0],
      adults,
      children,
    });
  };

  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-stone-950 text-white pt-16"
    >
      {/* Background Visual */}
      <div className="absolute inset-0 z-0 bg-brand-green">
        <div className="absolute inset-0 opacity-45 mix-blend-overlay">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1920"
            alt="Bani Gala Mountains Resort"
            className="h-full w-full object-cover scale-105 select-none"
            loading="eager"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-black/40 to-brand-dark/70" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center text-center min-h-[calc(100vh-4rem)] pt-12 pb-24">
        {/* Editorial Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-2.5 text-brand-gold tracking-[0.4em] text-[10px] sm:text-xs font-semibold uppercase mb-4 sm:mb-6"
        >
          <Compass className="h-4.5 w-4.5 animate-spin text-brand-gold" style={{ animationDuration: '12s' }} />
          <span>Premium Boutique Resort</span>
        </motion.div>

        {/* Display Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] text-brand-text max-w-4xl italic font-light"
        >
          Escape to Nature.<br />
          <span className="not-italic font-sans font-extralight tracking-tight text-3xl sm:text-5xl md:text-6xl text-brand-gold uppercase block mt-3">Experience Luxury.</span>
        </motion.h1>

        {/* Descriptive copy */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-4 sm:mt-6 text-stone-300 text-sm sm:text-base md:text-lg max-w-2xl font-light leading-relaxed"
        >
          A peaceful 5-star mountain retreat overlooking the majestic valleys of Bani Gala, Islamabad. Refresh your spirit surrounded by lush forests and immaculate service.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-xs sm:max-w-none font-medium"
        >
          <button
            onClick={() => onOpenBookingWithParams({ checkIn, checkOut, adults, children })}
            className="w-full sm:w-auto bg-brand-gold hover:bg-white text-black font-bold uppercase tracking-[0.2em] text-[10px] px-8 py-4 rounded-none shadow-xl transition-all duration-300 cursor-pointer"
          >
            Explore Rooms
          </button>
          <button
            onClick={onExploreRooms}
            className="w-full sm:w-auto bg-white/5 hover:bg-white/15 text-stone-100 border border-white/20 font-bold uppercase tracking-[0.2em] text-[10px] px-8 py-4 rounded-none transition duration-300 cursor-pointer"
          >
            Resort Tour
          </button>
        </motion.div>

        {/* Floating Luxury Booking Widget */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="w-full max-w-5xl mt-12 sm:mt-16 bg-brand-card/90 backdrop-blur-md border border-white/5 rounded-none p-4 sm:p-3 shadow-2xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-stone-100"
        >
          <form onSubmit={handleSearchSubmit} className="w-full grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            {/* Check-In */}
            <div className="sm:col-span-3 text-left px-3 border-b sm:border-b-0 sm:border-r border-white/5 pb-2 sm:pb-0">
              <span className="text-[9px] uppercase font-bold tracking-[0.25em] text-brand-gold flex items-center space-x-1">
                <Calendar className="h-3 w-3" />
                <span>Check-in</span>
              </span>
              <input
                type="date"
                value={checkIn}
                min={todayStr}
                onChange={(e) => setCheckIn(e.target.value)}
                className="bg-transparent text-xs font-semibold outline-none border-none w-full mt-1.5 text-white placeholder-stone-400 [&::-webkit-calendar-picker-indicator]:invert"
                required
              />
            </div>

            {/* Check-Out */}
            <div className="sm:col-span-3 text-left px-3 border-b sm:border-b-0 sm:border-r border-white/5 pb-2 sm:pb-0">
              <span className="text-[9px] uppercase font-bold tracking-[0.25em] text-brand-gold flex items-center space-x-1">
                <Calendar className="h-3 w-3" />
                <span>Check-out</span>
              </span>
              <input
                type="date"
                value={checkOut}
                min={checkIn || todayStr}
                onChange={(e) => setCheckOut(e.target.value)}
                className="bg-transparent text-xs font-semibold outline-none border-none w-full mt-1.5 text-white placeholder-stone-400 [&::-webkit-calendar-picker-indicator]:invert"
                required
              />
            </div>

            {/* Guests (Adults) */}
            <div className="sm:col-span-2 text-left px-3 border-b sm:border-b-0 sm:border-r border-white/5 pb-2 sm:pb-0">
              <span className="text-[9px] uppercase font-bold tracking-[0.25em] text-brand-gold flex items-center space-x-1">
                <Users className="h-3 w-3" />
                <span>Adults</span>
              </span>
              <select
                value={adults}
                onChange={(e) => setAdults(Number(e.target.value))}
                className="bg-transparent text-xs font-semibold outline-none border-none w-full mt-1.5 text-white cursor-pointer"
              >
                <option value={1} className="text-black">1 Adult</option>
                <option value={2} className="text-black">2 Adults</option>
                <option value={3} className="text-black">3 Adults</option>
                <option value={4} className="text-black">4 Adults</option>
              </select>
            </div>

            {/* Guests (Children) */}
            <div className="sm:col-span-2 text-left px-3 pb-2 sm:pb-0">
              <span className="text-[9px] uppercase font-bold tracking-[0.25em] text-brand-gold flex items-center space-x-1">
                <Users className="h-3 w-3" />
                <span>Children</span>
              </span>
              <select
                value={children}
                onChange={(e) => setChildren(Number(e.target.value))}
                className="bg-transparent text-xs font-semibold outline-none border-none w-full mt-1.5 text-white cursor-pointer"
              >
                <option value={0} className="text-black">No Children</option>
                <option value={1} className="text-black">1 Child</option>
                <option value={2} className="text-black">2 Children</option>
                <option value={3} className="text-black">3 Children</option>
              </select>
            </div>

            {/* Submit Button */}
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full bg-brand-gold text-black font-bold uppercase tracking-[0.2em] text-[10px] py-4 px-4 rounded-none flex items-center justify-center space-x-2 transition duration-300 hover:bg-white"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Search</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Down Arrow Indicator */}
      <div className="absolute bottom-6 inset-x-0 z-10 flex justify-center">
        <motion.button
          onClick={() => {
            const nextSec = document.getElementById('about');
            if (nextSec) nextSec.scrollIntoView({ behavior: 'smooth' });
          }}
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-stone-400 hover:text-white transition duration-200"
        >
          <ChevronDown className="h-6 w-6" />
        </motion.button>
      </div>
    </section>
  );
}
