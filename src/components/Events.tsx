import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Compass, Gift, Users, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { EventBooking } from '../types';

interface EventsProps {
  onAddEventBooking: (booking: EventBooking) => void;
}

export default function Events({ onAddEventBooking }: EventsProps) {
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [eventType, setEventType] = useState('Wedding Gala');
  const [guestCount, setGuestCount] = useState(100);
  const [date, setDate] = useState('');
  const [details, setDetails] = useState('');

  const [rfpSuccess, setRfpSuccess] = useState(false);
  const [rfpCode, setRfpCode] = useState('');

  const eventPackages = [
    {
      title: 'Bespoke Weddings',
      desc: 'Exchange vows under Islamabad’s magical sunsets. Our lush mountainside lawns host up to 400 guests with custom banqueting and floral setups.',
      image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Corporate Retreats',
      desc: 'Inspire your corporate executives. Our indoor acoustically advanced halls provide dynamic projection setups, high-speed fiber, and catering menus.',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'BBQ Nights & Gatherings',
      desc: 'Celebrate family milestones with sizzling mountain BBQ. Dedicated open pits, custom live musicians, and cozy fireside seating under the stars.',
      image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80'
    }
  ];

  const handleRfpSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail || !guestPhone || !date) {
      alert('Please fill out all required fields.');
      return;
    }

    const newRfpCode = 'EV-' + Math.floor(1000 + Math.random() * 9000);
    const newEvent: EventBooking = {
      id: newRfpCode,
      guestName,
      guestEmail,
      guestPhone,
      eventType,
      guestCount,
      date,
      details,
      createdAt: new Date().toISOString()
    };

    onAddEventBooking(newEvent);
    setRfpCode(newRfpCode);
    setRfpSuccess(true);

    // Clear form
    setGuestName('');
    setGuestEmail('');
    setGuestPhone('');
    setEventType('Wedding Gala');
    setGuestCount(100);
    setDate('');
    setDetails('');
  };

  return (
    <section id="events" className="py-24 bg-stone-50 dark:bg-brand-dark text-stone-900 dark:text-brand-text">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-gold flex items-center justify-center space-x-1.5">
            <Gift className="h-4 w-4 text-brand-gold" />
            <span>Grand celebrations</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight">
            Weddings & Bespoke Events
          </h2>
          <div className="h-0.5 w-20 bg-brand-gold mx-auto" />
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 font-light max-w-xl mx-auto">
            Design everlasting memories. From royal mountainside wedding ceremonies under glowing lights to intimate fireside BBQ gatherings, our custom lawns offer absolute magic.
          </p>
        </div>

        {/* Packages Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 text-left">
          {eventPackages.map((pkg, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-brand-card rounded-none overflow-hidden border border-stone-200/40 dark:border-white/5 shadow-sm flex flex-col justify-between group"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-none border-b border-white/5">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-103"
                  loading="lazy"
                />
              </div>
              <div className="p-6 space-y-3 flex-grow flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100 group-hover:text-brand-gold transition">
                    {pkg.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-stone-500 dark:text-stone-400 leading-relaxed font-light">
                    {pkg.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-stone-100 dark:border-white/5 flex items-center justify-between text-[9px] text-brand-gold font-semibold uppercase tracking-wider">
                  <span>Customizable Layouts</span>
                  <span>5-Star Catering</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* RFP Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          
          {/* Informational Narrative Column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-gold">
              Your Personal Consultant
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
              Submit a Request-for-Proposal
            </h3>
            
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed font-light">
              We understand that grand events require precise coordination. Our dedicated resort event managers will handle your queries, design customized floristry blueprints, formulate tailored gourmet buffet options, and walk you through every step.
            </p>

            <div className="space-y-3 pt-3 border-t border-stone-200 dark:border-white/5 text-xs">
              <div className="flex items-center space-x-2.5 text-stone-600 dark:text-stone-400">
                <MapPin className="h-4.5 w-4.5 text-brand-gold" />
                <span>Indoor Banqueting & Outdoor Lush Hillsides available.</span>
              </div>
              <div className="flex items-center space-x-2.5 text-stone-600 dark:text-stone-400">
                <Users className="h-4.5 w-4.5 text-brand-gold" />
                <span>Flexible capacities from 30 to 450 guests.</span>
              </div>
              <div className="flex items-center space-x-2.5 text-stone-600 dark:text-stone-400">
                <Award className="h-4.5 w-4.5 text-brand-gold" />
                <span>Dedicated on-site catering & hospitality crew.</span>
              </div>
            </div>
          </div>

          {/* RFP Form Column */}
          <div className="lg:col-span-6 bg-brand-card text-[#f5f5f0] p-6 sm:p-8 rounded-none shadow-2xl border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-24 w-24 bg-brand-green/30 rounded-bl-full flex items-center justify-center border-l border-b border-brand-gold/15">
              <Compass className="h-6 w-6 text-brand-gold" />
            </div>

            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-gold">
                Bespoke Planning
              </span>
              <h4 className="font-serif text-xl sm:text-2xl font-bold">Event Planner Tool</h4>
            </div>

            <AnimatePresence mode="wait">
              {rfpSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-none bg-brand-green/30 text-brand-gold border border-brand-gold/25">
                    <CheckCircle className="h-7 w-7" />
                  </div>
                  <h5 className="font-serif text-lg font-bold text-white">Proposal Request Logged!</h5>
                  <p className="text-xs text-stone-300 max-w-xs mx-auto">
                    Your event specifications are submitted under proposal number <span className="font-mono text-brand-gold font-bold">{rfpCode}</span>. A wedding & conference coordinator will email you within 24 hours.
                  </p>
                  <button
                    onClick={() => setRfpSuccess(false)}
                    className="bg-brand-gold hover:bg-white text-black text-[10px] font-bold uppercase tracking-[0.15em] px-5 py-3 rounded-none transition cursor-pointer"
                  >
                    Submit Another Plan
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleRfpSubmit} className="mt-6 space-y-4 text-xs">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-stone-400 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g., Bilal Qureshi"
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
                        placeholder="bilal@example.com"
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

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-stone-400 mb-1">Event Type *</label>
                      <select
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="w-full bg-brand-dark border border-white/5 rounded-none p-2.5 text-white outline-none cursor-pointer"
                      >
                        <option value="Wedding Gala" className="text-black">Wedding Ceremony</option>
                        <option value="Corporate Session" className="text-black">Corporate Seminar</option>
                        <option value="Family Birthday Party" className="text-black">Birthday Celebration</option>
                        <option value="Private BBQ Gathering" className="text-black">Intimate BBQ Night</option>
                        <option value="Other Celebrations" className="text-black">Other Celebration</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-stone-400 mb-1">Expected Guests *</label>
                      <select
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className="w-full bg-brand-dark border border-white/5 rounded-none p-2.5 text-white outline-none cursor-pointer"
                      >
                        <option value={30} className="text-black">Intimate (under 30)</option>
                        <option value={80} className="text-black">Medium (30 - 100)</option>
                        <option value={200} className="text-black">Large (100 - 250)</option>
                        <option value={400} className="text-black">Grand Gala (250 - 450)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-stone-400 mb-1">Target Date *</label>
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
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-stone-400 mb-1">Estimated Setup Duration</label>
                      <select className="w-full bg-brand-dark border border-white/5 rounded-none p-2.5 text-white outline-none cursor-pointer">
                        <option className="text-black">Half Day (under 6 hours)</option>
                        <option className="text-black">Full Day (6 - 12 hours)</option>
                        <option className="text-black">Multi-day Celebration</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-stone-400 mb-1">Aesthetic & Catering Guidelines</label>
                    <textarea
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="e.g., Traditional Pakistani buffet, specific white floral thematic designs, live barbecue grills, audio speaker needs, etc."
                      rows={2.5}
                      className="w-full bg-brand-dark border border-white/5 rounded-none p-2.5 text-white outline-none focus:ring-1 focus:ring-brand-gold placeholder:text-stone-600"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-brand-gold hover:bg-white text-black font-bold uppercase py-3.5 rounded-none transition tracking-[0.2em] text-[10px] mt-2 shadow-md cursor-pointer"
                  >
                    Submit Event Proposal Request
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
