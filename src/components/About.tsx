import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Award, ShieldCheck, Heart, Sparkles, Trees, Eye, Coffee } from 'lucide-react';

export default function About() {
  // Counters state
  const [guests, setGuests] = useState(0);
  const [rooms, setRooms] = useState(0);
  const [years, setYears] = useState(0);
  const [events, setEvents] = useState(0);

  useEffect(() => {
    // Simple count-up on load
    const duration = 2000;
    const steps = 50;
    const intervalTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setGuests(Math.floor((15400 / steps) * step));
      setRooms(Math.floor((48 / steps) * step));
      setYears(Math.floor((12 / steps) * step));
      setEvents(Math.floor((380 / steps) * step));

      if (step >= steps) {
        setGuests(15420);
        setRooms(48);
        setYears(12);
        setEvents(380);
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  const featureCards = [
    {
      icon: <Trees className="h-6 w-6 text-brand-gold" />,
      title: 'Scenic Surroundings',
      desc: 'Nestled atop Imran Khan Road, Bani Gala, experience the raw beauty of Pakistan’s green valleys with stunning misty peaks.'
    },
    {
      icon: <Eye className="h-6 w-6 text-brand-gold" />,
      title: 'Outdoor Panorama Sitting',
      desc: 'Sip on premium kahwa or traditional tea at our outdoor sitting decks, featuring fire pits and panoramic views.'
    },
    {
      icon: <Coffee className="h-6 w-6 text-brand-gold" />,
      title: 'Weekend Getaways',
      desc: 'Escape the city’s hustle and bustle. Only a 15-minute drive from Rawal Lake, we provide a peaceful mountain sanctuary.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-stone-100 text-stone-900 dark:bg-brand-dark dark:text-brand-text relative overflow-hidden">
      <div className="absolute top-0 right-0 h-[400px] w-[400px] bg-brand-green/20 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 h-[400px] w-[400px] bg-brand-gold/5 rounded-full blur-[100px] -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Premium Images Block */}
          <div className="grid grid-cols-12 gap-4 relative">
            <div className="absolute inset-0 border border-brand-gold/10 rounded-none -m-4 -z-10 pointer-events-none" />
            
            <div className="col-span-8 overflow-hidden rounded-none border border-white/5 shadow-lg group">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80"
                alt="Scenic Bani Gala Hills View"
                className="w-full h-[320px] object-cover"
                loading="lazy"
              />
            </div>
            
            <div className="col-span-4 overflow-hidden rounded-none border border-white/5 shadow-lg mt-12 group">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80"
                alt="Luxury outdoor seating at resort"
                className="w-full h-[200px] object-cover"
                loading="lazy"
              />
            </div>

            <div className="col-span-4 overflow-hidden rounded-none border border-white/5 shadow-lg -mt-8 group">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80"
                alt="Comfortable room bedroom"
                className="w-full h-[200px] object-cover"
                loading="lazy"
              />
            </div>

            <div className="col-span-8 overflow-hidden rounded-none border border-white/5 shadow-lg -mt-16 group">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"
                alt="Infinity Pool Seating"
                className="w-full h-[240px] object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column: Narrative and Features */}
          <div className="space-y-8 text-left">
            <div className="space-y-3">
              <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-gold">
                A 5-Star Haven of Peace
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight">
                Embrace Bani Gala’s Sublime Mountain Majesty
              </h2>
              <div className="h-0.5 w-20 bg-brand-gold" />
            </div>

            <p className="text-stone-600 dark:text-stone-300 text-sm leading-relaxed font-light">
              Located on Imran Khan Road in Bani Gala, Islamabad, **Mountain View Resort** represents the pinnacle of luxury mountain living. Flawlessly blending modern, sophisticated interior comforts with raw scenic surroundings, our resort serves as the ultimate destination for rejuvenating weekend getaways, elegant corporate sessions, and majestic outdoor family events.
            </p>

            {/* Features grids */}
            <div className="grid grid-cols-1 gap-6">
              {featureCards.map((card, idx) => (
                <div key={idx} className="flex items-start space-x-4 bg-white/50 dark:bg-brand-card p-4 rounded-none border border-stone-200/40 dark:border-white/5 shadow-sm hover:shadow-md transition">
                  <div className="p-3 bg-brand-green/10 dark:bg-brand-green/40 rounded-none border border-brand-gold/15 shrink-0">
                    {card.icon}
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-bold text-stone-900 dark:text-stone-100">{card.title}</h4>
                    <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 leading-relaxed">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Animated Statistics Section */}
        <div className="mt-20 pt-12 border-t border-stone-200 dark:border-white/5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            
            {/* Stat 1 */}
            <div className="text-center space-y-1">
              <div className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-brand-gold">
                {guests.toLocaleString()}+
              </div>
              <div className="text-[10px] uppercase font-bold tracking-widest text-stone-500 dark:text-stone-400">
                Happy Guests
              </div>
            </div>

            {/* Stat 2 */}
            <div className="text-center space-y-1">
              <div className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-brand-gold">
                {rooms}+
              </div>
              <div className="text-[10px] uppercase font-bold tracking-widest text-stone-500 dark:text-stone-400">
                Luxury Rooms
              </div>
            </div>

            {/* Stat 3 */}
            <div className="text-center space-y-1">
              <div className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-brand-gold">
                {years}+
              </div>
              <div className="text-[10px] uppercase font-bold tracking-widest text-stone-500 dark:text-stone-400">
                Years of Service
              </div>
            </div>

            {/* Stat 4 */}
            <div className="text-center space-y-1">
              <div className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-brand-gold">
                {events}+
              </div>
              <div className="text-[10px] uppercase font-bold tracking-widest text-stone-500 dark:text-stone-400">
                Events Hosted
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
