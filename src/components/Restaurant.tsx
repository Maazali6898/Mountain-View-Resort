import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChefHat, Calendar, Clock, Users, BookOpen, Utensils, CheckCircle } from 'lucide-react';
import { Dish, TableReservation } from '../types';
import { dishesData } from '../data/resortData';

interface RestaurantProps {
  onAddTableReservation: (reservation: TableReservation) => void;
}

export default function Restaurant({ onAddTableReservation }: RestaurantProps) {
  const [activeMenuCat, setActiveMenuCat] = useState<'all' | 'pakistani' | 'continental' | 'dessert'>('all');
  
  // Table reservation fields
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:00');
  const [guestsCount, setGuestsCount] = useState(2);
  const [specialRequests, setSpecialRequests] = useState('');
  
  const [reservationSuccess, setReservationSuccess] = useState(false);
  const [reservedCode, setReservedCode] = useState('');

  const filteredDishes = activeMenuCat === 'all'
    ? dishesData
    : dishesData.filter(d => d.category === activeMenuCat);

  const handleTableSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail || !guestPhone || !date) {
      alert('Please fill out all required fields.');
      return;
    }

    const newResCode = 'RES-' + Math.floor(1000 + Math.random() * 9000);
    const newReservation: TableReservation = {
      id: newResCode,
      guestName,
      guestEmail,
      guestPhone,
      date,
      time,
      guestsCount,
      specialRequests: specialRequests || undefined,
      createdAt: new Date().toISOString()
    };

    onAddTableReservation(newReservation);
    setReservedCode(newResCode);
    setReservationSuccess(true);

    // Clear form
    setGuestName('');
    setGuestEmail('');
    setGuestPhone('');
    setDate('');
    setTime('19:00');
    setGuestsCount(2);
    setSpecialRequests('');
  };

  return (
    <section id="restaurant" className="py-24 bg-stone-50 dark:bg-brand-dark text-stone-900 dark:text-brand-text">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header block */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-gold flex items-center justify-center space-x-1.5">
            <Utensils className="h-3.5 w-3.5 text-brand-gold" />
            <span>Culinary Experience</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight">
            The Heights Fine Dining Restaurant
          </h2>
          <div className="h-0.5 w-20 bg-brand-gold mx-auto" />
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 font-light max-w-xl mx-auto">
            Savor exceptional flavors. From sizzling, hand-ground traditional seekh kebabs to meticulously aged rosemary-seared prime beef ribeye, our menu is a celebrations of taste.
          </p>
        </div>

        {/* Chef Introduction Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white dark:bg-brand-card p-6 sm:p-10 rounded-none border border-stone-200/50 dark:border-white/5 shadow-md mb-20 text-left">
          <div className="lg:col-span-5 overflow-hidden rounded-none border border-white/5 aspect-[4/5] max-h-[400px]">
            <img
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80"
              alt="Executive Chef Mahmood Ahmad"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center space-x-2 text-brand-gold">
              <ChefHat className="h-5 w-5" />
              <span className="text-xs uppercase tracking-wider font-bold">Chef-De-Cuisine</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
              Meet Executive Chef Mahmood Ahmad
            </h3>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 leading-relaxed font-light">
              With over 22 years of high-end experience inside luxury kitchens across Paris, London, and Lahore, Chef Mahmood leads the culinary crew at Mountain View Resort. His philosophy combines traditional Pakistani clay-oven cooking secrets with rigorous French pan-searing techniques, using only locally sourced organic herbs grown on the resort&apos;s hillside.
            </p>
            <div className="border-t border-stone-100 dark:border-white/5 pt-4 flex space-x-8 text-xs text-stone-500">
              <div>
                <span className="font-bold text-brand-gold block text-lg">100%</span>
                <span>Organic Valley Spices</span>
              </div>
              <div>
                <span className="font-bold text-brand-gold block text-lg">Fresh</span>
                <span>Daily Hand-cuts</span>
              </div>
            </div>
          </div>
        </div>

        {/* Menu & Table Reservation Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
          
          {/* Menu Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 pb-3">
              <h4 className="font-serif text-xl sm:text-2xl font-bold">Featured Dishes</h4>
              
              {/* Menu Categories */}
              <div className="flex space-x-2 text-[10px] font-bold uppercase tracking-[0.1em]">
                <button
                  onClick={() => setActiveMenuCat('all')}
                  className={`px-3 py-1.5 rounded-none transition ${
                    activeMenuCat === 'all'
                      ? 'bg-brand-gold text-black border border-brand-gold'
                      : 'bg-stone-200 hover:bg-stone-300 text-stone-600 dark:bg-brand-card dark:hover:bg-brand-green/30 dark:text-stone-400 border border-stone-300/30 dark:border-white/5'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setActiveMenuCat('pakistani')}
                  className={`px-3 py-1.5 rounded-none transition ${
                    activeMenuCat === 'pakistani'
                      ? 'bg-brand-gold text-black border border-brand-gold'
                      : 'bg-stone-200 hover:bg-stone-300 text-stone-600 dark:bg-brand-card dark:hover:bg-brand-green/30 dark:text-stone-400 border border-stone-300/30 dark:border-white/5'
                  }`}
                >
                  Pakistani
                </button>
                <button
                  onClick={() => setActiveMenuCat('continental')}
                  className={`px-3 py-1.5 rounded-none transition ${
                    activeMenuCat === 'continental'
                      ? 'bg-brand-gold text-black border border-brand-gold'
                      : 'bg-stone-200 hover:bg-stone-300 text-stone-600 dark:bg-brand-card dark:hover:bg-brand-green/30 dark:text-stone-400 border border-stone-300/30 dark:border-white/5'
                  }`}
                >
                  Continental
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredDishes.map((dish) => (
                  <motion.div
                    layout
                    key={dish.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white dark:bg-brand-card rounded-none overflow-hidden border border-stone-100 dark:border-white/5 shadow-sm flex flex-col justify-between group"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        loading="lazy"
                      />
                      {dish.chefSpecial && (
                        <span className="absolute top-3 left-3 bg-brand-gold text-black text-[9px] font-bold uppercase tracking-[0.15em] px-2.5 py-1 rounded-none border border-white/10">
                          Chef Special
                        </span>
                      )}
                    </div>
                    <div className="p-4 space-y-2 flex-grow flex flex-col justify-between">
                      <div className="space-y-1">
                        <h5 className="font-serif font-bold text-stone-900 dark:text-stone-100 leading-snug">
                          {dish.name}
                        </h5>
                        <p className="text-[11px] text-stone-400 line-clamp-2 leading-relaxed">
                          {dish.description}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-stone-50 dark:border-white/5 flex justify-between items-center text-xs">
                        <span className="font-bold text-brand-gold font-mono">Rs. {dish.price.toLocaleString()}</span>
                        {dish.spicyLevel && (
                          <div className="flex space-x-0.5" title={`Spiciness: ${dish.spicyLevel}`}>
                            {Array.from({ length: 3 }).map((_, i) => (
                              <span
                                key={i}
                                className={`h-2.5 w-1 rounded-full ${
                                  i < (dish.spicyLevel || 0) ? 'bg-red-500' : 'bg-stone-200'
                                }`}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Table Reservation Form Column */}
          <div className="lg:col-span-5 bg-brand-card text-[#f5f5f0] p-6 sm:p-8 rounded-none shadow-2xl border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-24 w-24 bg-brand-green/30 rounded-bl-full flex items-center justify-center border-l border-b border-brand-gold/15">
              <BookOpen className="h-6 w-6 text-brand-gold" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-gold">
                Gourmet Dining Setup
              </span>
              <h4 className="font-serif text-2xl font-bold tracking-tight">Reserve A Table</h4>
              <p className="text-[11px] text-stone-400">Secure fine candlelight seating overlooking Islamabad valleys.</p>
            </div>

            <AnimatePresence mode="wait">
              {reservationSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-none bg-brand-green/30 text-brand-gold border border-brand-gold/25">
                    <CheckCircle className="h-7 w-7" />
                  </div>
                  <h5 className="font-serif text-lg font-bold text-white">Table Secured!</h5>
                  <p className="text-xs text-stone-300 max-w-xs mx-auto">
                    Your luxury dining spot is booked under code <span className="font-mono text-brand-gold font-bold">{reservedCode}</span>. A hosting representative will coordinate timing shortly.
                  </p>
                  <button
                    onClick={() => setReservationSuccess(false)}
                    className="bg-brand-gold hover:bg-white text-black text-[10px] font-bold uppercase tracking-[0.15em] px-5 py-3 rounded-none transition cursor-pointer"
                  >
                    Reserve Another Table
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleTableSubmit} className="mt-6 space-y-4 text-xs">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-stone-400 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g., Amina Shah"
                      className="w-full bg-brand-dark border border-white/5 rounded-none p-2.5 text-white outline-none focus:ring-1 focus:ring-brand-gold placeholder:text-stone-600"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-stone-400 mb-1">Email *</label>
                      <input
                        type="email"
                        required
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="amina@example.com"
                        className="w-full bg-brand-dark border border-white/5 rounded-none p-2.5 text-white outline-none focus:ring-1 focus:ring-brand-gold placeholder:text-stone-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-stone-400 mb-1">Phone *</label>
                      <input
                        type="tel"
                        required
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="+92 300 1234567"
                        className="w-full bg-brand-dark border border-white/5 rounded-none p-2.5 text-white outline-none focus:ring-1 focus:ring-brand-gold placeholder:text-stone-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-1">
                      <label className="block text-[10px] uppercase font-bold text-stone-400 mb-1">Guests *</label>
                      <div className="relative">
                        <Users className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-stone-500" />
                        <select
                          value={guestsCount}
                          onChange={(e) => setGuestsCount(Number(e.target.value))}
                          className="w-full bg-brand-dark border border-white/5 rounded-none p-2.5 pl-8 text-white outline-none cursor-pointer"
                        >
                          <option value={1} className="text-black">1 Person</option>
                          <option value={2} className="text-black">2 Persons</option>
                          <option value={4} className="text-black">4 Persons</option>
                          <option value={6} className="text-black">6 Persons</option>
                          <option value={8} className="text-black">8+ Persons</option>
                        </select>
                      </div>
                    </div>

                    <div className="col-span-1">
                      <label className="block text-[10px] uppercase font-bold text-stone-400 mb-1">Date *</label>
                      <div className="relative">
                        <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-stone-500" />
                        <input
                          type="date"
                          required
                          value={date}
                          min={new Date().toISOString().split('T')[0]}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full bg-brand-dark border border-white/5 rounded-none p-2.5 pl-8 text-white outline-none [&::-webkit-calendar-picker-indicator]:invert"
                        />
                      </div>
                    </div>

                    <div className="col-span-1">
                      <label className="block text-[10px] uppercase font-bold text-stone-400 mb-1">Time *</label>
                      <div className="relative">
                        <Clock className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-stone-500" />
                        <select
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className="w-full bg-brand-dark border border-white/5 rounded-none p-2.5 pl-8 text-white outline-none cursor-pointer"
                        >
                          <option value="12:00" className="text-black">12:00 PM</option>
                          <option value="14:00" className="text-black">2:00 PM</option>
                          <option value="18:00" className="text-black">6:00 PM</option>
                          <option value="19:00" className="text-black">7:00 PM</option>
                          <option value="20:00" className="text-black">8:00 PM</option>
                          <option value="21:30" className="text-black">9:30 PM</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-stone-400 mb-1">Special Requests (Optional)</label>
                    <textarea
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="e.g., Birthday cake setup, candlelight seating, vegetarian requests, etc."
                      rows={2}
                      className="w-full bg-brand-dark border border-white/5 rounded-none p-2.5 text-white outline-none focus:ring-1 focus:ring-brand-gold placeholder:text-stone-600"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-brand-gold hover:bg-white text-black font-bold uppercase py-3.5 rounded-none transition tracking-[0.2em] text-[10px] mt-2 shadow-md cursor-pointer"
                  >
                    Confirm Table Reservation
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
